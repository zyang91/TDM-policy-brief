import { useState } from 'react'
import { timeline } from '../data/content'
import { ChapterHeader, Section, StatusTag } from './ui'

export function Timeline() {
  const [year, setYear] = useState(0)
  const t = timeline[year]
  return (
    <Section id="timeline" opening="double">
      <ChapterHeader
        id="timeline"
        title="A three-year implementation timeline"
        lede="Appendix A of the brief: a proposed sequence for the pilot, with a decision to continue, adjust or stop at the end of each year."
      />

      <p className="mb-6">
        <StatusTag s="proposed" />
      </p>

      {/* Year selector: three columns on a shared rule; the rule fills as years advance */}
      <div role="tablist" aria-label="Pilot year" className="relative grid grid-cols-3 border-t-2 border-rule">
        <div
          aria-hidden
          className="absolute -top-0.5 left-0 h-0.5 w-full origin-left bg-seal-ink transition-transform duration-500 ease-[var(--ease-out)]"
          style={{ transform: `scaleX(${(year + 1) / 3})` }}
        />
        {timeline.map((y, i) => {
          const on = year === i
          return (
            <button
              key={y.year}
              role="tab"
              type="button"
              id={`year-tab-${i}`}
              aria-selected={on}
              aria-controls="year-panel"
              onClick={() => setYear(i)}
              className={`pt-5 pr-4 pb-2 text-left transition-colors duration-200 ${on ? 'text-field' : 'text-muted hover:text-ink'}`}
            >
              <span className="block text-[0.9375rem]">Year {y.year}</span>
              <span className={`mt-1 block font-serif text-[clamp(1.25rem,1.2vw+0.8rem,1.875rem)] leading-tight ${on ? 'font-medium' : ''}`}>{y.phase}</span>
            </button>
          )
        })}
      </div>

      <div id="year-panel" role="tabpanel" aria-labelledby={`year-tab-${year}`} className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-8">
        <ol className="lg:col-span-7">
          {t.activities.map((a, i) => (
            <li key={a} className="grid grid-cols-[2.5rem_minmax(0,1fr)] border-t border-rule py-4 font-serif text-[1.1875rem] leading-snug last:border-b">
              <span className="tabular text-muted">{i + 1}</span>
              {a}
            </li>
          ))}
        </ol>
        <div className="space-y-6 lg:col-span-4 lg:col-start-9">
          <div className="bg-seal-soft p-6">
            <p className="text-[0.9375rem] font-semibold text-seal-ink">Decision at the end of year {t.year}</p>
            <p className="mt-2 font-serif text-[1.375rem] leading-snug text-field">{t.decision}</p>
          </div>
          <p className="text-[0.9375rem] leading-relaxed text-muted">
            <strong className="font-semibold text-ink">As written in the brief. </strong>
            {t.appendix}
          </p>
        </div>
      </div>

      <div className="hidden print:block">
        {timeline.map((y) => (
          <p key={y.year} className="mt-2 text-sm">
            <strong>
              Year {y.year}, {y.phase}:
            </strong>{' '}
            {y.activities.join('; ')}.
          </p>
        ))}
      </div>
    </Section>
  )
}
