import { useMemo, useState } from "react"
import type { CSSProperties } from "react"
import { Link } from "react-router-dom"
import { isPlatformMatch, platformLabel, projects } from "../data/projects"
import type { Project, ProjectPlatform } from "../data/projects"
import { SlidingFilterBar } from "./SlidingFilterBar"
import { MiniStackBadges } from "./StackIcon"
import ProjectModal from "./ProjectModal"

type ArchiveFilter = "all" | ProjectPlatform

const archiveProjects = projects.filter((p) => !p.featured)
const INITIAL_LIMIT = 10

function Labs() {
  const [filter, setFilter] = useState<ArchiveFilter>("all")
  const [active, setActive] = useState<Project | null>(null)

  const options = useMemo(
    () => [
      { value: "all" as const, label: `ALL (${archiveProjects.length})` },
      { value: "web" as const, label: "WEB" },
      { value: "mobile" as const, label: "MOBILE" },
    ],
    [],
  )

  const filtered = useMemo(
    () => archiveProjects.filter((p) => isPlatformMatch(p, filter)),
    [filter],
  )
  const visible = filtered.slice(0, INITIAL_LIMIT)

  return (
    <section
      id="labs"
      className="grid-lines-light relative w-full border-t border-black/[0.08] bg-[#EDEDED] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
        <div className="mb-10 flex items-center justify-between text-inkMuted/60">
          <span className="crosshair">+</span>
          <span className="crosshair">+</span>
        </div>

        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2
            className="font-display text-3xl font-bold uppercase leading-[0.94] tracking-[-0.045em] text-[#111111] sm:text-5xl"
            data-reveal
          >
            PROJECT ARCHIVE.
          </h2>

          <div data-reveal style={{ "--delay": "110ms" } as CSSProperties}>
            <SlidingFilterBar options={options} value={filter} onChange={setFilter} />
          </div>
        </div>

        <div className="divide-y divide-black/[0.1] border-t border-black/[0.12]">
          {visible.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setActive(project)}
              className="lab-row group grid w-full cursor-pointer grid-cols-1 items-center gap-3 px-2 py-5 text-left hover:bg-white/60 focus:outline-none sm:px-3 lg:grid-cols-12 lg:gap-4"
            >
              <div className="font-mono text-xs text-inkMuted lg:col-span-1">{project.year.split(" ")[0]}</div>
              <div className="flex items-center gap-2.5 lg:col-span-3">
                <span className="font-display text-lg font-bold tracking-tight text-[#111111] transition-transform duration-300 group-hover:translate-x-1.5 sm:text-xl">
                  {project.title}
                </span>
              </div>
              <div className="line-clamp-2 text-xs leading-snug text-neutral-600 sm:text-sm lg:col-span-5">
                {project.description}
              </div>
              <div className="flex lg:col-span-1 lg:justify-center">
                {project.tech[0] && <MiniStackBadges names={[project.tech[0]]} />}
              </div>
              <div className="flex items-center justify-between gap-3 lg:col-span-2 lg:justify-end">
                <span className="rounded-full border border-black/[0.1] bg-white px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-[#111111]">
                  {platformLabel(project.platform)}
                </span>
                <span className="font-mono text-sm text-inkMuted transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:text-[#111111]">
                  ↗
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.1] pt-6">
          <span className="font-mono text-[11px] uppercase tracking-wider text-inkMuted">
            Showing {visible.length} of {filtered.length} archived systems
          </span>
          <Link
            to="/projects"
            className="btn-spring rounded-full bg-[#111111] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white"
          >
            View All {projects.length} Projects ↗
          </Link>
        </div>
      </div>

      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </section>
  )
}

export default Labs
