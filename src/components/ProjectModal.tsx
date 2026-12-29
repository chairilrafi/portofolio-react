import { useEffect } from "react"
import { createPortal } from "react-dom"
import type { Project } from "../data/projects"
import { platformLabel } from "../data/projects"
import { MiniStackBadges } from "./StackIcon"

interface ProjectModalProps {
  project: Project
  onClose: () => void
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [onClose])

  const hasExternal = Boolean(project.liveLink || project.storeLink || project.githubLink)

  return createPortal(
    <div
      className="modal-wrap is-open fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-box w-full max-w-2xl overflow-hidden rounded-2xl border border-black/[0.1] bg-white text-[#111111] shadow-2xl">
        <div className="rainbow-line h-[3px] w-full" />
        <div className="max-h-[85vh] overflow-y-auto p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4 border-b border-black/[0.08] pb-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-inkMuted">
              {project.year} · {project.category} · {platformLabel(project.platform)}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="btn-spring flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-neutral-100 text-sm hover:bg-neutral-200"
            >
              ✕
            </button>
          </div>

          <div className="mt-5 overflow-hidden rounded-2xl border border-black/[0.08] bg-neutral-100">
            <img
              src={project.image}
              alt={project.alt}
              className="max-h-[340px] w-full object-cover"
            />
          </div>

          <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
            {project.title}
          </h3>

          <div className="mt-4 grid grid-cols-1 gap-2.5 font-mono text-[11px] sm:grid-cols-2">
            <div className="rounded-xl bg-[#EDEDED] px-4 py-3">
              <div className="text-[9px] uppercase tracking-wider text-inkMuted">ROLE</div>
              <div className="mt-0.5 font-semibold text-[#111111]">{project.role}</div>
            </div>
            {project.company && (
              <div className="rounded-xl bg-[#EDEDED] px-4 py-3">
                <div className="text-[9px] uppercase tracking-wider text-inkMuted">COMPANY</div>
                <div className="mt-0.5 font-semibold text-[#111111]">{project.company}</div>
              </div>
            )}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-neutral-600 sm:text-base">
            {project.longDescription ?? project.description}
          </p>

          <div className="mt-5">
            <MiniStackBadges names={project.tech} />
          </div>

          {hasExternal && (
            <div className="mt-6 flex flex-wrap gap-3 border-t border-black/[0.08] pt-5">
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-spring rounded-full bg-[#111111] px-5 py-2.5 font-mono text-xs font-semibold uppercase text-white"
                >
                  Visit Website ↗
                </a>
              )}
              {project.storeLink && (
                <a
                  href={project.storeLink}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-spring rounded-full bg-[#111111] px-5 py-2.5 font-mono text-xs font-semibold uppercase text-white"
                >
                  Play Store ↗
                </a>
              )}
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-spring rounded-full bg-[#EDEDED] px-5 py-2.5 font-mono text-xs font-semibold uppercase text-[#111111]"
                >
                  Source Code ↗
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default ProjectModal
