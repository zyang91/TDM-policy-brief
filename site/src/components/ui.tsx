import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { sourceById } from '../data/sources'
import { statusLabel, type Status } from '../data/content'

/** In-text author–date citation that links to the bibliography entry. */
export function Cite({ id, loc, paren = true }: { id: string; loc?: string; paren?: boolean }) {
  const s = sourceById[id]
  if (!s) return <span className="text-hazard">[citation missing: {id}]</span>
  const label = paren ? s.cite.replace(/ \((.+)\)$/, ', $1') : s.cite
  const text = loc ? `${label}, ${loc}` : label
  return (
    <a href={`#src-${id}`} className="link font-sans text-[0.82em]">
      {paren ? `(${text})` : text}
    </a>
  )
}

const statusStyle: Record<Status, string> = {
  existing: 'border-rule-strong text-field',
  outcome: 'border-evidence text-evidence',
  research: 'border-accent text-accent',
  target: 'border-muted text-ink-2',
  proposed: 'border-seal bg-seal-soft text-seal-ink',
  hypothetical: 'border-dashed border-seal-ink text-seal-ink',
}

/** Quiet sentence-case label stating the evidentiary status of a claim. */
export function StatusTag({ s, className = '' }: { s: Status; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-[2px] border px-1.5 py-px text-[0.8125rem] leading-snug font-medium whitespace-nowrap ${statusStyle[s]} ${className}`}>
      {statusLabel[s]}
    </span>
  )
}

/** Collapsible “source and method” note attached to every chart. */
export function SourceNote({ children, title = 'Source, units and method' }: { children: ReactNode; title?: string }) {
  return (
    <details className="group mt-6 border-t border-rule pt-3 text-[0.9375rem] text-muted">
      <summary className="flex cursor-pointer list-none items-center gap-1 font-medium text-ink select-none hover:text-accent">
        <ChevronRight aria-hidden className="size-4 shrink-0 group-open:rotate-90" />
        {title}
      </summary>
      <div className="mt-3 max-w-[70ch] space-y-2 pl-5 leading-relaxed">{children}</div>
    </details>
  )
}

/** Caveat for missing or unverified data: a tinted well, its lead-in inside the sentence. */
export function DataLimitation({ children, inline = false }: { children: ReactNode; inline?: boolean }) {
  return (
    <div role="note" className={`text-[0.9375rem] leading-relaxed text-ink ${inline ? 'border-t border-rule pt-3' : 'bg-seal-soft px-5 py-4'}`}>
      <strong className="font-semibold text-seal-ink">Data limitation. </strong>
      {children}
    </div>
  )
}

/**
 * Chapter head. No kicker: the running head carries the chapter number.
 * `split` puts the lede beside the head (baselines aligned), the default stacks it.
 */
export function ChapterHeader({ title, lede, split = false, id }: { title: string; lede?: ReactNode; split?: boolean; id: string }) {
  if (split)
    return (
      <header className="mb-16 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h2 id={`${id}-title`} className="text-section leading-[1.04] lg:col-span-6">
          {title}
        </h2>
        {lede && <p className="text-lead max-w-[48ch] leading-normal text-ink-2 lg:col-span-5 lg:col-start-8">{lede}</p>}
      </header>
    )
  return (
    <header className="mb-16 max-w-4xl">
      <h2 id={`${id}-title`} className="text-section leading-[1.04]">
        {title}
      </h2>
      {lede && <p className="text-lead mt-6 max-w-[58ch] leading-normal text-ink-2">{lede}</p>}
    </header>
  )
}

/** Plain wrapper kept for layout; the page uses one entrance (the hero) and no scroll reveals. */
export function Reveal({ children, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return <div className={className}>{children}</div>
}

type Surface = 'paper' | 'well' | 'field'
const surfaceStyle: Record<Surface, string> = {
  paper: 'bg-paper text-ink',
  well: 'bg-paper-2 text-ink',
  field: 'bg-field text-field-ink',
}

/** A chapter. The outer element owns the surface and rhythm, `.container` the width. */
export function Section({
  id,
  children,
  surface = 'paper',
  opening = 'none',
  className = '',
}: {
  id: string
  children: ReactNode
  surface?: Surface
  opening?: 'none' | 'double' | 'hair'
  className?: string
}) {
  const open = opening === 'double' ? 'double-rule' : opening === 'hair' ? 'border-t border-rule' : ''
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-16 ${surfaceStyle[surface]} ${className}`}>
      <div className="container py-[var(--section-gap-s)]">
        <div className={`${open} ${opening !== 'none' ? 'pt-16' : ''}`}>{children}</div>
      </div>
    </section>
  )
}

/** Figure: title and scope, the graphic, a reading of it, and its source. No box: a rule opens it. */
export function Figure({
  label,
  title,
  meta,
  children,
  interpretation,
  note,
  desc,
}: {
  label: string
  title: string
  meta: string
  children: ReactNode
  interpretation: ReactNode
  note: ReactNode
  desc?: string
}) {
  const descId = `${label.replace(/\s+/g, '-').toLowerCase()}-desc`
  return (
    <figure className="m-0 border-t-2 border-ink pt-5" aria-describedby={desc ? descId : undefined}>
      <h3 className="text-title">
        <span className="font-sans text-[0.8em] font-semibold text-muted">{label}. </span>
        {title}
      </h3>
      <p className="mt-2 text-[0.9375rem] text-muted">{meta}</p>
      {desc && (
        <p id={descId} className="sr-only">
          {desc}
        </p>
      )}
      <div className="mt-8">{children}</div>
      <figcaption className="mt-8 max-w-[70ch] font-serif text-[1.0625rem] leading-relaxed text-ink">
        <strong className="font-sans text-[0.9375rem] font-semibold">How to read it. </strong>
        {interpretation}
      </figcaption>
      <SourceNote>{note}</SourceNote>
    </figure>
  )
}
