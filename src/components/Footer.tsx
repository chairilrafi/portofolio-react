import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { CONTACT, findStack } from "../data/stack"
import { StackGlyph } from "./StackIcon"

const WORDMARK = ["C", "H", "A", "I", "R", "I", "L"]
const ORB_STACKS = [
  "Rust",
  "AWS",
  "Azure",
  "Spring Boot",
  "Flutter",
  "Golang",
  "Next.js",
  "NestJS",
  "Docker",
  "PostgreSQL",
  "React",
  "Python",
]

interface OrbBody {
  x: number
  y: number
  vx: number
  vy: number
  rot: number
  vrot: number
  size: number
}

function spawnSparks(x: number, y: number) {
  const colors = ["#22D3EE", "#C084FC", "#34D399", "#FB7185", "#FB923C"]
  for (let i = 0; i < 10; i++) {
    const dot = document.createElement("span")
    dot.className = "spark-dot"
    dot.style.left = `${x}px`
    dot.style.top = `${y}px`
    dot.style.background = colors[i % colors.length]
    document.body.appendChild(dot)
    const angle = (Math.PI * 2 * i) / 10 + Math.random() * 0.4
    const dist = 35 + Math.random() * 55
    if (dot.animate) {
      dot.animate(
        [
          { transform: "translate(0,0) scale(1)", opacity: 1 },
          {
            transform: `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px) scale(0)`,
            opacity: 0,
          },
        ],
        { duration: 600, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
      ).onfinish = () => dot.remove()
    } else {
      window.setTimeout(() => dot.remove(), 300)
    }
  }
}

function kickOrb(o: OrbBody) {
  o.vy = -8.5
  o.vx = (Math.random() - 0.5) * 8
  o.vrot = (Math.random() - 0.5) * 6
}

interface FooterProps {
  onCopy: (text: string) => void
}

function Footer({ onCopy }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([])
  const orbRefs = useRef<(HTMLButtonElement | null)[]>([])
  const bodiesRef = useRef<OrbBody[]>([])
  const zeroGRef = useRef(true)
  const pointerRef = useRef({ x: -999, y: -999, active: false })
  const [zeroG, setZeroG] = useState(true)

  const orbItems = ORB_STACKS.map((label) => ({ label, item: findStack(label) }))

  const seedBodies = () => {
    const stage = stageRef.current
    const w = Math.max(stage?.clientWidth || 0, 320)
    const h = Math.max(stage?.clientHeight || 0, 360)
    bodiesRef.current = ORB_STACKS.map((_, i) => ({
      x: w * 0.06 + (i / ORB_STACKS.length) * (w * 0.84),
      y: 45 + (i % 3) * (h * 0.25),
      vx: (Math.random() - 0.5) * 1.1,
      vy: (Math.random() - 0.5) * 0.9,
      rot: (Math.random() - 0.5) * 14,
      vrot: (Math.random() - 0.5) * 0.3,
      size: 54,
    }))
  }

  useEffect(() => {
    zeroGRef.current = zeroG
  }, [zeroG])

  useEffect(() => {
    const footerEl = footerRef.current
    const stageEl = stageRef.current
    if (!footerEl || !stageEl) return

    seedBodies()

    const onMove = (e: PointerEvent) => {
      const fRect = footerEl.getBoundingClientRect()
      footerEl.style.setProperty("--mx", `${e.clientX - fRect.left}px`)
      footerEl.style.setProperty("--my", `${e.clientY - fRect.top}px`)

      const sRect = stageEl.getBoundingClientRect()
      pointerRef.current.x = e.clientX - sRect.left
      pointerRef.current.y = e.clientY - sRect.top
      pointerRef.current.active = true

      letterRefs.current.forEach((letter) => {
        if (!letter) return
        const lRect = letter.getBoundingClientRect()
        const centerX = lRect.left + lRect.width / 2
        const centerY = lRect.top + lRect.height / 2
        const dist = Math.hypot(e.clientX - centerX, e.clientY - centerY)
        if (dist < 220) {
          const s = 1 - dist / 220
          letter.classList.add("is-lit")
          letter.style.transform = `translateY(${(-s * 26).toFixed(1)}px) scaleY(${(1 + s * 0.08).toFixed(3)}) rotate(${(((e.clientX - centerX) / 220) * 8).toFixed(1)}deg)`
        } else {
          letter.classList.remove("is-lit")
          letter.style.transform = "translateY(0) scaleY(1) rotate(0deg)"
        }
      })
    }

    const onLeave = () => {
      pointerRef.current.active = false
      letterRefs.current.forEach((letter) => {
        if (!letter) return
        letter.classList.remove("is-lit")
        letter.style.transform = "translateY(0) scaleY(1) rotate(0deg)"
      })
    }

    footerEl.addEventListener("pointermove", onMove)
    footerEl.addEventListener("pointerleave", onLeave)

    let rafId = 0
    const step = () => {
      const w = stageEl.clientWidth
      const h = stageEl.clientHeight
      if (w > 40 && h > 40) {
        const now = performance.now()
        const isZero = zeroGRef.current
        const ptr = pointerRef.current

        bodiesRef.current.forEach((o, idx) => {
          if (isZero) {
            o.vx *= 0.992
            o.vy *= 0.992
            o.vy += Math.sin(now * 0.0012 + o.x * 0.01) * 0.018
          } else {
            o.vy += 0.38
            o.vx *= 0.99
          }

          if (ptr.active) {
            const dx = o.x + o.size / 2 - ptr.x
            const dy = o.y + o.size / 2 - ptr.y
            const dist = Math.hypot(dx, dy)
            if (dist < 120 && dist > 1) {
              const force = (1 - dist / 120) * 1.65
              o.vx += (dx / dist) * force
              o.vy += (dy / dist) * force
            }
          }

          o.x += o.vx
          o.y += o.vy
          o.rot += o.vrot
          o.vrot *= 0.98

          if (o.x < 12) {
            o.x = 12
            o.vx = Math.abs(o.vx) * 0.75
          }
          if (o.x + o.size > w - 12) {
            o.x = w - o.size - 12
            o.vx = -Math.abs(o.vx) * 0.75
          }
          if (o.y < 12) {
            o.y = 12
            o.vy = Math.abs(o.vy) * 0.75
          }
          if (o.y + o.size > h - 12) {
            o.y = h - o.size - 12
            o.vy = -Math.abs(o.vy) * (isZero ? 0.75 : 0.58)
            if (!isZero) o.vx *= 0.92
          }

          const el = orbRefs.current[idx]
          if (el) {
            el.style.transform = `translate3d(${o.x.toFixed(1)}px, ${o.y.toFixed(1)}px, 0) rotate(${o.rot.toFixed(1)}deg)`
          }
        })
      }
      rafId = requestAnimationFrame(step)
    }

    rafId = requestAnimationFrame(step)

    return () => {
      cancelAnimationFrame(rafId)
      footerEl.removeEventListener("pointermove", onMove)
      footerEl.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  const handleZeroG = () => {
    setZeroG(true)
    bodiesRef.current.forEach((o) => {
      o.vy = -3.5 - Math.random() * 3
      o.vx = (Math.random() - 0.5) * 2.5
    })
  }

  const handleDrop = () => {
    setZeroG(false)
    bodiesRef.current.forEach((o) => {
      o.vx += (Math.random() - 0.5) * 3
    })
  }

  const handleReset = () => {
    setZeroG(true)
    seedBodies()
  }

  const handleOrbClick = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    const o = bodiesRef.current[idx]
    if (!o) return
    kickOrb(o)
    spawnSparks(e.clientX, e.clientY)
  }

  const handleLetterClick = (idx: number, e: React.MouseEvent<HTMLSpanElement>) => {
    const letter = letterRefs.current[idx]
    if (!letter) return
    letter.classList.add("is-lit")
    letter.style.transform = "translateY(-44px) scale(1.12) rotate(-4deg)"
    spawnSparks(e.clientX, e.clientY)
    window.setTimeout(() => {
      letter.style.transform = "translateY(0) scale(1) rotate(0deg)"
    }, 420)
  }

  return (
    <footer
      id="antigravityFooter"
      ref={footerRef}
      className="grid-lines-dark relative w-full overflow-hidden border-t border-white/[0.1] bg-[#0A0A0B] text-white"
    >
      <div className="prisma-spotlight-bg pointer-events-none absolute inset-0 z-0" />
      <div className="rainbow-line relative z-20 h-[2px] w-full" />

      <div
        id="watermarkStage"
        ref={stageRef}
        className="relative z-10 mx-auto flex min-h-[380px] w-full max-w-[1440px] flex-col items-center justify-center overflow-hidden px-4 sm:px-8 md:min-h-[480px]"
      >
        <div className="absolute top-6 right-5 z-30 inline-flex items-center rounded-full border border-white/[0.14] bg-white/[0.03] p-0.5 font-mono text-[10px] uppercase tracking-wider backdrop-blur-sm sm:right-8">
          <button
            type="button"
            onClick={handleZeroG}
            className={`cursor-pointer rounded-full px-3 py-1.5 transition-colors ${
              zeroG ? "bg-white font-semibold text-[#111111]" : "text-white/60 hover:text-white"
            }`}
          >
            Zero-G
          </button>
          <button
            type="button"
            onClick={handleDrop}
            className={`cursor-pointer rounded-full px-3 py-1.5 transition-colors ${
              !zeroG ? "bg-white font-semibold text-[#111111]" : "text-white/60 hover:text-white"
            }`}
          >
            Drop
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="ml-0.5 cursor-pointer rounded-full rounded-l-none border-l border-white/[0.12] px-3 py-1.5 text-white/60 transition-colors hover:text-white"
          >
            Reset
          </button>
        </div>

        <div id="antigravityLayer" className="pointer-events-none absolute inset-0 z-20">
          {orbItems.map(({ label, item }, idx) => (
            <button
              key={label}
              ref={(el) => {
                orbRefs.current[idx] = el
              }}
              type="button"
              aria-label={label}
              onClick={(e) => handleOrbClick(idx, e)}
              className="antigravity-orb pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/[0.18] bg-white/[0.07] shadow-lg backdrop-blur-md hover:bg-white/[0.16] sm:h-14 sm:w-14"
            >
              {item && <StackGlyph item={item} sizeClass="text-2xl" onDark />}
              <span className="icon-tooltip rounded-full bg-white px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#111111] shadow-xl">
                {label}
              </span>
            </button>
          ))}
        </div>

        <div className="relative z-10 w-full py-16 text-center">
          <div
            className="flex flex-nowrap items-center justify-center font-display font-bold uppercase leading-[0.82] tracking-[-0.06em]"
            style={{ fontSize: "clamp(4.2rem, 18vw, 19rem)" }}
          >
            {WORDMARK.map((ch, idx) => (
              <span
                key={`${ch}-${idx}`}
                ref={(el) => {
                  letterRefs.current[idx] = el
                }}
                onClick={(e) => handleLetterClick(idx, e)}
                className="watermark-letter"
              >
                {ch}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-30 mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-4 border-t border-white/[0.1] bg-[#0A0A0B]/90 px-5 py-6 font-mono text-[11px] uppercase tracking-wider backdrop-blur-sm sm:px-8 md:flex-row">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:justify-start">
          <button
            type="button"
            onClick={() => onCopy(CONTACT.email)}
            className="btn-spring inline-flex cursor-pointer items-center gap-2 text-white/85 hover:text-white"
          >
            <svg className="h-4 w-4 text-white/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 6L2 7" />
            </svg>
            <span>{CONTACT.email}</span>
          </button>

          <a
            href={CONTACT.github}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-spring inline-flex items-center gap-2 text-white/70 hover:text-white"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span>GitHub</span>
          </a>

          <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-spring inline-flex items-center gap-2 text-white/70 hover:text-white"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
            <span>LinkedIn</span>
          </a>

          <a
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-spring inline-flex items-center gap-2 text-white/70 hover:text-white"
          >
            <span>WhatsApp</span>
          </a>

          <Link to="/projects" className="btn-spring text-white/70 hover:text-white">
            Projects
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-white/45">
          <span>© 2026 Chairil Rafi Purnama</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="btn-spring cursor-pointer rounded-full bg-white px-4 py-2 font-semibold text-[#111111]"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
