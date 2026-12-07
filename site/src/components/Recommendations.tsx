import { useState } from 'react'
import { evaluationIndicators, recommendations } from '../data/content'
import { ChapterHeader, Section, SourceNote, StatusTag } from './ui'

export function Recommendations() {
  const [open, setOpen] = useState(0)
  const r = recommendations[open]
  return (
    <Section id="recommendations" surface="well">
      <ChapterHeader
        id="recommendations"
        split
        title="Five recommendations"
        lede="A staged path from one pilot corridor to a possible citywide partnership, with evaluation before any expansion."
      />

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <ol className="border-t border-ink lg:col-span-4" aria-label="Select a recommendation">
          {recommendations.map((x, i) => {
            const on = open === i
            return (
              <li key={x.n} className="border-b border-rule">
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls="rec-detail"
                  onClick={() => setOpen(i)}
                  className={`group flex w-full items-baseline gap-4 py-4 text-left transition-colors duration-200 ${on ? 'text-field' : 'text-ink-2 hover:text-ink'}`}
                >
                  <span className={`tabular font-serif text-[1.75rem] leading-none font-medium ${on ? 'text-accent' : 'text-muted'}`}>{x.n}</span>
                  <span className={`leading-snug ${on ? 'font-semibold' : ''}`}>{x.title}</span>
                </button>
              </li>
            )
          })}
        </ol>

        <article id="rec-detail" aria-live="polite" className="bg-paper p-6 md:p-10 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-[0.9375rem] text-muted">Recommendation {r.n}</p>
            <StatusTag s="proposed" />
          </div>
          <h3 className="mt-3 text-[clamp(1.75rem,1.4vw+1.1rem,2.5rem)] leading-[1.1]">{r.title}</h3>
          <p className="mt-4 max-w-[62ch] font-serif text-[1.1875rem] leading-relaxed">{r.brief}</p>

          <dl className="mt-8 grid border-t border-ink md:grid-cols-2">
            <Block title="Responsible agencies" items={r.agencies} />
            <Block title="Proposed actions" items={r.actions} right />
            <Block title="Policy instruments" items={r.instruments} />
            <Block title="Implementation challenges" items={r.challenges} tone="text-hazard" right />
            <div className="border-t border-rule py-5 md:col-span-2">
              <dt className="text-[0.9375rem] font-semibold text-evidence">Evaluation measures</dt>
              <dd className="m-0 mt-2 leading-snug">{r.measures.join('; ')}</dd>
            </div>
          </dl>
          <p className="mt-4 text-[0.875rem] leading-snug text-muted">
            Instruments marked existing are in place today; all others are proposals. No legal authority is assumed: joint bodies, cost sharing and
            changes to operator contracts would need legal and contractual review.
          </p>
        </article>
      </div>

      {/* Print: all five in full */}
      <div className="hidden print:block">
        {recommendations.map((x) => (
          <div key={x.n} className="mt-4">
            <p className="font-semibold">
              {x.n}. {x.title}
            </p>
            <p className="text-sm">{x.brief}</p>
            <p className="text-sm">
              Agencies: {x.agencies.join('; ')}. Measures: {x.measures.join('; ')}.
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 max-w-4xl">
        <SourceNote title="Appendix B: proposed evaluation indicators">
          <table className="w-full border-collapse text-left text-ink">
            <thead>
              <tr className="text-[0.875rem] text-muted">
                <th className="border-b border-ink pb-1 font-medium">Policy objective</th>
                <th className="border-b border-ink pb-1 font-medium">Evaluation indicator</th>
              </tr>
            </thead>
            <tbody>
              {evaluationIndicators.map(([o, i]) => (
                <tr key={o}>
                  <td className="border-b border-rule py-2 pr-4 font-semibold">{o}</td>
                  <td className="border-b border-rule py-2">{i}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </SourceNote>
      </div>
    </Section>
  )
}

function Block({ title, items, tone = 'text-muted', right = false }: { title: string; items: string[]; tone?: string; right?: boolean }) {
  return (
    <div className={`border-t border-rule py-5 first:border-t-0 md:[&:nth-child(2)]:border-t-0 ${right ? 'md:border-l md:pl-6' : 'md:pr-6'}`}>
      <dt className={`text-[0.9375rem] font-semibold ${tone}`}>{title}</dt>
      <dd className="m-0">
        <ul className="mt-2 space-y-1.5 leading-snug">
          {items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </dd>
    </div>
  )
}
