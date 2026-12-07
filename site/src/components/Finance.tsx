import { FlowDiagram, FlowLegend, type FlowEdge, type FlowLayout, type FlowNode } from './viz/FlowDiagram'
import { ChapterHeader, Cite, DataLimitation, Figure, Section, StatusTag } from './ui'

const flowNodes: FlowNode[] = [
  { id: 'fare', title: 'Fare revenue', sub: 'Paid by passengers', kind: 'existing' },
  { id: 'fet', title: 'FET operating support', sub: 'COP 3.13 trillion transferred, 2025', kind: 'existing' },
  { id: 'ops', title: 'SITP transit operations', sub: 'TransMilenio and zonal buses', kind: 'existing' },
  { id: 'employer', title: 'Employer contributions', sub: 'From TDM and shuttle budgets', kind: 'proposed' },
  { id: 'capital', title: 'Eligible public capital', sub: 'Where integration brings public benefit', kind: 'proposed' },
  { id: 'shared', title: 'Shared feeder services', sub: 'Jointly procured, linked to stations', kind: 'proposed' },
  { id: 'infra', title: 'Climate-resilient infrastructure', sub: 'Drainage, flood-resistant stations, shade', kind: 'proposed' },
]
const flowEdges: FlowEdge[] = [
  { id: 'fare-ops', from: 'fare', to: 'ops', status: 'existing' },
  { id: 'fet-ops', from: 'fet', to: 'ops', status: 'existing' },
  { id: 'emp-shared', from: 'employer', to: 'shared', status: 'proposed', label: 'Shuttle budgets' },
  { id: 'shared-infra', from: 'shared', to: 'infra', status: 'proposed', label: 'Verified savings, if any' },
  { id: 'emp-infra', from: 'employer', to: 'infra', status: 'proposed', label: 'Contributions' },
  { id: 'cap-infra', from: 'capital', to: 'infra', status: 'proposed', label: 'Eligible capital' },
]
const wideLayout: FlowLayout = {
  width: 960,
  height: 420,
  dir: 'h',
  pos: {
    fare: { x: 0, y: 28, w: 220, h: 62 },
    fet: { x: 0, y: 108, w: 220, h: 62 },
    ops: { x: 370, y: 68, w: 220, h: 62 },
    employer: { x: 0, y: 248, w: 220, h: 62 },
    capital: { x: 0, y: 346, w: 220, h: 62 },
    shared: { x: 370, y: 232, w: 220, h: 62 },
    infra: { x: 740, y: 300, w: 220, h: 72 },
  },
  routes: {
    'emp-shared': { label: [295, 258] },
    'shared-infra': { toOff: -18, label: [602, 250], anchor: 'start' },
    'emp-infra': { c1: [470, 330], c2: [600, 336], label: [480, 340] },
    'cap-infra': { toOff: 22, label: [480, 392] },
  },
  dividers: [{ x1: 0, y1: 206, x2: 960, y2: 206 }],
  notes: [
    { x: 0, y: 14, text: 'Today: operating account', weight: 600 },
    { x: 0, y: 232, text: 'Proposed: partnership account', weight: 600 },
    { x: 960, y: 196, text: 'The FET covers the operating gap only. It does not flow to capital.', anchor: 'end', tone: 'hazard' },
  ],
}
const narrowLayout: FlowLayout = {
  width: 360,
  height: 660,
  dir: 'v',
  pos: {
    fare: { x: 0, y: 24, w: 170, h: 70 },
    fet: { x: 190, y: 24, w: 170, h: 84 },
    ops: { x: 70, y: 146, w: 220, h: 64 },
    employer: { x: 0, y: 312, w: 170, h: 84 },
    capital: { x: 190, y: 312, w: 170, h: 84 },
    shared: { x: 0, y: 444, w: 170, h: 84 },
    infra: { x: 90, y: 572, w: 270, h: 72 },
  },
  routes: {
    'fare-ops': { toOff: -50 },
    'fet-ops': { toOff: 50 },
    'emp-shared': { hideLabel: true },
    'shared-infra': { toOff: -70, hideLabel: true },
    'emp-infra': { fromOff: 70, toOff: 10, c1: [160, 470], c2: [225, 520], hideLabel: true },
    'cap-infra': { toOff: 80, hideLabel: true },
  },
  dividers: [{ x1: 0, y1: 270, x2: 360, y2: 270 }],
  notes: [
    { x: 0, y: 14, text: 'Today: operating account', weight: 600 },
    { x: 180, y: 238, text: 'The FET covers the operating gap only;', anchor: 'middle', tone: 'hazard' },
    { x: 180, y: 254, text: 'it does not flow to capital.', anchor: 'middle', tone: 'hazard' },
    { x: 0, y: 298, text: 'Proposed: partnership account', weight: 600 },
  ],
}

export function Finance() {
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

        <div className="prose-brief grid gap-12 text-[1.0625rem] lg:grid-cols-3 lg:gap-8">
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
            <h3 className="text-title mb-4">The Fare Stabilization Fund</h3>
            <p>
              The system relies on fares and public support. The <em>Fondo de Estabilización Tarifaria</em> (FET) covers the difference between
              operating costs and fare revenue. In the 2025 reporting period the Secretaría Distrital de Movilidad transferred{' '}
              <strong className="tabular font-semibold">COP 3,133,588,134,019</strong>, about COP 3.13 trillion, through the FET{' '}
              <Cite id="sdm2026a" loc="p. 19" />.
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

        <div className="mt-[var(--section-gap-s)]">
          <Figure
            id="fig-financing"
            label="Figure 1"
            title="Who pays for what, today and under the proposal"
            desc="Flow diagram. Today: fare revenue and the Fare Stabilization Fund (FET), which transferred COP 3.13 trillion in 2025, pay for SITP transit operations. The FET covers the operating gap only and does not flow to capital. Proposed: employer contributions fund shared feeder services and climate-resilient infrastructure; verified savings from shared services, if any, and eligible public capital also go to that infrastructure."
            takeaway="Fares and the FET pay for operations today. The proposal adds a separate channel for employer money, any verified savings and eligible public capital, without moving the FET into capital."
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
            <FlowLegend />
            <div className="mt-5">
              <FlowDiagram label="Financing flows today and under the proposal" nodes={flowNodes} edges={flowEdges} wide={wideLayout} narrow={narrowLayout} />
            </div>
          </Figure>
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
