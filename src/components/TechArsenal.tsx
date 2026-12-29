import { useMemo, useState } from "react"
import type { CSSProperties } from "react"
import { projects } from "../data/projects"
import { getMatchingProjectNames, STACK_CATALOG } from "../data/stack"
import type { StackCategory, StackItem } from "../data/stack"
import { SlidingFilterBar } from "./SlidingFilterBar"
import { StackGlyph } from "./StackIcon"

type StackFilter = "all" | StackCategory

const FILTER_OPTIONS: { value: StackFilter; label: string }[] = [
  { value: "all", label: "ALL" },
  { value: "core", label: "CORE PRODUCTION" },
  { value: "frontend", label: "FRONTEND" },
  { value: "backend", label: "BACKEND" },
  { value: "mobile", label: "MOBILE" },
  { value: "cloud", label: "CLOUD & LABS" },
]

function TechArsenal() {
  const [filter, setFilter] = useState<StackFilter>("all")
  const [selected, setSelected] = useState<StackItem | null>(null)

  const items = useMemo(
    () =>
      filter === "all"
        ? STACK_CATALOG
        : STACK_CATALOG.filter((item) => item.cats.includes(filter)),
    [filter],
  )

  const selectedProjects = useMemo(
    () => (selected ? getMatchingProjectNames(selected, projects) : []),
    [selected],
  )

  return (
    <section
      id="stack"
      className="grid-lines-light relative w-full border-t border-black/[0.08] bg-[#EDEDED] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2
            className="font-display text-3xl font-bold uppercase leading-[0.94] tracking-[-0.045em] text-[#111111] sm:text-5xl"
            data-reveal
          >
            TECH ARSENAL.
          </h2>

          <div data-reveal style={{ "--delay": "110ms" } as CSSProperties}>
            <SlidingFilterBar options={FILTER_OPTIONS} value={filter} onChange={setFilter} compact />
          </div>
        </div>

        <div
          className="grid gap-3"
          style={{ gridTemplateColumns: "repeat(auto-fill, minmax(74px, 1fr))" }}
        >
          {items.map((item) => {
            const isSelected = selected?.name === item.name
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setSelected(item)}
                aria-label={`${item.name} — ${item.tier}`}
                className={`icon-tile flex aspect-square cursor-pointer items-center justify-center rounded-2xl border border-black/[0.09] bg-white/85 focus:outline-none ${
                  isSelected ? "is-selected" : ""
                }`}
              >
                {item.activeDot && (
                  <span className="rainbow-line absolute top-2 right-2 h-2 w-2 rounded-full" aria-hidden="true" />
                )}
                <StackGlyph item={item} sizeClass="text-3xl" />
                <span className="icon-tooltip rounded-full bg-[#111111] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white shadow-xl">
                  {item.name} · {item.tier}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-black/[0.1] bg-white px-5 py-3.5 font-mono text-[11px] text-neutral-600">
          {selected ? (
            <>
              <span className="font-bold text-[#111111]">
                {selected.name.toUpperCase()} ({selected.tier})
              </span>{" "}
              — Used in:{" "}
              <span className="text-neutral-700">
                {selectedProjects.length > 0
                  ? selectedProjects.join(", ")
                  : selected.fallbackNote ?? "Production & R&D stacks"}
              </span>
            </>
          ) : (
            "Hover any icon for tier · Click to inspect related shipped projects"
          )}
        </div>
      </div>
    </section>
  )
}

export default TechArsenal
