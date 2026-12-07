/**
 * Narrative content. Text is drawn from the policy brief (the authoritative
 * source for the argument). Every item carries a `status` so the interface
 * can visibly separate existing policy, documented outcomes, research,
 * proposals and hypothetical scenarios.
 */
export type Status = 'existing' | 'outcome' | 'research' | 'target' | 'proposed' | 'hypothetical'

export const statusLabel: Record<Status, string> = {
  existing: 'Existing policy',
  outcome: 'Documented outcome',
  research: 'Empirical research',
  target: 'Policy target',
  proposed: 'Proposed reform',
  hypothetical: 'Hypothetical scenario',
}

export const chapters = [
  { id: 'introduction', n: 1, short: 'Introduction' },
  { id: 'finance', n: 2, short: 'Why finance matters' },
  { id: 'fragmentation', n: 3, short: 'A fragmented system' },
  { id: 'evidence', n: 4, short: 'Evidence' },
  { id: 'partnership', n: 5, short: 'The partnership' },
  { id: 'simulator', n: 6, short: 'Financing scenario' },
  { id: 'cases', n: 7, short: 'Case studies' },
  { id: 'recommendations', n: 8, short: 'Recommendations' },
  { id: 'timeline', n: 9, short: 'Timeline' },
  { id: 'sources', n: 10, short: 'Sources & methods' },
] as const

/* ---------- Chapter 4: employer TDM indicator panel ---------- */
export const tdmIndicators = [
  {
    value: '45',
    unit: 'PIMS approved',
    definition: 'Planes Integrales de Movilidad Sostenible approved through Red Muévete Mejor',
    period: 'Reporting year 2025',
    source: 'sdm2026a',
    locator: 'p. 104',
  },
  {
    value: '26',
    unit: 'events / activities',
    definition: 'Sustainable-mobility events and activities organised by Red Muévete Mejor',
    period: 'Reporting year 2025',
    source: 'sdm2026a',
    locator: 'p. 104',
  },
  {
    value: '1,300+',
    unit: 'attendees',
    definition: 'People attending those 26 events (attendance count, not unique employees covered by PIMS)',
    period: 'Reporting year 2025',
    source: 'sdm2026a',
    locator: 'p. 104',
  },
  {
    value: '≈ 600',
    unit: 'member organisations',
    definition: 'Organisations in the Red Muévete Mejor network ("cerca de 600"); a network size, not a count of approved plans',
    period: 'As of 27 November 2026',
    source: 'sdm2026b',
    locator: 'news release',
  },
]

/* ---------- Chapter 4: hazard and infrastructure matrix (conceptual) ----------
 * Rows are the hazards named in the Climate Risk Assessment (as cited in the
 * brief). Columns are the transit assets the brief names. A link is drawn only
 * where the brief names the adaptation investment; it is not a risk score.
 */
export const matrixAssets = ['Stations', 'Drainage', 'Pedestrian access', 'Waiting areas'] as const
export const matrixHazards: { hazard: string; links: Partial<Record<(typeof matrixAssets)[number], string>> }[] = [
  { hazard: 'Flooding', links: { Stations: 'Flood-resistant stations', Drainage: 'Drainage systems' } },
  { hazard: 'Torrential floods', links: { Drainage: 'Drainage systems' } },
  { hazard: 'Landslides', links: { 'Pedestrian access': 'Safer pedestrian access' } },
  { hazard: 'Urban heat islands', links: { 'Waiting areas': 'Heat-protected waiting areas' } },
]

/* ---------- Chapter 5: the four-stage framework ---------- */
export interface Stage {
  n: number
  key: string
  title: string
  summary: string
  operations: string[]
  stakeholders: string[]
  challenges: string[]
  benefits: string[]
  /** What already exists today that the stage would build on */
  existing: string
}

export const stages: Stage[] = [
  {
    n: 1,
    key: 'networks',
    title: 'Shared networks and services',
    summary: 'Employer shuttles and public transit coordinate routes, transfers, schedules and feeder services.',
    operations: [
      'Participating employers coordinate existing shuttle services with TransMilenio and SITP routes.',
      'The city facilitates shared feeder services connecting employment centres to major stations.',
      'Where services overlap, partners evaluate route consolidation, schedule coordination and joint service procurement.',
      'Selected employer-supported services could become open to the general public, subject to transport regulations and operating agreements.',
    ],
    stakeholders: ['Participating employers', 'TransMilenio S.A.', 'Authorized transport operators', 'Secretaría Distrital de Movilidad'],
    challenges: [
      'Employer shuttle routes, schedules and ridership are not currently collected in a shared dataset.',
      'Opening private services to the public raises regulatory and operating-agreement questions.',
    ],
    benefits: ['Fewer duplicated vehicle-kilometres', 'Better first/last-mile access to trunk stations', 'Higher vehicle occupancy'],
    existing:
      'The 2023 PIMS guidelines already recommend institutional shuttles that connect employees with public transit stations and improve vehicle occupancy.',
  },
  {
    n: 2,
    key: 'governance',
    title: 'Shared governance and oversight',
    summary: 'Municipal agencies, employers and transit operators coordinate service planning, reporting and oversight.',
    operations: [
      'The partnership coordinates the Secretaría Distrital de Movilidad, TransMilenio S.A., employers and authorized operators.',
      'Public agencies retain responsibility for transport planning, regulatory oversight and equitable service provision.',
      'Employers contribute transport-demand information and financial resources.',
      'Shared reporting and auditing requirements improve transparency in the use of public and private resources.',
    ],
    stakeholders: ['Secretaría Distrital de Movilidad', 'TransMilenio S.A.', 'Participating employers', 'Authorized operators'],
    challenges: [
      'Defining which body holds decision rights requires legal review; no such joint body exists today.',
      'Data-sharing and audit rules must protect commercial and employee privacy.',
    ],
    benefits: ['Public oversight of private resources', 'Common data for planning', 'Auditable use of funds'],
    existing:
      'Red Muévete Mejor already convenes about 600 organisations with the Secretaría Distrital de Movilidad, but focuses on commuting behaviour rather than joint service planning.',
  },
  {
    n: 3,
    key: 'costs',
    title: 'Shared fare, operating and capital costs',
    summary: 'Employer transport budgets and public funding support coordinated service procurement and infrastructure.',
    operations: [
      'Employers could redirect portions of existing shuttle expenditure toward jointly operated services or employer-supported transit passes.',
      'The city could contribute through approved service-procurement arrangements, operating support, or infrastructure investment where integration produces public benefits.',
      'Shared capital investments could support transfer facilities, pedestrian access, transit shelters and climate-resilient infrastructure.',
    ],
    stakeholders: ['Participating employers', 'Secretaría Distrital de Movilidad', 'TransMilenio S.A.', 'District finance authorities'],
    challenges: [
      'Fare subsidies (FET), operating expenditure and capital budgets follow different legal and budgetary rules and are not freely interchangeable.',
      'Existing operator concession contracts cannot be assumed modifiable without review.',
    ],
    benefits: ['Private resources mobilised for public service', 'Lower duplicated operating spend'],
    existing:
      'Today the FET covers the gap between SITP operating costs and fare revenue; employers finance their own shuttles separately.',
  },
  {
    n: 4,
    key: 'reinvestment',
    title: 'Reinvestment in new infrastructure',
    summary: 'Verified savings, employer contributions and eligible public capital finance climate-resilient projects.',
    operations: [
      'Where integrated services generate verified savings, the city could redirect available resources toward new infrastructure.',
      'Funds could support flood protection, heat-resilient transit facilities, and better connections between employment centres and transit.',
      'Project selection based on climate exposure, transport demand, infrastructure condition and equitable access.',
    ],
    stakeholders: ['Secretaría Distrital de Movilidad', 'Secretaría Distrital de Ambiente', 'TransMilenio S.A.', 'Employers', 'Community stakeholders'],
    challenges: [
      'Savings must be verified against a baseline before any reallocation.',
      'Whether service integration generates savings at all has not yet been established.',
    ],
    benefits: ['A new, transparent source for resilience projects', 'Infrastructure prioritised by climate exposure'],
    existing:
      "The city's Climate Risk Assessment identifies flooding, landslides, torrential floods and urban heat islands as major hazards; no dedicated reinvestment mechanism exists.",
  },
]

/* ---------- Chapter 8: recommendations ---------- */
export interface Recommendation {
  n: number
  title: string
  brief: string
  agencies: string[]
  actions: string[]
  instruments: string[]
  challenges: string[]
  measures: string[]
}

export const recommendations: Recommendation[] = [
  {
    n: 1,
    title: 'Establish a pilot integrated transportation corridor',
    brief:
      'Bogotá should establish a pilot in an employment-oriented corridor with employer-sponsored transport activity and existing public transit service.',
    agencies: ['Secretaría Distrital de Movilidad (lead)', 'TransMilenio S.A.', 'Participating employers'],
    actions: [
      'Select a corridor with both employer shuttle activity and existing TransMilenio/SITP service.',
      'Collect route, ridership, travel-demand and operating-cost information to identify integration opportunities.',
    ],
    instruments: ['PIMS framework (existing)', 'Red Muévete Mejor network (existing)', 'Pilot data-sharing agreements (proposed)'],
    challenges: ['Employer shuttle data are not systematically collected today.', 'Corridor choice affects who benefits.'],
    measures: ['Number of coordinated routes and services', 'Baseline cost per passenger trip and occupancy'],
  },
  {
    n: 2,
    title: 'Establish joint planning and governance',
    brief:
      'The Secretaría Distrital de Movilidad should coordinate the pilot with TransMilenio S.A., participating employers and authorized operators.',
    agencies: ['Secretaría Distrital de Movilidad', 'TransMilenio S.A.', 'Participating employers', 'Authorized operators'],
    actions: [
      'Formal agreements set responsibilities for service planning, cost sharing, procurement, performance monitoring and financial auditing.',
      'Preserve public oversight and ensure improvements benefit the broader community.',
    ],
    instruments: ['Formal partnership agreements (proposed)', 'Shared reporting and audit requirements (proposed)'],
    challenges: [
      'The legal basis for a joint body and its decision rights requires review; this site does not assume existing authority.',
      'Existing operator contracts cannot be assumed modifiable without legal and contractual review.',
    ],
    measures: ['Agreements signed and audit reports published', 'Equity: accessibility changes for non-participating travellers'],
  },
  {
    n: 3,
    title: 'Integrate transportation expenditures',
    brief:
      'Encourage participating employers to replace duplicative shuttle expenditure with jointly procured services where feasible.',
    agencies: ['Participating employers', 'Secretaría Distrital de Movilidad', 'TransMilenio S.A.'],
    actions: [
      'Replace duplicative shuttle spend with jointly procured services where feasible.',
      'Evaluate whether public expenditure can be reduced or reallocated without compromising essential service coverage.',
      'Distinguish actual avoidable operating costs from fixed contractual obligations and new integration expenses.',
    ],
    instruments: ['Joint service procurement (proposed)', 'Employer-supported transit passes (proposed)'],
    challenges: ['Fixed contractual costs may not fall when services are consolidated.', 'Integration creates new administrative costs.'],
    measures: ['Verified public savings and employer contributions', 'Cost per passenger trip'],
  },
  {
    n: 4,
    title: 'Reinvest resources in climate-resilient infrastructure',
    brief:
      'Establish a transparent mechanism directing verified available savings, with employer contributions, toward climate-resilient transport projects.',
    agencies: ['Secretaría Distrital de Movilidad', 'Secretaría Distrital de Ambiente', 'TransMilenio S.A.', 'Stakeholders'],
    actions: [
      'Create a transparent mechanism for verified savings and employer contributions.',
      'Select projects by climate exposure, transport demand, infrastructure condition and equitable access, with stakeholder comment.',
    ],
    instruments: ['Reinvestment mechanism (proposed)', 'Climate Risk Assessment (existing evidence base)'],
    challenges: ['Budget rules may restrict moving operating savings into capital spending.', 'Savings may be small or zero.'],
    measures: ['Capital allocated to climate-resilient projects', 'Weather-related infrastructure and service disruptions'],
  },
  {
    n: 5,
    title: 'Periodically evaluate outcomes before expansion',
    brief:
      'A three-year pilot should evaluate operational efficiency, emissions, financial performance, accessibility and infrastructure resilience before broader implementation.',
    agencies: ['Secretaría Distrital de Movilidad', 'Independent evaluator (proposed)', 'Council and stakeholders (approval)'],
    actions: [
      'Evaluate the pilot against pre-defined indicators.',
      'Expand to citywide collaboration only if goals are met, with approval from the council and stakeholders.',
    ],
    instruments: ['Evaluation framework (Appendix B indicators)'],
    challenges: ['Attributing changes to the pilot rather than to other reforms.'],
    measures: ['Vehicle-kilometres travelled and estimated emissions', 'Travel time, service coverage and employment accessibility'],
  },
]

/* ---------- Appendix B indicators ---------- */
export const evaluationIndicators = [
  ['Network integration', 'Number of coordinated routes and services'],
  ['Operating efficiency', 'Cost per passenger trip and vehicle occupancy'],
  ['Environmental performance', 'Vehicle-kilometres travelled and estimated emissions'],
  ['Financial performance', 'Verified public savings and employer contributions'],
  ['Accessibility', 'Travel time, service coverage and employment accessibility'],
  ['Climate resilience', 'Weather-related infrastructure and service disruptions'],
  ['Infrastructure financing', 'Capital allocated to climate-resilient projects'],
  ['Equity', 'Accessibility changes for low-income and non-participating travellers'],
] as const

/* ---------- Chapter 9: timeline ---------- */
export const timeline = [
  {
    year: 1,
    phase: 'Planning and assessment',
    appendix: 'Select pilot corridors; collect employer shuttle and public transit data; assess route overlap, costs and climate risks.',
    activities: [
      'Collect employer shuttle and public transit route, ridership and cost data',
      'Identify suitable pilot corridors',
      'Assess route overlap and operating costs',
      'Evaluate climate risks along candidate corridors',
      'Recruit employer partners through Red Muévete Mejor',
    ],
    decision: 'Is there enough overlap and employer interest to proceed?',
  },
  {
    year: 2,
    phase: 'Partnership and integration',
    appendix: 'Establish agreements with employers and operators; coordinate routes and fares; begin shared services.',
    activities: [
      'Negotiate agreements with employers and authorized operators',
      'Coordinate routes, transfers and schedules',
      'Test shared routes and fare arrangements',
      'Begin shared services and shared reporting',
    ],
    decision: 'Are shared services operating reliably and being reported transparently?',
  },
  {
    year: 3,
    phase: 'Reinvestment and evaluation',
    appendix: 'Reinvest verified savings and employer contributions; implement resilience projects; evaluate outcomes.',
    activities: [
      'Evaluate performance against Appendix B indicators',
      'Determine verified savings against the Year 1 baseline',
      'Invest eligible funds in resilience projects',
      'Decide whether to expand, with council and stakeholder approval',
    ],
    decision: 'Expand citywide, adjust, or stop?',
  },
]

/* ---------- Chapter 3: reference points for employment clusters ----------
 * These are APPROXIMATE, hand-placed reference points for widely known
 * employment districts. They are not drawn from an employment dataset and
 * are flagged for review. They are used only to illustrate where feeder
 * integration might be studied.
 */
export const employmentClusters = [
  { name: 'Centro / Centro Internacional', lng: -74.0705, lat: 4.6126 },
  { name: 'Chapinero, Calle 72 corridor', lng: -74.0565, lat: 4.6575 },
  { name: 'Calle 93 to Calle 100', lng: -74.0495, lat: 4.6845 },
  { name: 'Ciudad Salitre, Calle 26', lng: -74.1015, lat: 4.6505 },
  { name: 'Zona Franca de Bogotá (Fontibón)', lng: -74.1485, lat: 4.6655 },
  { name: 'Puente Aranda industrial zone', lng: -74.1110, lat: 4.6195 },
]
