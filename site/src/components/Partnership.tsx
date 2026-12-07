import { FigureArt } from './FigureArt'
import { useState } from 'react'
import { stages } from '../data/content'
import { ChapterHeader, Section, StatusTag } from './ui'

const stopNames = ['Shared services', 'Joint governance', 'Shared financing', 'Resilience investment']
const connections = ['Align routes with stations', 'Agree who plans and operates', 'Pool eligible resources', 'Reinvest verified savings, if any']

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

      <div className="partnership-art"><FigureArt name="partnership" /></div>

      <figure className="m-0 grid gap-10 lg:grid-cols-12 lg:gap-8" aria-labelledby="partnership-fig-title">
        <div className="lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 id="partnership-fig-title" className="text-title">
              <span className="font-sans text-[0.8em] font-semibold text-field-muted">Figure 4. </span>
              How the partnership would work
            </h3>
            <StatusTag s="proposed" className="text-seal!" />
          </div>

          <div className="policy-network">
            <div className="policy-origins" aria-label="Inputs to shared services">
              <span>Employer TDM</span><span>Public transit</span>
              <svg aria-hidden="true" width="214" height="37" viewBox="0 0 214 37">
                <path d="M17 0V37M143 0V5Q143 17 131 17H29Q17 17 17 29" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <div className="policy-route">
              <ol role="tablist" aria-orientation="vertical" aria-label="Partnership stages" onKeyDown={onKey}>
                {stages.map((st, i) => (
                  <li key={st.key} role="presentation">
                    <button id={`stage-tab-${i}`} role="tab" type="button" aria-selected={i === active}
                      aria-controls="stage-panel" tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>
                      <span className="policy-stop">{st.n}</span>
                      <span>{stopNames[i]}</span>
                    </button>
                    <p>{connections[i]}</p>
                  </li>
                ))}
              </ol>
              <div className="policy-return" aria-hidden="true" />
            </div>
          </div>
          <figcaption className="mt-5 text-[1.0625rem] leading-snug font-medium text-field-ink">
            The dashed line shows a possible return from resilience investment to the shared network, conditional on verified savings.
          </figcaption>
          <details className="group mt-4 pt-3 text-[0.9375rem] text-field-muted">
            <summary className="cursor-pointer font-medium text-field-ink hover:text-seal">Source and method</summary>
            <p className="mt-2 max-w-[62ch] leading-relaxed">
              Stages, actions and stakeholders: the policy brief’s proposed policy and recommendations. The whole framework is a proposal; none of it is in
              place. Drawing the stages as a cycle is this site’s reading of how stage 4 feeds stage 1. Arrows show sequence, not money.
            </p>
          </details>
        </div>

        {/* Detail panel */}
        <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${active}`} tabIndex={0} className="policy-detail self-start bg-paper p-6 text-ink lg:col-span-5 md:p-8">
          <p className="text-[0.875rem] text-muted">Stage {s.n}</p>
          <h4 className="mt-1 text-[1.5rem] leading-tight">{s.title}</h4>
          <p className="mt-3 text-ink-2">{s.summary}</p>
          <ul className="mt-4 space-y-2 text-[0.9375rem] leading-snug">
            {s.operations.map((o) => (
              <li key={o} className="pt-2 first:pt-0">
                {o}
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-3 pt-4 text-[0.9375rem] leading-snug">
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
