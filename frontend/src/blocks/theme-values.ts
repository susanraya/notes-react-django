import type { SlotTheme } from "./types";

export const slotTheme: SlotTheme = {
  AuthForm: {
    error: "text-[12px] text-red-600",
    field: "flex flex-col gap-2",
    form: "flex flex-col gap-5",
    input:
      "h-10 w-full px-3 text-[16px] bg-[var(--brand-bg)] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] border border-[var(--brand-border)] rounded-[12px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:border-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    label: "text-[14px] font-medium text-[var(--brand-fg)]",
    link: "text-[14px] text-[var(--brand-fg-muted)] underline underline-offset-4 transition-colors duration-100 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:text-[var(--brand-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    notice: "text-[12px] text-[var(--brand-fg-muted)]",
    root: "w-full max-w-[640px] mx-auto bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-[12px] p-5 font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    sso: "flex flex-col gap-2 pt-5 mt-5 border-t border-[var(--brand-border)]",
    ssoButton:
      "h-10 w-full px-5 text-[14px] font-medium rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-fg)] transition-colors duration-100 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    submit:
      "h-10 w-full px-5 text-[14px] font-medium rounded-full bg-[var(--brand-primary)] text-[var(--brand-bg)] transition-colors duration-100 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    title:
      "text-[20px] font-semibold font-[family-name:var(--brand-font-heading)] text-[var(--brand-fg)] mb-5",
  },
  DataForm: {
    actions: "flex items-center justify-end gap-2 pt-5 border-t border-[var(--brand-border)]",
    checkbox:
      "h-4 w-4 rounded-[4px] border border-[var(--brand-border)] bg-[var(--brand-bg)] accent-[var(--brand-primary)] transition-colors duration-100 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:border-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    error: "text-[12px] text-red-600",
    field: "flex flex-col gap-2",
    input:
      "h-10 w-full px-3 text-[16px] bg-[var(--brand-bg)] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] border border-[var(--brand-border)] rounded-[12px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:border-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    label: "text-[14px] font-medium text-[var(--brand-fg)]",
    notice: "text-[12px] text-[var(--brand-fg-muted)]",
    root: "w-full max-w-[640px] mx-auto bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-[12px] p-5 flex flex-col gap-5 font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    select:
      "h-10 w-full px-3 text-[16px] bg-[var(--brand-bg)] text-[var(--brand-fg)] border border-[var(--brand-border)] rounded-[12px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    submit:
      "h-10 px-5 text-[14px] font-medium rounded-full bg-[var(--brand-primary)] text-[var(--brand-bg)] transition-colors duration-100 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    textarea:
      "w-full min-h-32 p-3 text-[16px] bg-[var(--brand-bg)] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] border border-[var(--brand-border)] rounded-[12px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:border-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
  },
  DataList: {
    action:
      "h-8 px-3 text-[14px] rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-fg)] transition-colors duration-100 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    badge:
      "inline-flex items-center px-3 py-1 text-[12px] rounded-full border border-[var(--brand-border)] bg-[var(--brand-bg)] text-[var(--brand-fg-muted)]",
    empty:
      "p-5 text-center text-[14px] text-[var(--brand-fg-muted)] border border-[var(--brand-border)] rounded-[12px]",
    error: "p-5 text-[14px] text-red-600 border border-[var(--brand-border)] rounded-[12px]",
    image: "h-10 w-10 rounded-[12px] object-cover border border-[var(--brand-border)]",
    item: "flex items-center gap-3 p-5 transition-colors duration-100 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    itemMeta: "text-[12px] text-[var(--brand-fg-muted)]",
    itemSubtitle: "text-[14px] text-[var(--brand-fg-muted)]",
    itemTitle:
      "text-[16px] font-medium font-[family-name:var(--brand-font-heading)] text-[var(--brand-fg)]",
    list: "flex flex-col border border-[var(--brand-border)] rounded-[12px] bg-[var(--brand-surface)] divide-y divide-[var(--brand-border)]",
    root: "w-full max-w-[640px] mx-auto flex flex-col gap-5 font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    search:
      "h-10 w-full px-3 text-[16px] bg-[var(--brand-surface)] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] border border-[var(--brand-border)] rounded-[12px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:border-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    skeleton:
      "h-10 w-full rounded-[12px] bg-[var(--brand-hover)] animate-pulse motion-reduce:animate-none",
  },
  DataTable: {
    cell: "px-5 py-2 text-[14px] text-[var(--brand-fg)] align-middle",
    empty: "px-5 py-5 text-center text-[14px] text-[var(--brand-fg-muted)]",
    error: "px-5 py-2 text-[14px] text-red-600",
    filter:
      "h-10 px-3 text-[14px] bg-[var(--brand-bg)] text-[var(--brand-fg)] border border-[var(--brand-border)] rounded-[12px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    head: "border-b border-[var(--brand-border)]",
    headCell: "px-5 py-2 text-left text-[12px] font-medium text-[var(--brand-fg-muted)]",
    pageButton:
      "h-8 min-w-8 px-3 text-[14px] rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-fg)] transition-colors duration-100 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    pagination: "flex items-center justify-end gap-2 p-5 border-t border-[var(--brand-border)]",
    root: "w-full max-w-[640px] mx-auto bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-[12px] text-[14px] font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    row: "border-b border-[var(--brand-border)] transition-colors duration-100 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    search:
      "flex-1 h-10 px-3 text-[14px] bg-[var(--brand-bg)] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] border border-[var(--brand-border)] rounded-[12px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none hover:border-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    skeleton:
      "h-4 w-full my-2 rounded-[12px] bg-[var(--brand-hover)] animate-pulse motion-reduce:animate-none",
    table: "w-full border-collapse text-[14px]",
    toolbar: "flex items-center gap-2 p-5 border-b border-[var(--brand-border)]",
  },
};
