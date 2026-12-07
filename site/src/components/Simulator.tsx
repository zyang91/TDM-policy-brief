import { FigureArt } from './FigureArt'
import { RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { FundingFlow } from './viz/FundingFlow'
import { ChapterHeader, DataLimitation, Section, SourceNote, StatusTag } from './ui'

/**
 * All defaults are ILLUSTRATIVE. None is drawn from a verified Bogotá source.
 * Monetary inputs are in millions of Colombian pesos (COP M) per year.
 */
const defaults = {
  employers: 20,
  contribution: 120, // COP M per employer per year
  avoidable: 1500, // COP M per year, total across the pilot
  integration: 600, // COP M per year
  matchRate: 25, // % of private contributions matched by the city
  reinvestShare: 50, // % of positive net savings reinvested
}
type Inputs = typeof defaults

const fields: { key: keyof Inputs; label: string; help: string; min: number; max: number; step: number; unit: string }[] = [
  { key: 'employers', label: 'Participating employers', help: 'Organisations joining the pilot partnership', min: 0, max: 100, step: 1, unit: 'employers' },
  { key: 'contribution', label: 'Annual contribution per employer', help: 'Paid into the partnership fund each year', min: 0, max: 600, step: 10, unit: 'COP M / yr' },
  { key: 'avoidable', label: 'Avoidable operating costs', help: 'Duplicated shuttle or bus costs that would actually stop, excluding fixed contractual obligations', min: 0, max: 8000, step: 50, unit: 'COP M / yr' },
  { key: 'integration', label: 'New integration & admin costs', help: 'Coordination, data, auditing, procurement and new shared services', min: 0, max: 5000, step: 50, unit: 'COP M / yr' },
  { key: 'matchRate', label: 'Municipal matching contribution', help: 'City match as a share of private contributions, from eligible capital funds', min: 0, max: 100, step: 5, unit: '% of private' },
  { key: 'reinvestShare', label: 'Share of net savings reinvested', help: 'Portion of positive, verified net savings directed to infrastructure', min: 0, max: 100, step: 5, unit: '%' },
]

const fmt = (n: number) => `COP ${Math.round(n).toLocaleString('en-US')} M`

export function Simulator() {
  const [v, setV] = useState<Inputs>(defaults)
  const set = (k: keyof Inputs, n: number) => setV((p) => ({ ...p, [k]: n }))

  const r = useMemo(() => {
    const P = v.employers * v.contribution
    const S = v.avoidable - v.integration
    const M = (v.matchRate / 100) * P
    const R = (v.reinvestShare / 100) * Math.max(S, 0)
    const total = P + M + R
    return { P, S, M, R, total, publicShare: total ? M / total : 0, privateShare: total ? P / total : 0, savingsShare: total ? R / total : 0 }
  }, [v])


  return (
    <Section id="simulator" surface="well">
      <ChapterHeader
        id="simulator"
        split
        title="Explore the financing mechanism"
        lede="Adjust the assumptions to see how private contributions, net operating savings and a municipal match could add up to resources for climate-resilient infrastructure."
      />

      <p className="mb-10 flex max-w-[80ch] flex-wrap items-baseline gap-x-3 gap-y-2 leading-relaxed">
        <StatusTag s="hypothetical" />
        <span>
          <strong className="font-semibold">A hypothetical scenario, not a fiscal forecast.</strong> Every default is illustrative, not Bogotá budget
          data. Results show only the arithmetic of the assumptions.
        </span>
      </p>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Inputs */}
        <form className="bg-paper p-6 md:p-8 lg:col-span-5" onSubmit={(e) => e.preventDefault()} aria-label="Scenario assumptions">
          <div className="flex items-baseline justify-between gap-4 pb-3">
            <h3 className="text-title">Assumptions</h3>
            <button type="button" onClick={() => setV(defaults)} className="inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] text-accent hover:underline">
              <RotateCcw aria-hidden className="size-3.5" /> Reset
            </button>
          </div>
          <div className="space-y-2">
            {fields.map((f) => (
              <div key={f.key} className="py-5">
                <div className="flex items-baseline justify-between gap-3">
                  <label htmlFor={`f-${f.key}`} className="font-semibold">
                    {f.label}
                  </label>
                  <span className="flex items-baseline gap-1.5">
                    <input
                      type="number"
                      aria-label={`${f.label} value`}
                      value={v[f.key]}
                      min={f.min}
                      max={f.max}
                      step={f.step}
                      onChange={(e) => set(f.key, Math.min(f.max, Math.max(f.min, Number(e.target.value) || 0)))}
                      className="tabular w-20 rounded-[2px] border border-muted bg-paper px-2 py-1 text-right"
                    />
                    <span className="text-[0.8125rem] whitespace-nowrap text-muted">{f.unit}</span>
                  </span>
                </div>
                <input
                  id={`f-${f.key}`}
                  type="range"
                  min={f.min}
                  max={f.max}
                  step={f.step}
                  value={v[f.key]}
                  onChange={(e) => set(f.key, Number(e.target.value))}
                  className="mt-3 w-full"
                  aria-describedby={`h-${f.key}`}
                />
                <p id={`h-${f.key}`} className="mt-1 text-[0.875rem] leading-snug text-muted">
                  {f.help}
                </p>
              </div>
            ))}
          </div>
        </form>

        {/* Results */}
        <div className="flex flex-col self-start lg:sticky lg:top-24 lg:col-span-7" aria-live="polite">
          <div className="bg-field p-6 text-field-ink md:p-8">
            <p className="text-[0.9375rem] text-field-muted">Resources for infrastructure per year, hypothetical</p>
            <p className="mt-3 font-serif text-[clamp(2.75rem,3.5vw+1rem,4.5rem)] leading-none font-medium">{fmt(r.total)}</p>
          </div>

          <figure className="m-0 mt-8" aria-labelledby="fig-flow-title">
            <h3 id="fig-flow-title" className="text-title">
              <span className="font-sans text-[0.8em] font-semibold text-muted">Figure 5. </span>
              Where the money would go
            </h3>
            <p className="mt-1 text-[0.875rem] text-muted">Millions of Colombian pesos per year. Band width is proportional to the amount.</p>
            <div className="mt-5"><FigureArt name="scenario" /></div>
            <div className="mt-6">
              <FundingFlow privateAmt={r.P} publicAmt={r.M} savings={Math.max(r.S, 0)} reinvested={r.R} fmt={fmt} />
            </div>
            {r.S < 0 && (
              <p className="mt-4 text-[0.9375rem] font-medium text-hazard">
                Integration costs exceed avoidable costs by {fmt(-r.S)}, so there are no savings to reinvest.
              </p>
            )}
            <figcaption className="mt-5 text-[1.0625rem] leading-snug font-medium">
              {r.total <= 0
                ? 'Under these assumptions, nothing is available for infrastructure.'
                : r.P > r.M + r.R
                  ? 'Under these assumptions, employer contributions supply most of the pool.'
                  : 'Under these assumptions, public money and savings supply at least half of the pool.'}
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SourceNote title="Methods: formulas and assumptions">
            <p className="font-mono text-[0.875rem] leading-7 text-ink">
              P = employers × contribution per employer
              <br />
              S = avoidable operating costs − integration and admin costs
              <br />
              M = match rate × P
              <br />
              R = reinvest share × max(S, 0)
              <br />
              Infrastructure pool = P + M + R
            </p>
            <p>
              The model assumes employer contributions are earmarked for the partnership’s capital fund. If part of P instead pays for jointly operated
              services, lower the contribution input. Avoidable costs must exclude fixed contractual obligations (recommendation 3).
            </p>
            <p>
              Net savings may come from employers (retired duplicate shuttles) or the public side (reallocated service), so they are shown as “mixed
              origin”. Whether integration produces any savings has not been established.
            </p>
          </SourceNote>
        </div>
        <div className="lg:col-span-5">
          <DataLimitation>
            Fare subsidies (the FET), operating expenditure and capital budgets follow different rules and contracts. This simulator does{' '}
            <strong>not</strong> imply that FET resources or operator payments can move into capital projects; any such use would need legal and
            budgetary review.
          </DataLimitation>
        </div>
      </div>
    </Section>
  )
}
