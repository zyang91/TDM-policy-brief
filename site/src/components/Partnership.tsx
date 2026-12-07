import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react'
import { useState } from 'react'
import { stages } from '../data/content'
import { ChapterHeader, Section, StatusTag } from './ui'

/** Grid placement of the four stages so they read as a clockwise cycle: 1 → 2 ↓ 3 ← 4 ↑ 1 */
const place = ['md:col-start-1 md:row-start-1', 'md:col-start-2 md:row-start-1', 'md:col-start-2 md:row-start-2', 'md:col-start-1 md:row-start-2']

export function Partnership() {
  const [active, setActive] = useState(0)
  const s = stages[active]

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const n = (active + step + stages.length) % stages.length
    setActive(n)
    document.getElementById(`stage-tab-${n}`)?.focus()
  }

  return (
    <Section id="partnership" surface="field">
      <div className="[&_header_p]:text-field-muted">
        <ChapterHeader
          id="partnership"
          split
          title="An Integrated Employer-Public Transit Partnership"
          lede="Four linked components connect employer TDM programs with the public network. Select a stage to see how it would work."
        />
      </div>

      <figure className="m-0 grid gap-10 lg:grid-cols-12 lg:gap-8" aria-labelledby="partnership-fig-title">
        <div className="lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 id="partnership-fig-title" className="text-title">
              <span className="font-sans text-[0.8em] font-semibold text-field-muted">Figure 4. </span>
              How the partnership would work
            </h3>
            <StatusTag s="proposed" className="bg-seal-soft" />
          </div>

          {/* The cycle */}
          <div className="relative">
            <ol role="tablist" aria-label="Partnership stages" onKeyDown={onKey} className="grid gap-3 md:grid-cols-2 md:grid-rows-2 md:gap-x-16 md:gap-y-14">
              {stages.map((st, i) => {
                const on = i === active
                return (
                  <li key={st.key} role="presentation" className={`min-w-0 ${place[i]}`}>
                    <button
                      id={`stage-tab-${i}`}
                      role="tab"
                      type="button"
                      aria-selected={on}
                      aria-controls="stage-panel"
                      tabIndex={on ? 0 : -1}
                      onClick={() => setActive(i)}
                      className={`flex h-full w-full items-start gap-4 rounded-[2px] border p-4 text-left transition-colors duration-200 md:min-h-36 ${
                        on ? 'border-seal bg-seal text-field-2' : 'border-dashed border-field-ink/50 text-field-ink hover:border-field-ink hover:bg-field-2'
                      }`}
                    >
                      <span className="font-serif text-[2rem] leading-none font-medium">{st.n}</span>
                      <span className="min-w-0">
                        <span className="block font-serif text-[1.25rem] leading-snug font-medium">{st.title}</span>
                        <span className={`mt-1.5 block text-[0.875rem] leading-snug ${on ? 'text-field-2/85' : 'text-field-muted'}`}>{st.summary}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>

            {/* Connectors between the four boxes (wide screens) */}
            <div aria-hidden className="pointer-events-none absolute inset-0 hidden text-seal md:block">
              <ArrowRight className="absolute top-[25%] left-1/2 size-7 -translate-x-1/2 -translate-y-1/2" />
              <ArrowDown className="absolute top-1/2 left-3/4 size-7 -translate-x-1/2 -translate-y-1/2" />
              <ArrowLeft className="absolute top-[75%] left-1/2 size-7 -translate-x-1/2 -translate-y-1/2" />
              <ArrowUp className="absolute top-1/2 left-1/4 size-7 -translate-x-1/2 -translate-y-1/2 opacity-70" />
            </div>
          </div>
          <figcaption className="mt-5 text-[1.0625rem] leading-snug font-medium text-field-ink">
            Shared services come first; reinvestment at stage 4 can only feed back into the network if verified savings materialise.
          </figcaption>
          <details className="group mt-4 border-t border-field-ink/25 pt-3 text-[0.9375rem] text-field-muted">
            <summary className="cursor-pointer font-medium text-field-ink hover:text-seal">Source and method</summary>
            <p className="mt-2 max-w-[62ch] leading-relaxed">
              Stages, actions and stakeholders: the policy brief’s proposed policy and recommendations. The whole framework is a proposal; none of it is in
              place. Drawing the stages as a cycle is this site’s reading of how stage 4 feeds stage 1. Arrows show sequence, not money.
            </p>
          </details>
        </div>

        {/* Detail panel */}
        <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${active}`} tabIndex={0} className="self-start bg-paper p-6 text-ink lg:col-span-5 md:p-8">
          <p className="text-[0.875rem] text-muted">Stage {s.n}</p>
          <h4 className="mt-1 text-[1.5rem] leading-tight">{s.title}</h4>
          <ul className="mt-4 space-y-2 text-[0.9375rem] leading-snug">
            {s.operations.slice(0, 3).map((o) => (
              <li key={o} className="border-t border-rule pt-2 first:border-t-0 first:pt-0">
                {o}
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-3 border-t border-ink pt-4 text-[0.9375rem] leading-snug">
            <div>
              <dt className="font-semibold">Who</dt>
              <dd className="m-0 text-ink-2">{s.stakeholders.join(', ')}</dd>
            </div>
            <div>
              <dt className="font-semibold text-hazard">Main obstacle</dt>
              <dd className="m-0 text-ink-2">{s.challenges[0]}</dd>
            </div>
            <div>
              <dt className="font-semibold text-field">Builds on today</dt>
              <dd className="m-0 text-ink-2">{s.existing}</dd>
            </div>
          </dl>
        </div>
      </figure>

      {/* Print: every stage in full */}
      <div className="hidden print:block">
        {stages.map((st) => (
          <div key={st.key} className="mt-4">
            <p className="font-semibold">
              Stage {st.n}: {st.title}
            </p>
            <ul className="list-disc pl-5 text-sm">
              {st.operations.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
