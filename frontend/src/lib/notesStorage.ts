/**
 * Browser-only, on-device persistence for notes (US-008).
 *
 * Every note is stored in this browser's IndexedDB on this device, with no
 * server-side database and nothing sent to any server (AC-018, NFR-001). A
 * note written here is read back the same way the next time the app opens in
 * this same browser, on this same device (AC-019, NFR-002). There is no sync
 * or cloud call anywhere in this file: every operation resolves against
 * IndexedDB alone, so cross-device sync and cloud storage simply do not
 * exist as a feature (AC-020).
 */

export interface Note {
  id: string;
  body: string;
  created_at: string;
  updated_at: string;
}

const DB_NAME = "notes-store";
const DB_VERSION = 1;
const STORE_NAME = "notes";

function hasIndexedDB(): boolean {
  try {
    return typeof indexedDB !== "undefined" && !!indexedDB;
  } catch {
    return false;
  }
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!hasIndexedDB()) {
      reject(new Error("IndexedDB is not available in this browser"));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Failed to open the notes database"));
  });
}

function withStore<T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  return openDb().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, mode);
        const store = tx.objectStore(STORE_NAME);
        const request = run(store);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () =>
          reject(request.error ?? new Error("The notes storage request failed"));
      }),
  );
}

function makeId(): string {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
  } catch {
    // fall through to the timestamp-based id below
  }
  return "note-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
}

/**
 * Every saved note on this device, most recently updated first (AC-018,
 * AC-019). Storage being unreadable (private browsing, a cleared database,
 * an old browser) is treated the same as "nothing saved yet" rather than as
 * an error the caller must handle.
 */
export async function listNotes(): Promise<Note[]> {
  try {
    const all = await withStore<Note[]>("readonly", (store) => store.getAll());
    return [...all].sort((a, b) => (a.updated_at < b.updated_at ? 1 : -1));
  } catch {
    return [];
  }
}

export async function getNote(id: string): Promise<Note | undefined> {
  try {
    const note = await withStore<Note | undefined>("readonly", (store) => store.get(id));
    return note ?? undefined;
  } catch {
    return undefined;
  }
}

/** Removes the note with this id from this device's storage. */
export async function deleteNote(id: string): Promise<void> {
  try {
    await withStore<undefined>("readwrite", (store) => store.delete(id));
  } catch {
    // On-device storage can refuse a write (private browsing, quota). The
    // note simply stays; nothing is sent anywhere to retry it.
  }
}

/**
 * Saves a new note containing exactly `body`, persisted in this browser's
 * IndexedDB on this device (AC-018). An empty note is not saved, and this
 * never throws either way.
 */
export async function createNote(body: string): Promise<Note | null> {
  if (body.trim() === "") return null;
  const now = new Date().toISOString();
  const note: Note = { id: makeId(), body, created_at: now, updated_at: now };
  try {
    await withStore<IDBValidKey>("readwrite", (store) => store.put(note));
    return note;
  } catch {
    return null;
  }
}

/**
 * Updates the text of an existing note in place (AC-018: edits are
 * persisted the same way creation is). Returns the updated note, or null
 * when the note cannot be found or the write fails.
 */
export async function updateNote(id: string, body: string): Promise<Note | null> {
  try {
    const existing = await getNote(id);
    if (!existing) return null;
    const updated: Note = { ...existing, body, updated_at: new Date().toISOString() };
    await withStore<IDBValidKey>("readwrite", (store) => store.put(updated));
    return updated;
  } catch {
    return null;
  }
}
