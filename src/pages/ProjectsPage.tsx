import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { isPlatformMatch, projects } from "../data/projects"
import type { Project, ProjectPlatform } from "../data/projects"
import { CONTACT } from "../data/stack"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { SlidingFilterBar } from "../components/SlidingFilterBar"
import { MiniStackBadges } from "../components/StackIcon"
import ProjectModal from "../components/ProjectModal"
import { EmailModal } from "../components/EmailModal"
import { Toast } from "../components/Toast"
import { useDocumentMeta } from "../lib/useDocumentMeta"
import { useScrollReveal } from "../lib/useScrollReveal"

type Filter = "all" | ProjectPlatform

function ProjectsPage() {
  useDocumentMeta({
    title: "Projects | Chairil Rafi Purnama",
    description: "All shipped products across SaaS, CRM, hospitality, fintech, government GIS, and mobile.",
    canonical: "https://chairil.net/projects",
  })
  useScrollReveal()

  const [filter, setFilter] = useState<Filter>("all")
  const [active, setActive] = useState<Project | null>(null)
  const [emailOpen, setEmailOpen] = useState(false)
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const toastTimer = useRef<number | null>(null)

  const notify = useCallback((msg: string) => {
    setToastMsg(msg)
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 2500)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current)
    }
  }, [])

  const copyText = useCallback(
    (text: string) => {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => notify(`Copied: ${text}`))
          .catch(() => notify(text))
      } else {
        notify(text)
      }
    },
    [notify],
  )

  const handleOpenEmail = useCallback(() => {
    copyText(CONTACT.email)
    setEmailOpen(true)
  }, [copyText])

  const options = useMemo(
    () => [
      { value: "all" as const, label: `ALL (${projects.length})` },
      {
        value: "web" as const,
        label: `WEB (${projects.filter((p) => isPlatformMatch(p, "web")).length})`,
      },
      {
        value: "mobile" as const,
        label: `MOBILE (${projects.filter((p) => isPlatformMatch(p, "mobile")).length})`,
      },
    ],
    [],
  )

  const visible = useMemo(
    () => projects.filter((p) => isPlatformMatch(p, filter)),
    [filter],
  )

  return (
    <div className="min-h-screen bg-[#EDEDED] font-sans text-[#111111] selection:bg-[#111111] selection:text-white">
      <Navbar onOpenEmail={handleOpenEmail} />
      <main className="grid-lines-light pt-16">
        <section className="mx-auto w-full max-w-[1440px] px-5 pt-16 pb-12 sm:px-8 sm:pt-24">
          <div className="mb-10 flex items-center justify-between text-inkMuted/60">
            <span className="crosshair">+</span>
            <Link
              to="/"
              className="font-mono text-[11px] uppercase tracking-wider text-inkMuted transition-colors hover:text-[#111111]"
            >
              ← Back to Home
            </Link>
          </div>

          <h1
            className="hero-enter font-display font-bold uppercase leading-[0.9] tracking-[-0.05em] text-[#111111]"
            style={{ fontSize: "clamp(2.8rem, 7vw, 6.25rem)" }}
          >
            ALL PROJECTS.
          </h1>
          <p className="hero-enter hero-enter-d1 mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">
            Across SaaS platforms, CRM, hospitality, fintech, government GIS, and mobile — systems designed, engineered, and shipped end-to-end.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.1] pt-6">
            <SlidingFilterBar options={options} value={filter} onChange={setFilter} />
            <span className="font-mono text-[11px] uppercase tracking-wider text-inkMuted">
              {visible.length} systems
            </span>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1440px] px-5 pb-24 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {visible.map((project) => (
              <article key={project.id} className="editorial-card group flex flex-col">
                <div className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-inkMuted">
                  {project.year} · {project.category}
                </div>
                <button
                  type="button"
                  onClick={() => setActive(project)}
                  className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-2xl border border-black/[0.1] bg-neutral-900 text-left shadow-sm focus:outline-none"
                >
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    className="zoom-target h-full w-full object-cover"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setActive(project)}
                  className="mt-4 cursor-pointer text-left font-display text-lg font-bold tracking-tight text-[#111111] group-hover:underline"
                >
                  {project.title}
                </button>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                  {project.description}
                </p>
                <div className="mt-3">
                  <MiniStackBadges names={project.tech} limit={6} />
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer onCopy={copyText} />
      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
      <EmailModal open={emailOpen} onClose={() => setEmailOpen(false)} onCopy={copyText} />
      <Toast message={toastMsg} />
    </div>
  )
}

export default ProjectsPage
