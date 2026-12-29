import { findStack } from "../data/stack"
import type { StackItem } from "../data/stack"

function CustomStackSvg({ kind }: { kind: NonNullable<StackItem["customSvg"]> }) {
  if (kind === "minio") {
    return (
      <svg className="h-7 w-7" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="#C72C48" />
        <path d="M9 22V10L16 17L23 10V22" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (kind === "nomad") {
    return (
      <svg className="h-7 w-7" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <polygon points="16,3 28,10 28,22 16,29 4,22 4,10" fill="#00CA8E" />
        <path d="M11 21V11L21 21V11" stroke="#0B1F19" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (kind === "consul") {
    return (
      <svg className="h-7 w-7" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="11" stroke="#F24C53" strokeWidth="2.5" strokeDasharray="4 3" />
        <circle cx="16" cy="16" r="4.5" fill="#F24C53" />
      </svg>
    )
  }
  return (
    <svg className="h-7 w-7" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="11" cy="16" r="5" stroke="#A24689" strokeWidth="3" />
      <circle cx="21" cy="16" r="5" stroke="#714B67" strokeWidth="3" />
    </svg>
  )
}

export function StackGlyph({
  item,
  sizeClass = "text-3xl",
  onDark = false,
}: {
  item: StackItem
  sizeClass?: string
  onDark?: boolean
}) {
  if (item.customSvg) {
    return (
      <span className="stack-glyph inline-flex items-center justify-center">
        <CustomStackSvg kind={item.customSvg} />
      </span>
    )
  }
  const colorFix = item.darkInvert ? (onDark ? " text-white" : " text-[#111111]") : ""
  return <i className={`stack-glyph ${item.devicon ?? ""} ${sizeClass}${colorFix} leading-none`} aria-hidden="true" />
}

export function MiniStackBadges({
  names,
  onDark = false,
  limit,
}: {
  names: string[]
  onDark?: boolean
  limit?: number
}) {
  const boxCls = onDark
    ? "bg-white/[0.07] border-white/[0.14] hover:border-white/40"
    : "bg-white border-black/[0.1] hover:border-[#111111]"
  const slice = limit ? names.slice(0, limit) : names

  const seen = new Set<string>()
  const resolved: StackItem[] = []
  for (const name of slice) {
    const item = findStack(name)
    if (item && !seen.has(item.name)) {
      seen.add(item.name)
      resolved.push(item)
    }
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {resolved.map((item) => (
        <span
          key={item.name}
          className={`mini-icon-badge inline-flex h-8 w-8 cursor-default items-center justify-center rounded-lg border ${boxCls}`}
          aria-label={item.name}
        >
          {item.customSvg ? (
            <span className="stack-glyph inline-flex scale-[0.62] items-center justify-center">
              <CustomStackSvg kind={item.customSvg} />
            </span>
          ) : (
            <i
              className={`stack-glyph ${item.devicon ?? ""} text-[15px] leading-none${
                item.darkInvert ? (onDark ? " text-white" : " text-[#111111]") : ""
              }`}
              aria-hidden="true"
            />
          )}
          <span className="icon-tooltip rounded-full border border-white/15 bg-[#111111] px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-white shadow-xl">
            {item.name}
          </span>
        </span>
      ))}
    </div>
  )
}
