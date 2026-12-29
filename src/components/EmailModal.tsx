import { useEffect } from "react"
import { CONTACT } from "../data/stack"

interface EmailModalProps {
  open: boolean
  onClose: () => void
  onCopy: (text: string) => void
}

export function EmailModal({ open, onClose, onCopy }: EmailModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open, onClose])

  return (
    <div
      className={`modal-wrap fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm ${
        open ? "is-open" : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-box w-full max-w-lg overflow-hidden rounded-2xl border border-white/[0.14] bg-[#111111] text-white shadow-2xl">
        <div className="rainbow-line h-[3px] w-full" />
        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-white/[0.1] pb-4">
            <span className="font-mono text-xs uppercase tracking-wider text-white/60">Get In Touch</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact dialog"
              className="btn-spring flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-sm"
            >
              ✕
            </button>
          </div>
          <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
            Let&apos;s Build Something.
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-white/70">
            Open to engineering collaborations, architecture consulting, and remote product roles. Email has been copied to your clipboard.
          </p>
          <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-white/[0.12] bg-white/[0.05] p-4">
            <span className="truncate font-mono text-sm text-cyan-300">{CONTACT.email}</span>
            <button
              type="button"
              onClick={() => onCopy(CONTACT.email)}
              className="btn-spring shrink-0 cursor-pointer rounded-full bg-white px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase text-[#111111]"
            >
              Copy
            </button>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-spring rounded-xl border border-white/[0.12] bg-white/[0.06] py-3 text-center font-mono text-xs uppercase hover:bg-white/[0.12]"
            >
              LinkedIn ↗
            </a>
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-spring rounded-xl border border-white/[0.12] bg-white/[0.06] py-3 text-center font-mono text-xs uppercase hover:bg-white/[0.12]"
            >
              GitHub ↗
            </a>
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-spring rounded-xl border border-white/[0.12] bg-white/[0.06] py-3 text-center font-mono text-xs uppercase hover:bg-white/[0.12]"
            >
              WhatsApp ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
