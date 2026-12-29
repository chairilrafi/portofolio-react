import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"

interface NavbarProps {
  onOpenEmail: () => void
}

const NAV_ITEMS = [
  { id: "about", label: "About", mobileLabel: "About" },
  { id: "architecture", label: "Architecture", mobileLabel: "Architecture" },
  { id: "work", label: "Work", mobileLabel: "Selected Work" },
  { id: "labs", label: "Archive", mobileLabel: "Project Archive" },
  { id: "experience", label: "Experience", mobileLabel: "Experience" },
  { id: "stack", label: "Stack", mobileLabel: "Tech Arsenal" },
]

function Navbar({ onOpenEmail }: NavbarProps) {
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    let lastScrollY = window.scrollY || 0
    const onScroll = () => {
      const currentY = window.scrollY || 0
      if (currentY > 96 && currentY > lastScrollY + 6) {
        setHidden(true)
      } else if (currentY < lastScrollY - 4 || currentY <= 48) {
        setHidden(false)
      }
      lastScrollY = currentY
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [menuOpen])

  const jumpTo = (targetId: string) => {
    setMenuOpen(false)
    if (location.pathname !== "/") {
      navigate("/")
      window.setTimeout(() => {
        if (targetId === "hero") {
          window.scrollTo({ top: 0, behavior: "smooth" })
        } else {
          document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      }, 120)
      return
    }
    if (targetId === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <>
      <header
        id="topNav"
        className={`fixed top-0 right-0 left-0 z-40 border-b border-black/[0.08] bg-[#EDEDED]/85 backdrop-blur-md ${
          hidden ? "is-hidden" : ""
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault()
              jumpTo("hero")
            }}
            className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-[-0.04em] text-[#111111]"
          >
            <span className="inline-flex items-center gap-0.5" aria-hidden="true">
              <span className="h-3.5 w-1.5 rounded-l-full bg-[#111111]" />
              <span className="h-3.5 w-3.5 rounded-full bg-[#111111]" />
            </span>
            <span>
              Chairil<sup className="ml-0.5 font-mono text-[10px]">®</sup>
            </span>
          </a>

          <nav
            className="hidden items-center gap-7 font-mono text-[11px] uppercase tracking-wider text-neutral-600 md:flex"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  jumpTo(item.id)
                }}
                className="transition-colors hover:text-[#111111]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenEmail}
              className="btn-spring cursor-pointer rounded-full bg-[#111111] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-white"
            >
              Email Me
            </button>
            <button
              type="button"
              aria-label="Open Menu"
              onClick={() => setMenuOpen(true)}
              className="btn-spring cursor-pointer rounded-full border border-black/[0.12] bg-white px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#111111] md:hidden"
            >
              + Menu
            </button>
          </div>
        </div>
      </header>

      <div
        id="menuOverlay"
        className={`menu-overlay grid-lines-dark fixed inset-0 z-50 flex flex-col justify-between bg-[#111111] p-6 text-white sm:p-10 ${
          menuOpen ? "is-open" : ""
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex items-center justify-between border-b border-white/[0.1] pb-5">
          <span className="font-display text-lg font-bold tracking-[-0.04em]">
            Chairil<sup className="ml-0.5 font-mono text-[10px]">®</sup>
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="btn-spring cursor-pointer rounded-full bg-white/10 px-4 py-2 font-mono text-xs uppercase tracking-wider text-white"
          >
            Close ✕
          </button>
        </div>

        <nav className="my-auto flex flex-col gap-3 py-8" aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              onClick={(e) => {
                e.preventDefault()
                jumpTo(item.id)
              }}
              className="font-display text-4xl font-bold uppercase tracking-[-0.04em] text-white/80 transition-colors hover:text-white sm:text-5xl"
            >
              {item.mobileLabel}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-between border-t border-white/[0.1] pt-5 font-mono text-xs uppercase tracking-wider">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              onOpenEmail()
            }}
            className="btn-spring cursor-pointer rounded-full bg-white px-5 py-2.5 font-semibold text-[#111111]"
          >
            Email Me
          </button>
          <span className="text-white/45">chairil.net</span>
        </div>
      </div>
    </>
  )
}

export default Navbar
