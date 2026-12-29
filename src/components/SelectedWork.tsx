import { useState } from "react"
import type { CSSProperties } from "react"
import { Link } from "react-router-dom"
import { featuredProjects, projects } from "../data/projects"
import type { Project } from "../data/projects"
import { MiniStackBadges } from "./StackIcon"
import ProjectModal from "./ProjectModal"

const EDITORIAL_ASPECTS = [
  "aspect-[16/10]",
  "aspect-square",
  "aspect-[3/4]",
  "aspect-[16/10]",
  "aspect-[4/3]",
  "aspect-[4/3]",
]

function SelectedWork() {
  const [active, setActive] = useState<Project | null>(null)

  return (
    <section
      id="work"
      className="grid-lines-light relative w-full border-t border-black/[0.08] bg-[#EDEDED] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2
            className="font-display text-4xl font-bold uppercase leading-[0.92] tracking-[-0.045em] text-[#111111] sm:text-6xl"
            data-reveal
          >
            SELECTED WORK.
          </h2>
          <div
            className="flex flex-wrap items-center gap-4"
            data-reveal
            style={{ "--delay": "80ms" } as CSSProperties}
          >
            <span className="font-mono text-[10px] uppercase tracking-wider text-inkMuted sm:text-[11px]">
              CLICK ANY CARD FOR CASE STUDY
            </span>
            <Link
              to="/projects"
              className="btn-spring rounded-full border border-black/[0.14] bg-white px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#111111]"
            >
              All {projects.length} Projects ↗
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {featuredProjects.map((project, idx) => {
            const aspect = EDITORIAL_ASPECTS[idx % EDITORIAL_ASPECTS.length]
            return (
              <article key={project.id} className="editorial-card group flex flex-col">
                <div className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-inkMuted">
                  {project.year} · {project.category}
                </div>
                <button
                  type="button"
                  onClick={() => setActive(project)}
                  className={`relative w-full ${aspect} cursor-pointer overflow-hidden rounded-2xl border border-black/[0.1] bg-neutral-900 text-left shadow-sm focus:outline-none`}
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
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{project.description}</p>
                <div className="mt-3">
                  <MiniStackBadges names={project.tech} limit={6} />
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </section>
  )
}

export default SelectedWork
