import { useEffect, useRef, useState } from "react"

export interface FilterOption<T extends string> {
  value: T
  label: string
}

interface SlidingFilterBarProps<T extends string> {
  options: FilterOption<T>[]
  value: T
  onChange: (value: T) => void
  compact?: boolean
}

export function SlidingFilterBar<T extends string>({
  options,
  value,
  onChange,
  compact = false,
}: SlidingFilterBarProps<T>) {
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const [slider, setSlider] = useState<{ left: number; width: number }>({ left: 4, width: 0 })

  useEffect(() => {
    const update = () => {
      const btn = btnRefs.current[value]
      if (btn) {
        setSlider({ left: btn.offsetLeft, width: btn.offsetWidth })
      }
    }
    update()
    const raf = requestAnimationFrame(update)
    window.addEventListener("resize", update)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", update)
    }
  }, [value, options.length])

  return (
    <div className="relative inline-flex flex-wrap items-center self-start rounded-full border border-black/[0.1] bg-white p-1 lg:self-auto">
      <div
        className="pill-slider pointer-events-none absolute top-1 bottom-1 left-0 z-0 rounded-full bg-[#111111]"
        style={{
          width: slider.width ? `${slider.width}px` : undefined,
          transform: `translate3d(${slider.left}px, 0, 0)`,
          opacity: slider.width ? 1 : 0,
        }}
      />
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            ref={(el) => {
              btnRefs.current[opt.value] = el
            }}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`relative z-10 cursor-pointer rounded-full font-mono uppercase tracking-wider transition-colors ${
              compact ? "px-3 py-1.5 text-[10px]" : "px-3.5 py-1.5 text-[10px] sm:text-[11px]"
            } ${active ? "font-semibold text-white" : "text-neutral-600 hover:text-[#111111]"}`}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
