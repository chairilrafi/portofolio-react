import { useState } from "react"
import type { CSSProperties } from "react"
import { MiniStackBadges } from "./StackIcon"

interface RoleItem {
  id: string
  company: string
  location: string
  period: string
  role: string
  stack: string[]
  bullets: string[]
}

const RESUME_ROLES: RoleItem[] = [
  {
    id: "balimmo",
    company: "PT. Balimmo Development Group",
    location: "Bali, Indonesia",
    period: "Jan 2026 – Present",
    role: "Senior Full Stack Developer",
    stack: ["Next.js", "NestJS", "Laravel", "Odoo", "Flutter", "PostgreSQL", "MinIO", "Redis", "Docker", "Nomad", "Consul"],
    bullets: [
      "Leading end-to-end development of two interconnected products: the internal 'Villa Construction' CRM and the greenfield 'Villa Management' SAAS, covering the full villa development and short-term rental lifecycle across multiple countries.",
      "Engineered 'Villa Construction' on a Laravel monolith covering leads, prospects, projects, billing transactions (estimates, fundcalls, contracts, land fundcalls), accounting (forecasting, recurring billing, contractor payments), share-invest, and Odoo digital contract signing.",
      "Architected 'Villa Management' as microservices across Next.js + React/Vite web frontend, NestJS monorepo (Prisma + Fastify), MinIO object storage, FastAPI image compression, Redis caching, Docker, Nomad, Consul, and Flutter mobile apps with FCM push notifications.",
      "Integrated ChannelX to unify Airbnb, Booking.com, and Trip.com into a single PMS/omnichannel hub with per-villa P&L reporting and role-based task/inspection scheduling.",
    ],
  },
  {
    id: "alpha",
    company: "PT. Alpha Cipta Teknologi",
    location: "Bandung, Indonesia",
    period: "Jun 2025 – Dec 2025",
    role: "Senior Full Stack Developer & IT Consultant",
    stack: ["Next.js", "Golang", "PostgreSQL", "Vue.js", "Flutter", "React", ".NET Core", "Python"],
    bullets: [
      "Spearheaded a Next.js Web GIS platform for the Kab. Kampar Government to visualize and manage regional geographic data.",
      "Led end-to-end development of PARMA (CRM & PJP) across Flutter (Mobile), Vue.js (Web), and Golang with PostgreSQL (API).",
      "Architected the Alpha POS system across Flutter Mobile, Next.js Web, and a robust Golang backend.",
      "Pioneered Computer Vision AI research inside PARMA for automated product and people counting, while leading Scrum sprints via Jira and full Play Store / App Store releases.",
    ],
  },
  {
    id: "ids",
    company: "PT. Inovasi Dinamika Solusi",
    location: "Bandung, Indonesia",
    period: "Dec 2022 – May 2025",
    role: "Senior Mobile Developer & IT Consultant",
    stack: ["Flutter", "Dart", "Android"],
    bullets: [
      "Directed the Mobile Development Team in building and scaling internal and client-facing Flutter solutions with full Play Store and App Store publishing.",
      "Designed and developed IDS Attendance HRIS (payroll, attendance, leave management, announcements) and pivoted it into Sakti POJ for PT. Pesona Optima Jasa with multi-role access and task delegation.",
      "Built Rabbani Mobile E-Commerce in Flutter with TriPay Payment Gateway and modernized Ticmi Data using Flutter Web.",
    ],
  },
  {
    id: "sphere",
    company: "PT. Sphere Global Solusi",
    location: "Bandung, Indonesia",
    period: "Mar 2022 – Nov 2022",
    role: "Senior Full Stack Developer & IT Consultant",
    stack: ["Flutter", "Golang", "PostgreSQL", "React"],
    bullets: [
      "Led Front-End development of the Pajang E-commerce ecosystem unifying Customer Mobile, Windows POS, and React Admin CMS via Flutter.",
      "Developed DRC (Digital Record Card) for PT. Haleon using Flutter, Golang, and PostgreSQL to digitize field sales records.",
      "Coordinated development cycles as Team Leader using Trello and conducted system analysis across mobile and desktop platforms.",
    ],
  },
  {
    id: "cahya",
    company: "PT. Cahya Acitya Indonesia",
    location: "Jakarta, Indonesia",
    period: "Jan 2022 – Mar 2022",
    role: "Kotlin Developer & Startup IT Consultant",
    stack: ["Kotlin", "Android"],
    bullets: [
      "Accelerated Phase 1 delivery of the BNI Agen 46 mobile banking app under a high-urgency timeline for Bank Negara Indonesia.",
      "Developed bill payments, PPOB transactions, cash withdrawals, deposits, and hardware-level EDC connectivity for Debit card and TapCash transactions.",
    ],
  },
  {
    id: "weyland",
    company: "PT. Weyland Indonesia Perkasa",
    location: "Jakarta, Indonesia",
    period: "Sep 2019 – Dec 2021",
    role: "Senior Mobile Developer",
    stack: ["Flutter", "Dart", "Android"],
    bullets: [
      "Spearheaded R&D and migration from Native Android to Flutter, cutting development time by 50% with a single codebase for iOS and Android.",
      "Rebuilt the atozGO Super App (food delivery, e-commerce, e-money top-ups) and migrated atozPay Fintech plus Merchant/Driver apps.",
      "Mentored engineers on Flutter best practices and state management while managing task control and product analysis.",
    ],
  },
  {
    id: "bee",
    company: "PT. Bee Solution Partner",
    location: "Bandung, Indonesia",
    period: "May 2019 – Aug 2019",
    role: "Web Developer & IT Consultant",
    stack: ["React"],
    bullets: [
      "Developed a dynamic React.js CMS for company profile content, team profiles, service listings, and banner advertisements.",
      "Optimized the web UI for a responsive, high-performance experience across desktop and mobile.",
    ],
  },
]

const TIMELINE = [
  { id: "bee", year: "2019", company: "Bee Solution", label: "React Dynamic CMS", height: "lg:min-h-[175px]", bg: "bg-white/[0.03] hover:bg-white/[0.08]" },
  { id: "weyland", year: "2021", company: "Weyland Indonesia", label: "AtozGo Super App", height: "lg:min-h-[210px]", bg: "bg-white/[0.04] hover:bg-white/[0.09]" },
  { id: "sphere", year: "2022", company: "BNI & Sphere Global", label: "Banking EDC & Haleon", height: "lg:min-h-[245px]", bg: "bg-white/[0.05] hover:bg-white/[0.1]" },
  { id: "alpha", year: "2025", company: "IDS & Alpha Cipta", label: "Sakti POJ, Web GIS, PARMA", height: "lg:min-h-[280px]", bg: "bg-white/[0.06] hover:bg-white/[0.11]" },
  { id: "balimmo", year: "2026", company: "Balimmo Group", label: "PropTech SaaS Architecture", height: "lg:min-h-[320px]", bg: "bg-white/[0.08] hover:bg-white/[0.14]", highlight: true },
]

const COMPANY_LOGOS = [
  {
    name: "BALIMMO",
    icon: (
      <svg className="h-6 w-6 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M4 22L14 5L24 22H18.5L14 14L9.5 22H4Z" fill="#0D9488" />
        <rect x="11.5" y="18" width="5" height="4" fill="#111111" />
      </svg>
    ),
  },
  {
    name: "ALPHA CIPTA",
    icon: (
      <svg className="h-6 w-6 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <polygon points="14,3 25,23 19.5,23 14,12.5 8.5,23 3,23" fill="#2563EB" />
        <circle cx="14" cy="20" r="2.5" fill="#111111" />
      </svg>
    ),
  },
  {
    name: "IDS",
    icon: (
      <svg className="h-6 w-6 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="6" height="20" rx="2" fill="#7C3AED" />
        <rect x="11" y="4" width="6" height="12" rx="2" fill="#111111" />
        <rect x="19" y="10" width="6" height="14" rx="2" fill="#7C3AED" />
      </svg>
    ),
  },
  {
    name: "SPHERE GLOBAL",
    icon: (
      <svg className="h-6 w-6 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <circle cx="14" cy="14" r="10" stroke="#0284C7" strokeWidth="2.6" />
        <ellipse cx="14" cy="14" rx="4.5" ry="10" stroke="#111111" strokeWidth="1.8" />
        <line x1="4" y1="14" x2="24" y2="14" stroke="#0284C7" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    name: "BNI AGEN 46",
    icon: (
      <svg className="h-6 w-6 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="22" height="22" rx="5" fill="#EA580C" />
        <path d="M8 18L13 9H16.5L11.5 18H8Z" fill="white" />
        <circle cx="18.5" cy="16" r="2.8" fill="white" />
      </svg>
    ),
  },
  {
    name: "WEYLAND",
    icon: (
      <svg className="h-6 w-6 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M3 6L8.5 22L14 11L19.5 22L25 6H20.5L17.5 15L14 8L10.5 15L7.5 6H3Z" fill="#D97706" />
      </svg>
    ),
  },
  {
    name: "BEE SOLUTION",
    icon: (
      <svg className="h-6 w-6 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <polygon points="14,3 23.5,8.5 23.5,19.5 14,25 4.5,19.5 4.5,8.5" stroke="#CA8A04" strokeWidth="2.6" fill="none" />
        <circle cx="14" cy="14" r="3.5" fill="#111111" />
      </svg>
    ),
  },
  {
    name: "HALEON",
    icon: (
      <svg className="h-6 w-6 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M14 4L24 14L14 24L4 14L14 4Z" stroke="#16A34A" strokeWidth="2.6" fill="none" />
        <circle cx="14" cy="14" r="3" fill="#16A34A" />
      </svg>
    ),
  },
]

const EDUCATION = [
  {
    period: "Sep 2023 – Jul 2027 (Expected)",
    institution: "Universitas Komputer Indonesia",
    program: "S1 Information Systems",
  },
  {
    period: "Aug 2016 – Jun 2019",
    institution: "SMKN 4 Bandung",
    program: "Software Engineering",
  },
]

interface ExperienceProps {
  onNotify: (msg: string) => void
}

function Experience({ onNotify }: ExperienceProps) {
  const [openId, setOpenId] = useState<string | null>("balimmo")

  const jumpToRole = (id: string) => {
    setOpenId(id)
    window.setTimeout(() => {
      document.querySelector(`[data-role-row="${id}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" })
    }, 60)
  }

  const handlePrint = () => {
    onNotify("Preparing resume view for print / PDF")
    window.setTimeout(() => window.print(), 250)
  }

  const doubled = [...COMPANY_LOGOS, ...COMPANY_LOGOS]

  return (
    <section
      id="experience"
      className="grid-lines-dark relative w-full border-t border-white/[0.08] bg-[#111111] pt-0 pb-20 text-white sm:pb-28"
    >
      {/* 1-Line Monochrome Company Logo Marquee */}
      <div className="w-full overflow-hidden border-b border-black/[0.1] bg-[#EDEDED] py-5 text-[#111111] sm:py-6">
        <div className="company-marquee-wrap overflow-hidden select-none">
          <div className="company-marquee-track items-center gap-10 px-6 sm:gap-14">
            {doubled.map((c, idx) => (
              <div
                key={`${c.name}-${idx}`}
                className="company-logo-item inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap"
                title={c.name}
              >
                {c.icon}
                <span className="font-display text-sm font-bold leading-none tracking-tight text-[#111111] sm:text-base">
                  {c.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-5 pt-20 sm:px-8 sm:pt-28">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2
            className="font-display text-3xl font-bold uppercase leading-[0.94] tracking-[-0.045em] text-white sm:text-5xl"
            data-reveal
          >
            EXPERIENCE.
          </h2>
          <button
            type="button"
            onClick={handlePrint}
            className="btn-spring cursor-pointer self-start rounded-full bg-white px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#111111] lg:self-auto"
          >
            Print / Save PDF ↗
          </button>
        </div>

        {/* Stepped Rainbow Career Spectrum Timeline */}
        <div className="mb-16 grid grid-cols-1 items-end gap-3 border-b border-white/[0.12] sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
          {TIMELINE.map((step, idx) => (
            <button
              key={step.id}
              type="button"
              onClick={() => jumpToRole(step.id)}
              className={`group flex min-h-[155px] cursor-pointer flex-col justify-between text-left transition-colors ${step.height} ${step.bg} ${
                idx < TIMELINE.length - 1 ? "border-white/[0.1] lg:border-r" : ""
              }`}
              data-reveal
              style={{ "--delay": `${idx * 60}ms` } as CSSProperties}
            >
              <div className="rainbow-line h-[3px] w-full" />
              <div className="flex flex-1 flex-col justify-between p-5">
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-bold text-white">{step.year}</span>
                  <span className={`font-mono text-xs group-hover:text-white ${step.highlight ? "text-cyan-300" : "text-white/40"}`}>
                    ↓
                  </span>
                </div>
                <div className="mt-4">
                  <div className={`font-mono text-[10px] font-semibold uppercase ${step.highlight ? "text-cyan-300" : "text-white"}`}>
                    {step.company}
                  </div>
                  <p className={`mt-1 font-mono text-[9px] uppercase ${step.highlight ? "text-white/60" : "text-white/50"}`}>
                    {step.label}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Interactive Resume Accordion */}
        <div className="divide-y divide-white/[0.1] border-t border-white/[0.12]">
          {RESUME_ROLES.map((r) => {
            const isOpen = openId === r.id
            return (
              <div
                key={r.id}
                data-role-row={r.id}
                className={`acc-item py-6 ${isOpen ? "is-open" : ""}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : r.id)}
                  className="group grid w-full cursor-pointer grid-cols-1 items-center gap-3 text-left focus:outline-none lg:grid-cols-12"
                >
                  <div className="font-mono text-[11px] uppercase tracking-wider text-white/50 lg:col-span-2">
                    {r.period}
                  </div>
                  <div className="lg:col-span-5">
                    <div className="font-display text-xl font-bold tracking-tight text-white transition-transform group-hover:translate-x-1 sm:text-2xl">
                      {r.company}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-white/45">
                      {r.location}
                    </div>
                  </div>
                  <div className="lg:col-span-4">
                    <div className="font-mono text-xs font-semibold uppercase tracking-wider text-white/85">
                      {r.role}
                    </div>
                  </div>
                  <div className="flex lg:col-span-1 lg:justify-end">
                    <span className="acc-plus inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.18] font-mono text-lg text-white">
                      +
                    </span>
                  </div>
                </button>

                <div className="acc-body">
                  <div className="acc-inner">
                    <div className="space-y-5 pt-6 lg:pl-[16.66%]">
                      <MiniStackBadges names={r.stack} onDark />
                      <ul className="space-y-2.5">
                        {r.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5 text-sm leading-relaxed text-white/75 sm:text-base">
                            <span className="mt-0.5 font-mono font-bold text-cyan-400">→</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Clean Minimal Education Row (No GPA/Score) */}
        <div className="mt-16 border-t border-white/[0.12] pt-12" data-reveal>
          <div className="mb-6 font-mono text-[11px] uppercase tracking-wider text-white/50">EDUCATION</div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {EDUCATION.map((edu, idx) => (
              <div
                key={edu.institution}
                className={idx === 0 ? "border-b border-white/[0.08] pb-6 md:border-b-0 md:pb-0" : ""}
              >
                <div className="font-mono text-[11px] uppercase text-white/45">{edu.period}</div>
                <h3 className="mt-1.5 font-display text-xl font-bold text-white">{edu.institution}</h3>
                <p className="mt-1 text-sm text-white/65">{edu.program}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
