import { useEffect, useRef } from "react"

function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const heroEl = heroRef.current
    if (!heroEl || !window.matchMedia("(pointer: fine)").matches) return
    const onMove = (e: PointerEvent) => {
      const r = heroEl.getBoundingClientRect()
      const px = ((e.clientX - r.left) / r.width) * 100
      const py = ((e.clientY - r.top) / r.height) * 100
      heroEl.style.setProperty("--hx", `${px.toFixed(1)}%`)
      heroEl.style.setProperty("--hy", `${py.toFixed(1)}%`)
    }
    heroEl.addEventListener("pointermove", onMove)
    return () => heroEl.removeEventListener("pointermove", onMove)
  }, [])

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section
      id="hero"
      ref={heroRef}
      className="grid-lines-light relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#EDEDED] pt-24 pb-8 sm:pt-28 sm:pb-10"
    >
      <div className="hero-prism-spotlight pointer-events-none absolute inset-0 z-0" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 sm:px-8">
        <div className="flex items-center justify-between pt-2 text-inkMuted/60">
          <span className="crosshair">+</span>
          <span className="crosshair">+</span>
        </div>

        <div className="my-auto py-12 sm:py-16">
          <h1
            className="hero-enter font-display font-bold uppercase leading-[0.88] tracking-[-0.055em] text-[#111111]"
            style={{ fontSize: "clamp(3rem, 9.6vw, 8.75rem)" }}
          >
            <span className="block">
              <span className="hero-kinetic-word">SYSTEMS</span>{" "}
              <span className="hero-kinetic-word">BUILT</span>
            </span>
            <span className="mt-1 block sm:mt-2 lg:pl-[12.5%]">
              <span className="hero-kinetic-word">FOR</span>{" "}
              <span className="hero-kinetic-word">REAL</span>{" "}
              <span className="hero-kinetic-word">TRAFFIC.</span>
            </span>
          </h1>

          <div className="hero-enter hero-enter-d1 mt-10 grid grid-cols-1 gap-6 sm:mt-14 lg:grid-cols-4">
            <div className="lg:col-span-2 lg:col-start-3">
              <p className="max-w-xl text-base leading-relaxed text-neutral-600 sm:text-xl">
                End-to-end engineering across web, mobile, and distributed backends. Turning complex workflows into{" "}
                <span className="font-semibold text-[#111111]">fast, reliable production products.</span>
              </p>
            </div>
          </div>
        </div>

        <div className="hero-enter hero-enter-d2 flex flex-col justify-between gap-3 border-t border-black/[0.1] pt-6 font-mono text-[10px] uppercase tracking-wider text-inkMuted sm:flex-row sm:items-center sm:text-[11px]">
          <span>CHAIRIL RAFI PURNAMA — SENIOR FULL STACK ENGINEER</span>
          <button
            type="button"
            onClick={scrollToAbout}
            className="inline-flex cursor-pointer items-center gap-2 self-start text-[#111111] transition-opacity hover:opacity-70 sm:self-auto"
          >
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-cue-arrow">↓</span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
