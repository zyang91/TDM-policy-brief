import { ArrowDown, ArrowRight, Plus } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { ChapterHeader, Cite, DataLimitation, Figure, Section, StatusTag } from './ui'

type Tone = 'field' | 'evidence' | 'accent' | 'seal' | 'hazard'
const toneRule: Record<Tone, string> = {
  field: 'border-field',
  evidence: 'border-evidence',
  accent: 'border-accent',
  seal: 'border-seal',
  hazard: 'border-hazard',
}

/** One term of a financing flow: a coloured top rule, never a box. */
function Term({ title, sub, children, tone, dashed = false }: { title: string; sub?: string; children?: ReactNode; tone: Tone; dashed?: boolean }) {
  return (
    <div className={`min-w-0 flex-1 border-t-2 pt-3 ${toneRule[tone]} ${dashed ? 'border-dashed' : ''}`}>
      <p className="font-semibold text-ink">{title}</p>
      {sub && <p className="mt-0.5 text-[0.9375rem] leading-snug text-muted">{sub}</p>}
      {children && <div className="mt-3 text-[0.9375rem] leading-snug">{children}</div>}
    </div>
  )
}

const Op = ({ plus = false }: { plus?: boolean }) => (
  <div aria-hidden className="flex shrink-0 items-center justify-center py-2 text-muted md:px-3 md:pt-3 md:pb-0">
    {plus ? <Plus className="size-4" /> : (
      <>
        <ArrowRight className="hidden size-4 md:block" />
        <ArrowDown className="size-4 md:hidden" />
      </>
    )}
  </div>
)

export function Finance() {
  const [showProposed, setShowProposed] = useState(false)
  return (
    <Section id="finance">
      {/* Statement: the brief's position, set once, large */}
      <div className="mb-[var(--section-gap-s)] grid gap-8 lg:grid-cols-12">
        <p className="font-serif text-[clamp(1.75rem,1.6vw+1.1rem,2.625rem)] leading-[1.2] font-normal tracking-[-0.01em] text-field lg:col-span-10">
          Bogotá should integrate employer Transportation Demand Management programs with its public transportation network, through shared services,
          shared governance, shared costs, and reinvestment in climate-resilient infrastructure.
        </p>
        <p className="text-[0.9375rem] text-muted lg:col-span-10">The policy brief’s central recommendation.</p>
      </div>

      <div className="double-rule pt-16">
        <ChapterHeader
          id="finance"
          split
          title="Why transportation finance matters"
          lede="Transit connects residents to jobs with less carbon than cars. Its operating costs keep rising, budgets are tight, and climate hazards add new needs."
        />

        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="prose-brief lg:col-span-5">
            <h3 className="text-title mb-4">Public transit and urban development</h3>
            <p>
              Public transportation gives residents, especially low-income residents, access to jobs, education and essential services while
              reducing dependence on cars. For developing cities, it helps absorb rapid growth and narrows unequal access to opportunity.
            </p>
            <p>
              Bogotá has invested heavily in TransMilenio, the Integrated Public Transportation System (SITP) and the Metro now under construction.
              Keeping that network running means balancing affordable fares and service quality against growing operating costs and new projects.
            </p>

            <h3 className="text-title mt-12 mb-4">The Fare Stabilization Fund</h3>
            <p>
              The system relies on fares and public support. The <em>Fondo de Estabilización Tarifaria</em> (FET) covers the difference between
              operating costs and fare revenue. In the 2025 reporting period the Secretaría Distrital de Movilidad transferred{' '}
              <strong className="tabular font-semibold">COP 3,133,588,134,019</strong>, about COP 3.13 trillion, through the FET{' '}
              <Cite id="sdm2026a" loc="p. 19" />.
            </p>

            <h3 className="text-title mt-12 mb-4">Climate-related risks</h3>
            <p>
              The city’s Climate Risk Assessment names flooding, landslides, torrential floods and urban heat islands among its major hazards{' '}
              <Cite id="sda2023" />. Transit may need drainage, flood-resistant stations, safer pedestrian access and shaded stops: investments that
              return little revenue, so new revenue sources could help pay for them.
            </p>
          </div>

          <div className="lg:col-span-7">
            <Figure
              label="Figure 2.1"
              title="How operating and capital needs are paid for"
              meta="Structure of financing flows in the SITP. Amounts appear only where documented, in Colombian pesos for 2025."
              desc="Diagram. Operating account: fare revenue plus the Fare Stabilization Fund (FET) pay SITP operating costs; FET transfers totalled COP 3.13 trillion in the 2025 reporting period. Capital account: public capital budgets fund infrastructure; climate adaptation needs add to capital demand. An optional proposed flow shows employer contributions and verified savings feeding climate-resilient reinvestment."
              interpretation={
                <>
                  Operating subsidies and capital investment are separate accounts with separate rules. The FET is already a large recurring transfer,
                  and climate adaptation adds capital needs that bring in little fare revenue. The brief proposes a <em>new</em> channel, not a
                  reallocation of the FET.
                </>
              }
              note={
                <>
                  <p>
                    FET amount: <Cite id="sdm2026a" loc="p. 19, Project 7975" paren={false} />, “durante este periodo se giró un total de
                    $3.133.588.134.019”. Units: Colombian pesos, nominal. Period: the 2025 reporting year (vigencia).
                  </p>
                  <p>
                    Fare revenue, total operating cost and capital budgets are <strong>not quantified</strong> here: verified figures for the same year
                    were not compiled for this site. Nothing in the diagram is drawn to scale.
                  </p>
                </>
              }
            >
              <div className="space-y-10">
                <div>
                  <p className="mb-4 text-[0.9375rem] font-semibold text-field">Operating account</p>
                  <div className="flex flex-col md:flex-row">
                    <Term title="Fare revenue" sub="Paid by passengers" tone="accent">
                      <span className="text-muted italic">Not shown: no verified figure</span>
                    </Term>
                    <Op plus />
                    <Term title="FET transfers" sub="District public support" tone="field">
                      <span className="tabular block font-serif text-[1.75rem] leading-none font-medium text-field">COP 3.13 trillion</span>
                      <span className="mt-1 block text-muted">transferred in the 2025 reporting period</span>
                    </Term>
                    <Op />
                    <Term title="SITP operating costs" sub="Covered by fares and the FET" tone="evidence" />
                  </div>
                </div>

                <p className="border-y border-hazard/40 py-2 text-center text-[0.9375rem] text-hazard">Separate budget rules: these accounts are not freely interchangeable</p>

                <div>
                  <p className="mb-4 text-[0.9375rem] font-semibold text-field">Capital account</p>
                  <div className="flex flex-col md:flex-row">
                    <Term title="Public capital budgets" sub="BRT, SITP and Metro investment" tone="field">
                      <span className="text-muted italic">Not quantified here</span>
                    </Term>
                    <Op />
                    <Term title="Infrastructure" sub="Corridors, stations, access" tone="evidence" />
                    <Op plus />
                    <Term title="Climate adaptation" sub="Drainage, flood-resistant stations, shade" tone="hazard">
                      <span className="text-muted">Little revenue in return</span>
                    </Term>
                  </div>
                </div>

                <div className="no-print">
                  <button
                    type="button"
                    aria-pressed={showProposed}
                    onClick={() => setShowProposed((v) => !v)}
                    className={`inline-flex min-h-11 items-center rounded-[2px] border px-4 text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-200 ${
                      showProposed ? 'border-seal bg-seal text-field-2' : 'border-seal-ink text-seal-ink hover:bg-seal-soft'
                    }`}
                  >
                    {showProposed ? 'Hide the proposed channel' : 'Add the proposed channel'}
                  </button>
                </div>
                {showProposed && (
                  <div>
                    <p className="mb-4 flex items-center gap-3 text-[0.9375rem] font-semibold text-seal-ink">
                      Proposed account <StatusTag s="proposed" />
                    </p>
                    <div className="flex flex-col md:flex-row">
                      <Term title="Employer contributions" sub="From existing TDM and shuttle budgets" tone="seal" dashed />
                      <Op plus />
                      <Term title="Verified savings" sub="Only if integration produces them" tone="seal" dashed />
                      <Op />
                      <Term title="Climate-resilient reinvestment" sub="Chapter 5, stage 4" tone="seal" dashed />
                    </div>
                  </div>
                )}
              </div>
            </Figure>
          </div>
        </div>

        {/* Targets: figures parted by hairlines */}
        <div className="mt-[var(--section-gap-s)] grid border-t border-rule md:grid-cols-3">
          <div className="py-8 md:pr-8">
            <p className="tabular font-serif text-[clamp(2.75rem,3vw+1rem,4rem)] leading-none font-medium text-field">77%</p>
            <p className="mt-3 max-w-[34ch] text-[0.9375rem] leading-snug">
              of trips by walking, cycling or public transport by 2035. Today’s share is described as “close to 70%”.
            </p>
            <StatusTag s="target" className="mt-4" />
          </div>
          <div className="border-rule py-8 md:border-l md:px-8">
            <p className="tabular font-serif text-[clamp(2.75rem,3vw+1rem,4rem)] leading-none font-medium text-field">80%</p>
            <p className="mt-3 max-w-[34ch] text-[0.9375rem] leading-snug">
              SITP financial-sustainability goal in the Sustainable and Safe Mobility Plan, alongside a smaller FET.
            </p>
            <StatusTag s="target" className="mt-4" />
          </div>
          <div className="border-rule py-8 md:border-l md:pl-8">
            <DataLimitation>
              Both are policy <strong>targets</strong> from the Plan de movilidad sostenible y segura <Cite id="sdmPlan" />, not outcomes. A separate
              SDM release cites a 74% target for 2027 <Cite id="sdm2026b" />.
            </DataLimitation>
          </div>
        </div>
      </div>
    </Section>
  )
}
