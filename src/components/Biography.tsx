import { useEffect, useRef } from "react"
import chairilImg from "../assets/chairil.jpg"

const MANIFESTO =
  "I DON'T BUILD SOFTWARE TO CHASE HYPE. I ARCHITECT END-TO-END PRODUCTION SYSTEMS ACROSS WEB, MOBILE, AND DISTRIBUTED BACKENDS — BUILT TO SURVIVE REAL TRAFFIC, MESSY NETWORKS, AND GROWING TEAMS."

const WORDS = MANIFESTO.split(/\s+/)

function Biography() {
  const textRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const el = textRef.current
    if (!el) return
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>(".illum-word"))

    const update = () => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const start = vh * 0.88
      const end = vh * 0.22
      const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end + rect.height * 0.35)))
      const litCount = Math.round(progress * spans.length)
      spans.forEach((span, idx) => {
        span.style.color = idx < litCount ? "#FFFFFF" : "rgba(255,255,255,0.22)"
      })
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update, { passive: true })
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  return (
    <section
      id="about"
      className="grid-lines-dark relative w-full border-t border-white/[0.08] bg-[#111111] py-20 text-white sm:py-28 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
        <div className="mb-12 flex items-center justify-between text-white/30">
          <span className="crosshair">+</span>
          <span className="crosshair">+</span>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-4 lg:gap-0">
          <div className="lg:col-span-1 lg:pr-8" data-reveal>
            <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/[0.12] bg-[#18181B]">
              <div
                className="prism-layer pointer-events-none absolute -right-10 top-6 z-0 h-56 w-40 rounded-full blur-2xl"
                style={{
                  background: "linear-gradient(180deg, rgba(34,211,238,0.32), rgba(192,132,252,0.36), rgba(251,146,60,0.28))",
                }}
              />
              <img
                src={chairilImg}
                alt="Portrait of Chairil Rafi Purnama"
                className="relative z-10 h-full w-full object-cover object-center grayscale contrast-110 transition-all duration-500 group-hover:grayscale-0"
                loading="eager"
              />
            </div>

            <div className="mt-4 flex items-baseline justify-between gap-2">
              <div>
                <div className="font-display text-sm font-bold tracking-tight text-white">
                  Chairil Rafi Purnama
                </div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-white/45">
                  Senior Full Stack Engineer
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 lg:pl-12">
            <p
              ref={textRef}
              className="font-display text-3xl font-bold uppercase leading-[1.03] tracking-[-0.04em] sm:text-5xl lg:text-[3.6rem]"
            >
              {WORDS.map((word, idx) => (
                <span key={`${word}-${idx}`}>
                  <span className="illum-word" style={{ color: "rgba(255,255,255,0.22)" }}>
                    {word}
                  </span>
                  {idx < WORDS.length - 1 ? " " : ""}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Biography
