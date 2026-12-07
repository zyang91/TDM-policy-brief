import { RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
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

  const chartData = [{ name: 'Infrastructure pool', private: r.P, public: r.M, savings: r.R }]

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
          <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-3">
            <h3 className="text-title">Assumptions</h3>
            <button type="button" onClick={() => setV(defaults)} className="inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] text-accent hover:underline">
              <RotateCcw aria-hidden className="size-3.5" /> Reset
            </button>
          </div>
          <div className="divide-y divide-rule">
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

        {/* Outputs */}
        <div className="flex flex-col lg:col-span-7" aria-live="polite">
          <div className="bg-field p-6 text-field-ink md:p-8">
            <p className="text-[0.9375rem] text-field-muted">Resources potentially available for infrastructure, per year</p>
            <p className="tabular mt-3 font-serif text-[clamp(2.75rem,3.5vw+1rem,4.5rem)] leading-none font-medium">{fmt(r.total)}</p>
            <p className="mt-3 text-[0.9375rem] text-field-muted">Under these illustrative assumptions</p>
          </div>

          <dl className="grid border-b border-rule sm:grid-cols-2">
            <Out label="Total private contribution" value={fmt(r.P)} formula="employers × contribution" />
            <Out
              label="Net operating savings"
              value={fmt(r.S)}
              formula="avoidable − integration costs"
              warn={r.S < 0 ? 'Integration costs exceed avoidable costs, so there are no savings to reinvest.' : undefined}
              right
            />
            <Out label="Municipal match (public)" value={fmt(r.M)} formula="match % × private contribution" />
            <Out label="Reinvested savings" value={fmt(r.R)} formula="reinvest % × max(net savings, 0)" right />
          </dl>

          <figure className="m-0 pt-8">
            <figcaption className="font-semibold">Funding composition</figcaption>
            <p className="text-[0.875rem] text-muted">Millions of Colombian pesos per year, illustrative scenario</p>
            <div
              className="mt-4 h-32"
              role="img"
              aria-label={`Composition: private ${Math.round(r.privateShare * 100)}%, public match ${Math.round(r.publicShare * 100)}%, reinvested savings ${Math.round(r.savingsShare * 100)}%.`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ left: 0, right: 16, top: 4, bottom: 0 }}>
                  <CartesianGrid horizontal={false} stroke="var(--color-rule)" />
                  <XAxis type="number" tickFormatter={(n: number) => n.toLocaleString('en-US')} fontSize={12} stroke="var(--color-muted)" />
                  <YAxis type="category" dataKey="name" hide />
                  <Tooltip formatter={(n) => fmt(Number(n))} cursor={{ fill: 'var(--color-paper-3)' }} />
                  <Bar dataKey="private" name="Private contributions" stackId="a" fill="var(--color-seal)" isAnimationActive={false} />
                  <Bar dataKey="public" name="Municipal match" stackId="a" fill="var(--color-field)" isAnimationActive={false} />
                  <Bar dataKey="savings" name="Reinvested net savings (mixed origin)" stackId="a" fill="var(--color-evidence)" isAnimationActive={false} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <dl className="mt-4 grid grid-cols-3 border-t border-rule pt-3 text-[0.9375rem]">
              <div>
                <dt className="flex items-center gap-2 text-muted">
                  <span aria-hidden className="inline-block size-3 bg-seal" /> Private
                </dt>
                <dd className="tabular m-0 mt-1 font-semibold">{Math.round(r.privateShare * 100)}%</dd>
              </div>
              <div className="border-l border-rule pl-4">
                <dt className="flex items-center gap-2 text-muted">
                  <span aria-hidden className="inline-block size-3 bg-field" /> Public match
                </dt>
                <dd className="tabular m-0 mt-1 font-semibold">{Math.round(r.publicShare * 100)}%</dd>
              </div>
              <div className="border-l border-rule pl-4">
                <dt className="flex items-center gap-2 text-muted">
                  <span aria-hidden className="inline-block size-3 bg-evidence" /> Reinvested savings
                </dt>
                <dd className="tabular m-0 mt-1 font-semibold">{Math.round(r.savingsShare * 100)}%</dd>
              </div>
            </dl>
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

function Out({ label, value, formula, warn, right = false }: { label: string; value: string; formula: string; warn?: string; right?: boolean }) {
  return (
    <div className={`border-t border-rule py-5 ${right ? 'sm:border-l sm:pl-6' : 'sm:pr-6'}`}>
      <dt className="text-[0.9375rem] text-muted">{label}</dt>
      <dd className={`tabular m-0 mt-1 font-serif text-[1.75rem] leading-tight font-medium ${warn ? 'text-hazard' : 'text-field'}`}>{value}</dd>
      <dd className="m-0 mt-1 font-mono text-[0.8125rem] text-muted">{formula}</dd>
      {warn && <dd className="m-0 mt-2 text-[0.875rem] text-hazard">{warn}</dd>}
    </div>
  )
}
