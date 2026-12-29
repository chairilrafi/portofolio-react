import { useEffect } from "react"

export function useScrollReveal() {
  useEffect(() => {
    document.documentElement.classList.add("anim-ready")
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
    if (!els.length) return

    let observer: IntersectionObserver | null = null
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible")
              observer?.unobserve(entry.target)
            }
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
      )
      els.forEach((el) => observer?.observe(el))
    } else {
      els.forEach((el) => el.classList.add("is-visible"))
    }

    const fallbackTimer = window.setTimeout(() => {
      els.forEach((el) => el.classList.add("is-visible"))
    }, 1800)

    return () => {
      observer?.disconnect()
      window.clearTimeout(fallbackTimer)
    }
  }, [])
}
