export function Toast({ message }: { message: string | null }) {
  return (
    <div
      className={`toast-pill fixed bottom-6 left-1/2 z-[90] flex max-w-[92vw] items-center gap-2.5 rounded-full border border-white/15 bg-[#111111] px-5 py-3 font-mono text-xs text-white shadow-2xl ${
        message ? "is-visible" : ""
      }`}
      role="status"
      aria-live="polite"
    >
      <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
      <span className="truncate">{message ?? ""}</span>
    </div>
  )
}
