/**
 * Bibliography. Entries 1–12 come from the policy brief's own source list;
 * entries marked `addedBySite` were added to document data and images used
 * by this website. `check` records what was verified while building the site
 * (6 December 2026) so readers can see which figures were confirmed against
 * the original document and which are flagged for the author's review.
 */
export type CheckStatus = 'verified' | 'partial' | 'review'

export interface Source {
  id: string
  /** Author–date label used in in-text citations */
  cite: string
  authors: string
  year: string
  title: string
  container?: string
  url: string
  kind: 'Academic' | 'Government' | 'Case study' | 'Data' | 'Image' | 'Policy analysis'
  check: CheckStatus
  checkNote: string
  addedBySite?: boolean
}

export const sources: Source[] = [
  {
    id: 'bonilla2025',
    cite: 'Bonilla (2025)',
    authors: 'Bonilla, J. A.',
    year: '2025',
    title: 'Transition to sustainable public transport in Latin America: Evidence from Bogotá',
    container: 'Transportation Research Part D: Transport and Environment, 149, 105015',
    url: 'https://doi.org/10.1016/j.trd.2025.105015',
    kind: 'Academic',
    check: 'partial',
    checkNote:
      'DOI and bibliographic record confirmed (Crossref). The abstract could not be retrieved automatically, so the −21 μg/m³ and +1.4-year figures are reported as stated in the policy brief. Author to confirm the pollutant (PM2.5 or PM10) and study period.',
  },
  {
    id: 'oecd2026',
    cite: 'OECD (2026)',
    authors: 'OECD',
    year: '2026',
    title: "Mobilising private capital for Bogotá's inclusive PPP bikeshare system",
    container: 'Blended Finance Case Studies, OECD Publishing',
    url: 'https://www.oecd.org/en/publications/blended-finance-case-studies_2fb90b9a-en/mobilising-private-capital-for-bogota-s-inclusive-ppp-bikeshare-system_701f4390-en.html',
    kind: 'Case study',
    check: 'review',
    checkNote:
      'The OECD page refused automated access (HTTP 403). The €8.5 million and 300-station figures come from the project brief and could not be independently confirmed; flagged for review against the original case study.',
  },
  {
    id: 'oviedo2026',
    cite: 'Oviedo et al. (2026)',
    authors: 'Oviedo, D., Sanchez, J. E., Guevara-Aladino, P., & Guzman, L. A.',
    year: '2026',
    title: 'From diagnosis to action: A theory of change framework for informal and shared mobility in Bogotá',
    container: 'Journal of Transport Geography, 134, 104700',
    url: 'https://doi.org/10.1016/j.jtrangeo.2026.104700',
    kind: 'Academic',
    check: 'partial',
    checkNote: 'DOI and bibliographic record confirmed (Crossref). Cited for context on informal mobility only.',
  },
  {
    id: 'rodriguez2017',
    cite: 'Rodríguez et al. (2017)',
    authors: 'Rodriguez, C., Peralta-Quirós, T., Guzman, L. A., & Cárdenas Reyes, S. A.',
    year: '2017',
    title: 'Accessibility, affordability, and addressing informal services in bus reform: Lessons from Bogotá, Colombia',
    container: 'Transportation Research Record, 2634(1), 35–42',
    url: 'https://doi.org/10.3141/2634-06',
    kind: 'Academic',
    check: 'verified',
    checkNote:
      'Abstract confirmed: most accessibility improvements resulted from TransMilenio expansion rather than the SITP; the integrated fare increased affordable accessibility on the periphery and in the south.',
  },
  {
    id: 'sda2023',
    cite: 'Secretaría Distrital de Ambiente (2023)',
    authors: 'Secretaría Distrital de Ambiente',
    year: '2023',
    title: 'Evaluación de riesgos climáticos para Bogotá',
    url: 'https://new.ambientebogota.gov.co/nosotros/planeacion-ambiental/accion-climatica/evaluacion-de-riesgos-climaticos',
    kind: 'Government',
    check: 'review',
    checkNote:
      'The page could not be reached during the build (TLS certificate error). The hazard list is reported as stated in the policy brief; no geo-referenced risk layer was available to map.',
  },
  {
    id: 'sdm2023a',
    cite: 'Secretaría Distrital de Movilidad (2023a)',
    authors: 'Secretaría Distrital de Movilidad',
    year: '2023',
    title: 'Cómo construir e implementar un Plan Integral de Movilidad Sostenible en las organizaciones',
    url: 'https://www.movilidadbogota.gov.co/sites/default/files/guia_pims_2023.pdf',
    kind: 'Government',
    check: 'review',
    checkNote: 'The URL in the brief returned HTTP 404 during the build. The guide may have moved; author to update the link.',
  },
  {
    id: 'sdm2026a',
    cite: 'Secretaría Distrital de Movilidad (2026a)',
    authors: 'Secretaría Distrital de Movilidad',
    year: '2026',
    title: 'Informe evaluativo de proyectos de inversión, vigencia 2025',
    url: 'https://www.movilidadbogota.gov.co/sites/default/files/2026-02-16/anexo_1._informe_evaluativo_de_proyectos_bcs_vigencia_2025.pdf',
    kind: 'Government',
    check: 'verified',
    checkNote:
      'Confirmed in the PDF: 45 PIMS approved, 26 events/activities, more than 1,300 attendees (p. 104); FET transfers of COP 3,133,588,134,019 during the 2025 reporting period (p. 19, Project 7975).',
  },
  {
    id: 'sdm2026b',
    cite: 'Secretaría Distrital de Movilidad (2026b)',
    authors: 'Secretaría Distrital de Movilidad',
    year: '2026, November 27',
    title: '18 organizaciones fueron reconocidas por promover la movilidad sostenible en Bogotá',
    url: 'https://www.movilidadbogota.gov.co/noticias/18-organizaciones-fueron-reconocidas-por-promover-la-movilidad-sostenible-en-bogota',
    kind: 'Government',
    check: 'verified',
    checkNote: 'Confirmed: Red Muévete Mejor "reúne a cerca de 600 organizaciones" (about 600), published 27 November 2026.',
  },
  {
    id: 'sdmPlan',
    cite: 'Secretaría Distrital de Movilidad (n.d.)',
    authors: 'Secretaría Distrital de Movilidad',
    year: 'n.d.',
    title: 'Plan de movilidad sostenible y segura',
    url: 'https://www.movilidadbogota.gov.co/plan-de-movilidad-sostenible-y-segura',
    kind: 'Government',
    check: 'verified',
    checkNote:
      'Confirmed: target of 77% of trips by sustainable modes by 2035 (current share "cercana al 70 %"); SITP financial-sustainability goal of 80%. These are policy targets, not outcomes.',
  },
  {
    id: 'villar2024',
    cite: 'Villar-Uribe et al. (2024)',
    authors: 'Villar-Uribe, J. R., Demoraes, F., & Penagos-Ávila, L. V.',
    year: '2024',
    title:
      'Las prácticas de movilidad sostenible en la periferia urbana popular de Bogotá: Factores facilitadores y obstaculizadores',
    container: 'Territorios, 51',
    url: 'https://doi.org/10.12804/revistas.urosario.edu.co/territorios/a.12405',
    kind: 'Academic',
    check: 'partial',
    checkNote: 'DOI resolves. Cited for context on peripheral mobility.',
  },
  {
    id: 'wri2026',
    cite: 'World Resources Institute (2026)',
    authors: 'World Resources Institute',
    year: '2026',
    title: 'Planificar con el transporte informal, no al margen de él: Lecciones de Bogotá',
    url: 'https://es.wri.org/insights/planificar-con-el-transporte-informal-no-al-margen-de-el-lecciones-de-bogota',
    kind: 'Policy analysis',
    check: 'partial',
    checkNote: 'URL resolves. Cited for context on informal transport.',
  },
  {
    id: 'etma2025',
    cite: 'ETMA (2025)',
    authors: 'Emeryville Transportation Management Association',
    year: '2025',
    title: 'Emery Go-Round operations report (cited in the brief\'s Appendix C)',
    url: 'https://emerygoround.com/',
    kind: 'Case study',
    check: 'review',
    checkNote:
      "The brief cites ETMA's 2025 operations report but its bibliography has no entry for it. The 543,334 trips and ~$5.02 per trip could not be located on emerygoround.com (its operations dashboard loads data dynamically). Author to add the full citation.",
  },
  {
    id: 'tmData',
    cite: 'TransMilenio S.A. (2026)',
    authors: 'TransMilenio S.A.',
    year: '2026',
    title:
      'Datos Abiertos TransMilenio: Trazados Troncales, Estaciones Troncales, Trazados cable, Zonas SITP (ArcGIS FeatureServer layers 5, 2, 14, 18)',
    url: 'https://datosabiertos-transmilenio.hub.arcgis.com/',
    kind: 'Data',
    check: 'verified',
    checkNote: 'Downloaded 6 December 2026 as GeoJSON (WGS84) and stored unmodified apart from field selection in /public/data.',
    addedBySite: true,
  },
  {
    id: 'osm',
    cite: 'OpenStreetMap contributors; CARTO',
    authors: 'OpenStreetMap contributors; CARTO',
    year: '2026',
    title: 'Basemap: CARTO Positron, © OpenStreetMap contributors (ODbL)',
    url: 'https://www.openstreetmap.org/copyright',
    kind: 'Data',
    check: 'verified',
    checkNote: 'Reference basemap only; no analytic data drawn from it.',
    addedBySite: true,
  },
  {
    id: 'photoHero',
    cite: 'Durán Ortiz (2018)',
    authors: 'Mario Roberto Durán Ortiz (Mariordo)',
    year: '2018',
    title: 'Ave. Caracas TransMilenio BOG 03 2018 8592.jpg, Wikimedia Commons, CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Ave._Caracas_TransMilenio_BOG_03_2018_8592.jpg',
    kind: 'Image',
    check: 'verified',
    checkNote: 'Licence and author read from the Commons file page metadata. Resized for the web.',
    addedBySite: true,
  },
  {
    id: 'photoEmery',
    cite: 'Pi.1415926535 (2019)',
    authors: 'Pi.1415926535',
    year: '2019',
    title: 'Emery-Go-Round bus at MacArthur station, September 2019.JPG, Wikimedia Commons, CC BY-SA 3.0',
    url: 'https://commons.wikimedia.org/wiki/File:Emery-Go-Round_bus_at_MacArthur_station,_September_2019.JPG',
    kind: 'Image',
    check: 'verified',
    checkNote: 'Licence and author read from the Commons file page metadata. Resized for the web.',
    addedBySite: true,
  },
]

export const sourceById = Object.fromEntries(sources.map((s) => [s.id, s])) as Record<string, Source>
