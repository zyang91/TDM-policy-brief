import { matrixAssets, matrixHazards, tdmIndicators } from '../data/content'
import { ChapterHeader, Cite, Figure, Section, StatusTag } from './ui'
import { FigureArt } from './FigureArt'

export function Evidence() {
  return (
    <Section id="evidence" className="evidence-chapter">
      <ChapterHeader
        id="evidence"
        split
        title="Research and existing policy outcomes"
        lede="Research shows both the benefits and the limits of transit integration in Bogotá. Government reports document a growing employer program, focused on commuting behaviour rather than shared services or finance."
      />

      <div className="evidence-layout">
        {/* Indicator panel: four separate measures, deliberately not on one scale */}
        <section aria-labelledby="tdm-panel-title" className="pims-ledger">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 id="tdm-panel-title" className="text-title">
              The employer mobility program today
            </h3>
            <StatusTag s="outcome" />
          </div>
          <dl className="pims-measures">
            {tdmIndicators.map((d) => (
              <div key={d.unit}>
                <dt className="order-2 mt-2 leading-snug font-semibold">{d.unit}</dt>
                <dd className="order-1 m-0 font-serif text-[clamp(2.25rem,2.5vw+1rem,3.25rem)] leading-none font-medium text-field">{d.value}</dd>
                <dd className="order-3 m-0 mt-1 text-[0.875rem] leading-snug text-muted">
                  {d.period}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 max-w-[68ch] text-[1.0625rem] leading-snug font-medium">
            The reports count plans, events, attendees and network members. Shared routes and ridership would need separate tracking.
          </p>
          <details className="group mt-4 pt-3 text-[0.9375rem] text-muted">
            <summary className="cursor-pointer font-medium text-ink hover:text-accent">Source and definitions</summary>
            <div className="mt-3 max-w-[70ch] space-y-2 leading-relaxed">
              <p>
                2025 figures: <Cite id="sdm2026a" loc="p. 104" paren={false} />, “se aprobaron 45 Planes Integrales de Movilidad Sostenible, se llevaron a
                cabo 26 eventos/actividades, donde asistieron más de 1.300 personas”. Network size: <Cite id="sdm2026b" paren={false} /> (“cerca de 600
                organizaciones”).
              </p>
              <p>
                The four numbers measure different things (plans, events, attendees, member organisations) over different periods, so they are not
                compared on a common scale. Attendance is not the number of employees covered by PIMS.
              </p>
            </div>
          </details>
        </section>

        {/* Figure 2: research findings */}
        <Figure
          id="fig-research"
          label="Figure 2"
          title="What the research attributes to each reform"
          desc="Diagram. The bus reform from traditional buses to the SITP, with fleet change and network integration measured together, is linked to a large joint improvement in air quality and health (minus 21 micrograms per cubic metre of pollution, plus 1.4 years of life expectancy), a limited gain in access to jobs, and a mixed change in access within a fare budget (up on the periphery and in the south, down overall). TransMilenio expansion is linked to most of the gain in access to jobs. The proposed employer-transit partnership is not connected to any outcome because its effects have not been estimated."
          takeaway="The air-quality and health estimates cover the fleet and network changes together. TransMilenio expansion accounted for most of the improvement in job access."
          note={
            <>
              <p>
                Air quality and health: <Cite id="bonilla2025" paren={false} />, as reported in the brief. The estimate covers the whole transition, so
                the new fleet and network integration are not separated; the pollutant and study period are flagged for the author to confirm.
              </p>
              <p>
                Access findings: <Cite id="rodriguez2017" paren={false} /> (abstract verified). “Access within a fare budget” is the study’s affordable
                accessibility measure.
              </p>
              <p>The illustration shows qualitative relationships. Its artwork does not encode magnitudes.</p>
            </>
          }
        >
          <FigureArt name="research" />
          <dl className="mt-5 grid gap-4 text-sm leading-relaxed sm:grid-cols-2 sm:gap-x-8">
            <div>
              <dt className="font-semibold text-field">Fleet and network reform</dt>
              <dd>Joint estimate of −21 μg/m³ pollution and +1.4 years life expectancy, as reported in the brief. Pollutant and study period await confirmation.</dd>
            </div>
            <div>
              <dt className="font-semibold text-field">Access to jobs and fare affordability</dt>
              <dd>Most of the job-access gain came from TransMilenio expansion. The integrated fare improved affordable access in the south and on the periphery, while overall affordable access fell.</dd>
            </div>
          </dl>
          <p className="mt-4 text-sm text-muted">The proposed employer–transit partnership has no estimated effects yet.</p>
        </Figure>

        {/* Figure 3: hazard and infrastructure matrix */}
        <Figure
          id="fig-hazards"
          label="Figure 3"
          title="Climate hazards and the transit assets they put at risk"
          desc="Conceptual matrix of four hazards against four transit assets. Flooding: stations (flood-resistant stations) and drainage (drainage systems). Torrential floods: drainage (drainage systems). Landslides: pedestrian access (safer pedestrian access). Urban heat islands: waiting areas (heat-protected waiting areas)."
          takeaway="The matrix links hazards to candidate adaptations. Site-specific exposure would determine investment priorities."
          note={
            <>
              <p>
                Conceptual, not a risk score. Hazards: <Cite id="sda2023" paren={false} />, as cited in the brief (the page could not be reached during the
                build). Investments: the brief. The brief lists hazards and investments separately; pairing them here is this site’s reading.
              </p>
              <p>The transit map uses network data. Local hazard exposure would require a verified geographic risk layer.</p>
            </>
          }
        >
          <FigureArt name="climate" />
          <p className="mt-5 mb-4 text-[0.875rem] text-muted">A filled cell identifies an adaptation for that hazard and transit asset.</p>

          {/* Wide: a real grid */}
          <div className="hidden md:block" role="table" aria-label="Hazards against transit assets">
            <div role="row" className="grid grid-cols-[minmax(0,1.1fr)_repeat(4,minmax(0,1fr))] gap-1 text-[0.875rem] text-muted">
              <span role="columnheader" className="pb-2 font-medium">
                Hazard
              </span>
              {matrixAssets.map((a) => (
                <span key={a} role="columnheader" className="pb-2 font-medium">
                  {a}
                </span>
              ))}
            </div>
            {matrixHazards.map((h) => (
              <div key={h.hazard} role="row" className="mt-1 grid grid-cols-[minmax(0,1.1fr)_repeat(4,minmax(0,1fr))] gap-1">
                <span role="rowheader" className="flex items-center font-serif text-[1.25rem] font-medium text-hazard">
                  {h.hazard}
                </span>
                {matrixAssets.map((a) => {
                  const v = h.links[a]
                  return (
                    <span
                      key={a}
                      role="cell"
                      className={`flex min-h-16 items-center px-3 py-2 text-[0.9375rem] leading-snug ${v ? 'bg-hazard-soft font-semibold text-ink' : 'bg-paper/50'}`}
                    >
                      {v ?? <span className="sr-only">No link</span>}
                    </span>
                  )
                })}
              </div>
            ))}
          </div>

          {/* Narrow: one block per hazard, links only */}
          <ul className="md:hidden">
            {matrixHazards.map((h) => (
              <li key={h.hazard} className="py-3">
                <p className="font-serif text-[1.125rem] font-medium text-hazard">{h.hazard}</p>
                <ul className="mt-1 space-y-1">
                  {Object.entries(h.links).map(([asset, inv]) => (
                    <li key={asset} className="flex flex-wrap items-baseline gap-x-2 text-[0.9375rem]">
                      <span className="text-muted">{asset}:</span>
                      <span className="bg-hazard-soft px-1.5 font-semibold">{inv}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Figure>

        <div className="grid gap-6 pt-10 lg:grid-cols-12 lg:gap-8">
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
