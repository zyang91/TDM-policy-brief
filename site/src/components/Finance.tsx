import { FigureArt } from './FigureArt'
import { ChapterHeader, Cite, DataLimitation, Figure, Section, StatusTag } from './ui'

export function Finance() {
  return (
    <Section id="finance">
      <div className="finance-layout">
        <ChapterHeader
          id="finance"
          split
          title="Paying for Bogotá’s transit"
          lede="Transit connects residents to jobs with less carbon than cars. Its operating costs keep rising, budgets are tight, and climate hazards add new needs."
        />

        <aside className="finance-fet">
          <p className="finance-number">COP 3.13T</p>
          <p className="finance-unit">2025 operating support</p>
          <div>
            <h3 className="text-title mb-4">The Fare Stabilization Fund</h3>
            <p>
              The system relies on fares and public support. The <em>Fondo de Estabilización Tarifaria</em> (FET) covers the difference between
              operating costs and fare revenue. In the 2025 reporting period the Secretaría Distrital de Movilidad transferred{' '}
              <strong className="tabular font-semibold">COP 3,133,588,134,019</strong>, about COP 3.13 trillion, through the FET{' '}
              <Cite id="sdm2026a" loc="p. 19" />.
            </p>
          </div>
        </aside>
        <div className="finance-graphic">
          <Figure
            id="fig-financing"
            label="Figure 1"
            title="Who pays for what, today and under the proposal"
            desc="Flow diagram. Today: fare revenue and the Fare Stabilization Fund (FET), which transferred COP 3.13 trillion in 2025, pay for SITP transit operations. The FET covers the operating gap only and does not flow to capital. Proposed: employer contributions fund shared feeder services and climate-resilient infrastructure; verified savings from shared services, if any, and eligible public capital also go to that infrastructure."
            takeaway="The FET stays in the operating account. Proposed infrastructure funding has its own sources."
            note={
              <>
                <p>
                  FET amount: <Cite id="sdm2026a" loc="p. 19, Project 7975" paren={false} />, “durante este periodo se giró un total de
                  $3.133.588.134.019”, Colombian pesos, 2025 reporting year. It is the only amount shown because it is the only one verified for this
                  site; fare revenue and capital budgets are not quantified.
                </p>
                <p>
                  Solid arrows are flows that exist today; dashed arrows are the brief’s proposal (chapter 5). Arrows show the direction of money, not
                  its size. Whether shared services produce savings has not been established.
                </p>
              </>
            }
          >
            <FigureArt name="financing" />
            <dl className="flow-reading mt-5 grid gap-4 text-sm leading-relaxed md:hidden">
              <div>
                <dt className="font-semibold text-field">Current operations</dt>
                <dd>Fares and the Fare Stabilization Fund (FET) pay for SITP operations.</dd>
              </div>
              <div>
                <dt className="font-semibold text-seal-ink">Proposed partnership</dt>
                <dd>Employers could fund shared feeder services and resilient infrastructure. Eligible public capital and verified savings, if any, could also fund the infrastructure.</dd>
              </div>
            </dl>
          </Figure>
        </div>

        <div className="finance-context prose-brief">
          <div>
            <h3 className="text-title mb-4">Public transit and urban development</h3>
            <p>
              Public transportation gives residents, especially low-income residents, access to jobs, education and essential services while
              reducing dependence on cars. For developing cities, it helps absorb rapid growth and narrows unequal access to opportunity.
            </p>
            <p>
              Bogotá has invested heavily in TransMilenio, the Integrated Public Transportation System (SITP) and the Metro now under construction.
              Keeping that network running means balancing affordable fares and service quality against growing operating costs and new projects.
            </p>
          </div>
          <div>
            <h3 className="text-title mb-4">Climate-related risks</h3>
            <p>
              The city’s Climate Risk Assessment names flooding, landslides, torrential floods and urban heat islands among its major hazards{' '}
              <Cite id="sda2023" />. Transit may need drainage, flood-resistant stations, safer pedestrian access and shaded stops: investments that
              return little revenue, so new revenue sources could help pay for them.
            </p>
          </div>
        </div>

        {/* Targets: figures parted by hairlines */}
        <div className="mt-[var(--section-gap-s)] grid md:grid-cols-3">
          <div className="py-8 md:pr-8">
            <p className="tabular font-serif text-[clamp(2.75rem,3vw+1rem,4rem)] leading-none font-medium text-field">77%</p>
            <p className="mt-3 max-w-[34ch] text-[0.9375rem] leading-snug">
              of trips by walking, cycling or public transport by 2035. Today’s share is described as “close to 70%”.
            </p>
            <StatusTag s="target" className="mt-4" />
          </div>
          <div className="py-8 md:px-8">
            <p className="tabular font-serif text-[clamp(2.75rem,3vw+1rem,4rem)] leading-none font-medium text-field">80%</p>
            <p className="mt-3 max-w-[34ch] text-[0.9375rem] leading-snug">
              SITP financial-sustainability goal in the Sustainable and Safe Mobility Plan, alongside a smaller FET.
            </p>
            <StatusTag s="target" className="mt-4" />
          </div>
          <div className="py-8 md:pl-8">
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
