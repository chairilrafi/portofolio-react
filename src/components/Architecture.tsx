import { useState } from "react"
import type { CSSProperties } from "react"

interface LedgerRow {
  id: string
  index: string
  source: string
  symptom: string
  systemTitle: string
  project: string
  flow: string
  outcome: string
  stack: string[]
}

const LEDGER_ROWS: LedgerRow[] = [
  {
    id: "ota",
    index: "01",
    source: "Bookings in chat threads",
    symptom: "Dates, prices, and guest notes split across WhatsApp and email replies",
    systemTitle: "Unified reservation hub",
    project: "Villa Management PMS",
    flow: "Airbnb, Booking.com, and Trip.com sync through ChannelX into one calendar and task queue",
    outcome: "One live occupancy view across owners, admins, and field staff",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Redis", "Flutter"],
  },
  {
    id: "sheets",
    index: "02",
    source: "Daily recaps in spreadsheets",
    symptom: "Manual formulas, file version drift, and slow end-of-month reconciliation",
    systemTitle: "Structured billing & P&L ledger",
    project: "Villa Construction CRM",
    flow: "Estimates, fundcalls, recurring billing, and contractor payments share one relational model",
    outcome: "Consistent financial records linked straight to Odoo contract signing",
    stack: ["Laravel", "PostgreSQL", "Odoo", "Docker"],
  },
  {
    id: "offline",
    index: "03",
    source: "Unstable checkouts on spotty networks",
    symptom: "Lost receipts, stuck loading states, and double-submitted retail orders",
    systemTitle: "Offline-first transaction queue",
    project: "Alpha POS",
    flow: "Transactions write locally on device first, then sync cleanly when connectivity returns",
    outcome: "Uninterrupted checkout across mobile and web counters",
    stack: ["Flutter", "Golang", "Next.js", "PostgreSQL"],
  },
  {
    id: "handoff",
    index: "04",
    source: "Repeated entry across teams",
    symptom: "Field visits, attendance, and approvals re-typed into separate admin tools",
    systemTitle: "Role-based workflow & audit trail",
    project: "PARMA & Sakti POJ",
    flow: "Permissions, schedules, and approvals run from one API with traceable status history",
    outcome: "Fewer manual handoffs between field teams and back office",
    stack: ["Flutter", "Vue.js", "Golang", "PostgreSQL"],
  },
]

const PRINCIPLES = [
  { label: "Data model", value: "Single source of truth" },
  { label: "Resilience", value: "Offline-first queue sync" },
  { label: "Governance", value: "Role-based access & logs" },
]

function Architecture() {
  const [activeId, setActiveId] = useState<string>(LEDGER_ROWS[0].id)
  const active = LEDGER_ROWS.find((row) => row.id === activeId) ?? LEDGER_ROWS[0]

  return (
    <section
      id="architecture"
      className="grid-lines-light relative w-full border-t border-black/[0.08] bg-[#EDEDED] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2
            className="max-w-2xl font-display text-3xl font-bold leading-[1.02] tracking-[-0.04em] text-[#111111] sm:text-5xl"
            data-reveal
          >
            How scattered ops become one system
          </h2>
          <p
            className="max-w-sm text-sm leading-relaxed text-neutral-600 sm:text-base"
            data-reveal
            style={{ "--delay": "60ms" } as CSSProperties}
          >
            Replacing ad-hoc chats, spreadsheets, and duplicate entries with one web, mobile, and backend workflow teams actually run on.
          </p>
        </div>

        {/* Flat Swiss Before / After Ledger */}
        <div
          className="overflow-hidden rounded-2xl border border-black/[0.1] bg-white"
          data-reveal
          style={{ "--delay": "100ms" } as CSSProperties}
        >
          {/* Table Header Row */}
          <div className="grid grid-cols-1 border-b border-black/[0.08] bg-[#F7F7F7] px-5 py-3 font-mono text-xs text-inkMuted sm:px-8 lg:grid-cols-12 lg:px-0">
            <div className="lg:col-span-6 lg:border-r lg:border-black/[0.08] lg:px-8">
              Before: fragmented input
            </div>
            <div className="hidden lg:col-span-6 lg:block lg:px-8">
              After: connected system spec
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Selectable Manual Input Rows */}
            <div
              className="divide-y divide-black/[0.08] border-b border-black/[0.08] lg:col-span-6 lg:border-r lg:border-b-0"
              role="group"
              aria-label="Operational problems"
            >
              {LEDGER_ROWS.map((row) => {
                const isSelected = row.id === active.id
                return (
                  <button
                    key={row.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveId(row.id)}
                    onFocus={() => setActiveId(row.id)}
                    onMouseEnter={() => setActiveId(row.id)}
                    className={`group flex w-full cursor-pointer items-start gap-4 px-5 py-5 text-left transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#111111] sm:px-8 sm:py-6 ${
                      isSelected ? "bg-[#111111] text-white" : "bg-white text-[#111111] hover:bg-[#F5F5F5]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 shrink-0 font-mono text-xs tabular-nums transition-colors duration-200 ${
                        isSelected ? "text-white/60" : "text-inkMuted"
                      }`}
                    >
                      {row.index}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-display text-base font-medium leading-snug tracking-[-0.02em] sm:text-lg">
                          {row.source}
                        </span>
                        <svg
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            isSelected ? "translate-x-0.5 text-white" : "text-inkMuted group-hover:text-[#111111]"
                          }`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                      </div>
                      <p
                        className={`mt-1 text-sm leading-relaxed transition-colors duration-200 ${
                          isSelected ? "text-white/70" : "text-neutral-600"
                        }`}
                      >
                        {row.symptom}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Right: Calm System Spec Detail */}
            <div className="flex flex-col justify-between bg-[#FAFAFA] p-5 sm:p-8 lg:col-span-6 lg:p-10">
              <div key={active.id} className="space-y-6 transition-opacity duration-200">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] pb-4 font-mono text-xs text-inkMuted">
                  <span className="tabular-nums">Spec {active.index}</span>
                  <span>{active.project}</span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-medium leading-tight tracking-[-0.03em] text-[#111111] sm:text-3xl">
                    {active.systemTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base">
                    {active.flow}
                  </p>
                </div>

                <dl className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
                  <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-mono text-xs text-inkMuted">Replaces</dt>
                    <dd className="text-sm text-[#111111] sm:col-span-2">{active.source}</dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-mono text-xs text-inkMuted">Result</dt>
                    <dd className="text-sm text-[#111111] sm:col-span-2">{active.outcome}</dd>
                  </div>
                  <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-mono text-xs text-inkMuted">Stack used</dt>
                    <dd className="font-mono text-xs text-neutral-700 sm:col-span-2">
                      {active.stack.join(" · ")}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Factual Engineering Summary Strip */}
          <div className="grid grid-cols-1 divide-y divide-black/[0.08] border-t border-black/[0.08] bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {PRINCIPLES.map((item) => (
              <div key={item.label} className="px-5 py-4 sm:px-8">
                <div className="font-mono text-xs text-inkMuted">{item.label}</div>
                <div className="mt-1 font-display text-sm font-medium text-[#111111] sm:text-base">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Architecture
