/**
 * A minimal, in-memory stand-in for IndexedDB, used only by unit tests.
 *
 * jsdom (the DOM `notesStorage` tests and screen tests run against) has no
 * IndexedDB implementation at all. This fake speaks just the slice of the
 * API `notesStorage.ts` actually uses: opening a database with one upgrade
 * step that creates a single object store, and `get`/`getAll`/`put`/`delete`
 * against it. It is deliberately not a general IndexedDB polyfill.
 */
class FakeRequest<T = unknown> {
  result: T | undefined = undefined;
  error: Error | null = null;
  onsuccess: ((event: unknown) => void) | null = null;
  onerror: ((event: unknown) => void) | null = null;
  onupgradeneeded: ((event: unknown) => void) | null = null;
}

function succeed<T>(request: FakeRequest<T>, result: T): void {
  request.result = result;
  queueMicrotask(() => request.onsuccess && request.onsuccess({ target: request }));
}

/**
 * Builds a fake `indexedDB` global backed by `backing`. Every `open()` call
 * reads and writes the same `backing` map, the way every open of a real
 * IndexedDB database on one device reaches the same on-disk data -- which is
 * what lets a test simulate "close the browser, reopen the app" (AC-019) by
 * simply making a separate call into the module under test.
 */
export function createFakeIndexedDB(backing: Map<string, unknown>) {
  let created = false;

  function storeHandle() {
    return {
      getAll: () => {
        const request = new FakeRequest<unknown[]>();
        succeed(request, Array.from(backing.values()));
        return request;
      },
      get: (id: string) => {
        const request = new FakeRequest<unknown>();
        succeed(request, backing.get(id));
        return request;
      },
      put: (value: { id: string }) => {
        const request = new FakeRequest<string>();
        backing.set(value.id, value);
        succeed(request, value.id);
        return request;
      },
      delete: (id: string) => {
        const request = new FakeRequest<undefined>();
        backing.delete(id);
        succeed(request, undefined);
        return request;
      },
    };
  }

  const db = {
    objectStoreNames: { contains: () => created },
    createObjectStore: () => {
      created = true;
      return storeHandle();
    },
    transaction: () => ({
      objectStore: () => storeHandle(),
    }),
  };

  return {
    open() {
      const request = new FakeRequest<typeof db>();
      queueMicrotask(() => {
        request.result = db;
        if (!created && request.onupgradeneeded) {
          request.onupgradeneeded({ target: request });
        }
        if (request.onsuccess) request.onsuccess({ target: request });
      });
      return request;
    },
  };
}
