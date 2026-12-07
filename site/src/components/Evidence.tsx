import { matrixAssets, matrixHazards, tdmIndicators } from '../data/content'
import { sourceById } from '../data/sources'
import { ChapterHeader, Cite, Figure, Section, StatusTag } from './ui'
import { FlowDiagram, type FlowEdge, type FlowLayout, type FlowNode } from './viz/FlowDiagram'

/* ---------- Research findings: what the studies attribute to which reform ---------- */
const researchNodes: FlowNode[] = [
  { id: 'sitp', title: 'Bus reform: traditional buses to SITP', sub: 'New fleet and integrated network, measured together', kind: 'existing' },
  { id: 'tm', title: 'TransMilenio expansion', sub: 'New trunk corridors, faster BRT', kind: 'existing' },
  { id: 'air', title: 'Air quality and health', sub: '−21 μg/m³ pollution; +1.4 years life expectancy', kind: 'outcome' },
  { id: 'jobs', title: 'Access to jobs by transit', sub: 'Mostly from TransMilenio; small from SITP', kind: 'outcome' },
  { id: 'afford', title: 'Access within a fare budget', sub: 'Up on the periphery and in the south; down overall', kind: 'outcome' },
  { id: 'iep', title: 'Proposed employer-transit partnership', sub: 'No estimated effects; a pilot would measure them', kind: 'proposed' },
]
const researchEdges: FlowEdge[] = [
  { id: 'sitp-air', from: 'sitp', to: 'air', status: 'existing', weight: 2.25, label: 'Estimated joint effect' },
  { id: 'sitp-jobs', from: 'sitp', to: 'jobs', status: 'existing', weight: 1.25, label: 'Limited' },
  { id: 'sitp-afford', from: 'sitp', to: 'afford', status: 'existing', weight: 2.25, label: 'Mixed' },
  { id: 'tm-jobs', from: 'tm', to: 'jobs', status: 'existing', weight: 4, label: 'Most of the gain' },
]
const researchWide: FlowLayout = {
  width: 960,
  height: 400,
  dir: 'h',
  pos: {
    sitp: { x: 0, y: 40, w: 270, h: 74 },
    tm: { x: 0, y: 196, w: 270, h: 64 },
    air: { x: 640, y: 10, w: 320, h: 66 },
    afford: { x: 640, y: 104, w: 320, h: 66 },
    jobs: { x: 640, y: 198, w: 320, h: 66 },
    iep: { x: 0, y: 330, w: 400, h: 64 },
  },
  routes: {
    'sitp-air': { fromOff: -20, label: [455, 44] },
    'sitp-afford': { fromOff: 0, label: [455, 106] },
    'sitp-jobs': { fromOff: 20, toOff: -14, label: [470, 178] },
    'tm-jobs': { toOff: 12, label: [455, 252] },
  },
  dividers: [{ x1: 0, y1: 304, x2: 960, y2: 304 }],
  notes: [{ x: 420, y: 368, text: 'Not connected: no study has estimated its effects yet.' }],
}
const researchNarrow: FlowLayout = {
  width: 360,
  height: 440,
  dir: 'h',
  pos: {
    sitp: { x: 0, y: 16, w: 140, h: 150 },
    tm: { x: 0, y: 214, w: 140, h: 96 },
    air: { x: 182, y: 0, w: 178, h: 96 },
    afford: { x: 182, y: 108, w: 178, h: 96 },
    jobs: { x: 182, y: 216, w: 178, h: 96 },
    iep: { x: 0, y: 366, w: 360, h: 66 },
  },
  routes: {
    'sitp-air': { fromOff: -40, hideLabel: true },
    'sitp-afford': { fromOff: 0, hideLabel: true },
    'sitp-jobs': { fromOff: 40, toOff: -20, hideLabel: true },
    'tm-jobs': { toOff: 20, hideLabel: true },
  },
  dividers: [{ x1: 0, y1: 334, x2: 360, y2: 334 }],
  notes: [{ x: 0, y: 356, text: 'Proposed policy: not connected, no estimates yet', weight: 600 }],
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
        {/* Indicator panel: four separate measures, deliberately not on one scale */}
        <section aria-labelledby="tdm-panel-title" className="border-t-2 border-ink pt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 id="tdm-panel-title" className="text-title">
              The employer mobility program today
            </h3>
            <StatusTag s="outcome" />
          </div>
          <dl className="mt-6 grid grid-cols-2 lg:grid-cols-4">
            {tdmIndicators.map((d, i) => (
              <div
                key={d.unit}
                className={`flex flex-col border-rule py-4 ${i % 2 === 1 ? 'border-l pl-4 lg:pl-6' : 'pr-4 lg:pr-6'} ${i >= 2 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l lg:pl-6' : ''}`}
              >
                <dt className="order-2 mt-2 leading-snug font-semibold">{d.unit}</dt>
                <dd className="order-1 m-0 font-serif text-[clamp(2.25rem,2.5vw+1rem,3.25rem)] leading-none font-medium text-field">{d.value}</dd>
                <dd className="order-3 m-0 mt-1 text-[0.875rem] leading-snug text-muted">
                  {d.period}, {sourceById[d.source].cite}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 max-w-[68ch] text-[1.0625rem] leading-snug font-medium">
            Participation is growing, but every measure counts plans, events or members. None counts shared routes, riders or money.
          </p>
          <details className="group mt-4 border-t border-rule pt-3 text-[0.9375rem] text-muted">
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
          takeaway="The bus reform came with air-quality and health gains, while access to jobs improved mostly through TransMilenio expansion. The partnership’s effects are not yet known."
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
              <p>Line weight is used only for access to jobs, where Rodríguez et al. compare the two reforms: most of the gain against a limited gain. It is qualitative; other lines are drawn at a standard weight.</p>
            </>
          }
        >
          <ul className="mb-5 flex flex-wrap gap-x-6 gap-y-2 text-[0.875rem] text-ink-2">
            <li className="flex items-center gap-2">
              <svg aria-hidden width="34" height="10">
                <line x1="0" y1="5" x2="34" y2="5" stroke="var(--color-field)" strokeWidth="4" />
              </svg>
              Most of the gain
            </li>
            <li className="flex items-center gap-2">
              <svg aria-hidden width="34" height="10">
                <line x1="0" y1="5" x2="34" y2="5" stroke="var(--color-field)" strokeWidth="1.25" />
              </svg>
              Limited gain
            </li>
            <li className="flex items-center gap-2">
              <svg aria-hidden width="20" height="14">
                <rect x="1" y="1" width="18" height="12" rx="2" fill="var(--color-seal-soft)" stroke="var(--color-seal-ink)" strokeDasharray="4 3" />
              </svg>
              Proposed policy, no estimate
            </li>
          </ul>
          <FlowDiagram label="Research findings by reform" nodes={researchNodes} edges={researchEdges} wide={researchWide} narrow={researchNarrow} />
        </Figure>

        {/* Figure 3: hazard and infrastructure matrix */}
        <Figure
          id="fig-hazards"
          label="Figure 3"
          title="Climate hazards and the transit assets they put at risk"
          desc="Conceptual matrix of four hazards against four transit assets. Flooding: stations (flood-resistant stations) and drainage (drainage systems). Torrential floods: drainage (drainage systems). Landslides: pedestrian access (safer pedestrian access). Urban heat islands: waiting areas (heat-protected waiting areas)."
          takeaway="Each hazard points to a specific asset and investment, which is where the proposed reinvestment would go first."
          note={
            <>
              <p>
                Conceptual, not a risk score. Hazards: <Cite id="sda2023" paren={false} />, as cited in the brief (the page could not be reached during the
                build). Investments: the brief. The brief lists hazards and investments separately; pairing them here is this site’s reading.
              </p>
              <p>No geo-referenced hazard layer was verified, so the map in chapter 3 has no risk overlay.</p>
            </>
          }
        >
          <p className="mb-4 text-[0.875rem] text-muted">Conceptual matrix: a filled cell names the adaptation investment from the brief.</p>

          {/* Wide: a real grid */}
          <div className="hidden md:block" role="table" aria-label="Hazards against transit assets">
            <div role="row" className="grid grid-cols-[minmax(0,1.1fr)_repeat(4,minmax(0,1fr))] gap-1 text-[0.875rem] text-muted">
              <span role="columnheader" className="border-b border-ink pb-2 font-medium">
                Hazard
              </span>
              {matrixAssets.map((a) => (
                <span key={a} role="columnheader" className="border-b border-ink pb-2 font-medium">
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
                      className={`flex min-h-16 items-center px-3 py-2 text-[0.9375rem] leading-snug ${v ? 'bg-hazard-soft font-semibold text-ink' : 'border border-dashed border-rule'}`}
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
              <li key={h.hazard} className="border-t border-rule py-3">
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
