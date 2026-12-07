import { hazards, tdmIndicators } from '../data/content'
import { sourceById } from '../data/sources'
import { ChapterHeader, Cite, DataLimitation, Figure, Section, StatusTag } from './ui'

type Cell = { level: 'strong' | 'mixed' | 'limited' | 'none'; text: string }
const matrix: { component: string; note: string; cells: Cell[] }[] = [
  {
    component: 'Fleet replacement',
    note: 'Newer vehicle technology replacing older buses',
    cells: [
      { level: 'mixed', text: 'Contributes, but not separated from the reform in the estimate' },
      { level: 'none', text: 'Not assessed' },
      { level: 'none', text: 'Not assessed' },
    ],
  },
  {
    component: 'SITP network integration',
    note: 'Formalised, restructured zonal routes; integrated fare',
    cells: [
      { level: 'mixed', text: 'Contributes, in a joint estimate with the fleet change' },
      { level: 'limited', text: 'Limited gains in employment accessibility' },
      { level: 'mixed', text: 'Integrated fare raised affordable access on the periphery and in the south against traditional buses; overall affordable access fell' },
    ],
  },
  {
    component: 'TransMilenio expansion',
    note: 'New trunk corridors and higher BRT speeds',
    cells: [
      { level: 'none', text: 'Not assessed in these studies' },
      { level: 'strong', text: 'Most of the accessibility improvement' },
      { level: 'none', text: 'Not separately assessed' },
    ],
  },
]
const levelStyle: Record<Cell['level'], string> = {
  strong: 'bg-evidence text-field-ink font-medium',
  mixed: 'bg-evidence-soft text-ink',
  limited: 'bg-seal-soft text-ink',
  none: 'text-muted italic',
}

export function Evidence() {
  return (
    <Section id="evidence" opening="double">
      <ChapterHeader
        id="evidence"
        title="Research and existing policy outcomes"
        lede="Research shows both the benefits and the limits of transit integration in Bogotá. Government reports document a growing employer program, focused on commuting behaviour rather than shared services or finance."
      />

      <div className="space-y-[var(--section-gap-s)]">
        {/* Chart A */}
        <Figure
          label="Chart A"
          title="Employer TDM programs today: Red Muévete Mejor and PIMS"
          meta="Four separate indicators with different units and periods. They are not comparable on one scale."
          desc="Four indicators: 45 PIMS approved in 2025; 26 sustainable mobility events or activities in 2025; more than 1,300 attendees at those events in 2025; about 600 member organisations in the Red Muévete Mejor network as of 27 November 2026."
          interpretation={
            <>
              Employer engagement is real and growing, but these indicators measure <em>participation</em>: plans approved, events held, members
              enrolled. None measures shared routes, ridership or money, which is why the brief argues current PIMS policy stops short of integration.
            </>
          }
          note={
            <>
              <p>
                2025 figures: <Cite id="sdm2026a" loc="p. 104" paren={false} />, “se aprobaron 45 Planes Integrales de Movilidad Sostenible, se llevaron
                a cabo 26 eventos/actividades, donde asistieron más de 1.300 personas”. Network size: <Cite id="sdm2026b" paren={false} /> (“cerca de 600
                organizaciones”).
              </p>
              <p>Attendance counts people at events, not employees covered by PIMS. Network membership is not the number of approved plans.</p>
            </>
          }
        >
          <dl className="grid sm:grid-cols-2 lg:grid-cols-4">
            {tdmIndicators.map((d, i) => (
              <div
                key={d.unit}
                className={`flex flex-col border-t border-rule py-6 sm:pr-6 lg:border-t-0 lg:py-0 ${i > 0 ? 'lg:border-l lg:pl-6' : ''} ${i % 2 === 1 ? 'sm:border-l sm:pl-6 lg:pl-6' : ''}`}
              >
                <dt className="order-2 mt-3 font-semibold">{d.unit}</dt>
                <dd className="order-1 m-0 tabular font-serif text-[clamp(3rem,3vw+1.5rem,4.5rem)] leading-none font-medium text-field">{d.value}</dd>
                <dd className="order-3 m-0 mt-2 text-[0.9375rem] leading-snug text-muted">{d.definition}</dd>
                <dd className="order-4 m-0 mt-4 text-[0.8125rem] text-muted">
                  {d.period}. {sourceById[d.source].cite}, {d.locator}.
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 flex items-center gap-2 text-[0.9375rem] text-muted">
            All four: <StatusTag s="outcome" />
          </p>
        </Figure>

        {/* Chart B */}
        <Figure
          label="Chart B"
          title="Transit reform and environmental outcomes"
          meta="Estimated effects of the move from traditional buses to the SITP in Bogotá, from peer-reviewed studies."
          desc="Two headline estimates from Bonilla 2025: air pollution concentrations fell by 21 micrograms per cubic metre, and life expectancy rose by 1.4 years. A table attributes outcomes to fleet replacement, SITP network integration and TransMilenio expansion based on Bonilla 2025 and Rodríguez et al. 2017."
          interpretation={
            <>
              The SITP transition coincided with large air-quality and health gains, but these reflect new vehicle technology <em>as well as</em> reform.
              Accessibility gains came mostly from TransMilenio expansion, not bus integration. Integration can improve environmental performance; network
              expansion is needed to improve access.
            </>
          }
          note={
            <>
              <p>
                Headline estimates: <Cite id="bonilla2025" paren={false} />, as reported in the policy brief. The abstract could not be retrieved
                automatically during the build; the pollutant and study period are <strong>flagged for the author to confirm</strong>.
              </p>
              <p>
                Accessibility findings: <Cite id="rodriguez2017" paren={false} /> (abstract verified).
              </p>
            </>
          }
        >
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <div className="border-b border-rule pb-6">
                <p className="tabular font-serif text-[clamp(3rem,3vw+1.5rem,4.5rem)] leading-none font-medium text-field">
                  −21 <span className="text-[0.45em]">μg/m³</span>
                </p>
                <p className="mt-3 max-w-[32ch] text-[0.9375rem] leading-snug">Fall in air-pollution concentrations linked to the traditional-bus to SITP transition</p>
              </div>
              <div className="pt-6">
                <p className="tabular font-serif text-[clamp(3rem,3vw+1.5rem,4.5rem)] leading-none font-medium text-field">
                  +1.4 <span className="text-[0.45em]">years</span>
                </p>
                <p className="mt-3 max-w-[32ch] text-[0.9375rem] leading-snug">Estimated gain in life expectancy</p>
              </div>
              <div className="mt-6 text-[0.8125rem] leading-snug text-muted">
                <StatusTag s="research" />
                <p className="mt-2">
                  Source: <Cite id="bonilla2025" paren={false} />. Both figures combine the fleet change and the reform.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto lg:col-span-8">
              <table className="w-full min-w-[600px] border-collapse text-left text-[0.9375rem]">
                <caption className="mb-4 text-left font-semibold text-ink">What the evidence attributes to each part of the reform</caption>
                <thead>
                  <tr className="text-[0.875rem] text-muted">
                    <th scope="col" className="w-[28%] border-b border-ink pb-2 font-medium">Reform component</th>
                    <th scope="col" className="border-b border-ink pb-2 font-medium">Air quality and health</th>
                    <th scope="col" className="border-b border-ink pb-2 font-medium">Employment accessibility</th>
                    <th scope="col" className="border-b border-ink pb-2 font-medium">Affordable accessibility</th>
                  </tr>
                </thead>
                <tbody>
                  {matrix.map((r) => (
                    <tr key={r.component} className="align-top">
                      <th scope="row" className="border-b border-rule py-3 pr-4 font-normal">
                        <span className="font-semibold text-ink">{r.component}</span>
                        <span className="mt-0.5 block text-[0.8125rem] text-muted">{r.note}</span>
                      </th>
                      {r.cells.map((c, i) => (
                        <td key={i} className="border-b border-rule px-1 py-2">
                          <div className={`p-2.5 leading-snug ${levelStyle[c.level]}`}>{c.text}</div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-[0.8125rem] text-muted">
                Air quality: <Cite id="bonilla2025" paren={false} />. Accessibility: <Cite id="rodriguez2017" paren={false} />.
              </p>
            </div>
          </div>
        </Figure>

        {/* Chart C */}
        <Figure
          label="Chart C"
          title="Mobility and climate risks"
          meta="Major climate hazards identified for Bogotá in the 2023 Climate Risk Assessment. Qualitative."
          desc="Four hazards identified by the Secretaría Distrital de Ambiente: flooding, torrential floods, landslides and urban heat islands, each with its relevance to transit access and the infrastructure response named in the brief."
          interpretation={
            <>
              Each hazard maps to a specific transit asset: drainage, stations, pedestrian access, waiting areas. These are the investments the proposed
              reinvestment mechanism (stage 4) would prioritise, by climate exposure, demand, condition and equitable access.
            </>
          }
          note={
            <p>
              Hazard list: <Cite id="sda2023" paren={false} />, as reported in the brief (the page could not be reached during the build and is flagged for
              review). Infrastructure responses: the policy brief. The relevance to transit access is this site’s interpretation.
            </p>
          }
        >
          <table className="w-full border-collapse text-left">
            <thead className="sr-only md:not-sr-only">
              <tr className="text-[0.875rem] text-muted">
                <th scope="col" className="w-[24%] border-b border-ink pb-2 font-medium">Hazard</th>
                <th scope="col" className="border-b border-ink pb-2 font-medium">Relevance to transit access</th>
                <th scope="col" className="w-[34%] border-b border-ink pb-2 font-medium">Response named in the brief</th>
              </tr>
            </thead>
            <tbody>
              {hazards.map((h) => (
                <tr key={h.name} className="block border-b border-rule py-4 md:table-row md:py-0">
                  <th scope="row" className="block pr-6 font-serif text-[1.375rem] font-medium text-hazard md:table-cell md:py-5 md:align-top">
                    {h.name}
                  </th>
                  <td className="block pt-1 pr-6 leading-snug md:table-cell md:py-5 md:align-top">{h.transit}</td>
                  <td className="block pt-1 leading-snug font-semibold text-field md:table-cell md:py-5 md:align-top">{h.response}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-8">
            <DataLimitation>
              No geo-referenced hazard layer (flood, landslide or heat zones) was verified for this site, so no risk overlay is added to the map. A future
              version could add official layers from IDECA or IDIGER once their licences and dates are checked.
            </DataLimitation>
          </div>
        </Figure>

        <div className="grid gap-6 border-t border-rule pt-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <StatusTag s="existing" />
          </div>
          <p className="max-w-[68ch] font-serif text-[1.25rem] leading-relaxed lg:col-span-9">
            Current PIMS policy primarily targets commuting behaviour. The 2023 PIMS guidelines already recommend institutional shuttles that connect
            employees with transit stations and raise vehicle occupancy <Cite id="sdm2023a" />. Bogotá could build on this with joint route planning,
            shared service procurement and public-private cost-sharing, after first evaluating overlapping routes, operating costs, demand and
            accessibility.
          </p>
        </div>
      </div>
    </Section>
  )
}
