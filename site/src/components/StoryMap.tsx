import * as maplibregl from 'maplibre-gl'
// MapLibre v6 resolves its worker relative to its own module URL, which breaks
// under bundling; point it at the self-contained worker file explicitly.
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
maplibregl.setWorkerUrl(workerUrl)
type LngLatLike = [number, number]
import { useEffect, useMemo, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { employmentClusters } from '../data/content'
import { mapPalette as C } from '../data/mapPalette'
import { ChapterHeader, Cite, DataLimitation, Section, SourceNote, StatusTag } from './ui'

const BASE = import.meta.env.BASE_URL
const STYLE = 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json'

type LayerKey = 'trunk' | 'stations' | 'sitp' | 'cable' | 'employment' | 'scenario'

const layerMeta: Record<LayerKey, { label: string; swatch: string; status: string }> = {
  trunk: { label: 'TransMilenio trunk corridors', swatch: 'bg-field h-1', status: 'Formal transit, official data' },
  stations: { label: 'TransMilenio trunk stations', swatch: 'size-2.5 rounded-full border-2 border-field bg-paper', status: 'Formal transit, official data' },
  sitp: { label: 'SITP zonal operating zones', swatch: 'size-3 bg-evidence/30 border border-evidence', status: 'Formal transit, official data' },
  cable: { label: 'TransMiCable (Ciudad Bolívar)', swatch: 'bg-evidence h-1', status: 'Formal transit, official data' },
  employment: { label: 'Employment districts (approximate)', swatch: 'size-3 rounded-full bg-seal border border-seal-ink', status: 'Reference points, flagged for review' },
  scenario: { label: 'Hypothetical feeder links', swatch: 'h-0 border-t-2 border-dashed border-seal-ink', status: 'Hypothetical, not routes' },
}

interface Step {
  title: string
  tag: 'existing' | 'outcome' | 'research' | 'proposed' | 'hypothetical'
  body: React.ReactNode
  layers: LayerKey[]
  view: { center: LngLatLike; zoom: number }
}

function haversine(a: [number, number], b: [number, number]) {
  const R = 6371
  const toR = (d: number) => (d * Math.PI) / 180
  const dLat = toR(b[1] - a[1])
  const dLng = toR(b[0] - a[0])
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toR(a[1])) * Math.cos(toR(b[1])) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

export function StoryMap() {
  const mapEl = useRef<HTMLDivElement>(null)
  const map = useRef<maplibregl.Map | null>(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [step, setStep] = useState(0)
  const [visible, setVisible] = useState<Set<LayerKey>>(new Set(['trunk']))
  const [nearest, setNearest] = useState<{ cluster: string; station: string; km: number }[]>([])
  const reduce = useReducedMotion()

  const steps: Step[] = useMemo(
    () => [
      {
        title: 'A city organised around trunk corridors',
        tag: 'existing',
        layers: ['trunk'],
        view: { center: [-74.105, 4.64], zoom: 10.6 },
        body: (
          <>
            TransMilenio’s bus rapid transit corridors form the backbone of Bogotá’s public transport. Each line here is an operating trunk
            alignment published by TransMilenio S.A. <Cite id="tmData" />.
          </>
        ),
      },
      {
        title: 'Stations are where integration happens',
        tag: 'existing',
        layers: ['trunk', 'stations'],
        view: { center: [-74.085, 4.655], zoom: 11.4 },
        body: (
          <>
            152 trunk stations and portals connect riders to the network. They are also the natural meeting points for any feeder service, public or
            employer-run. Select a station for its name and code.
          </>
        ),
      },
      {
        title: 'The SITP integrated the traditional buses',
        tag: 'existing',
        layers: ['trunk', 'sitp', 'cable'],
        view: { center: [-74.11, 4.62], zoom: 10.4 },
        body: (
          <>
            Before the SITP, Bogotá relied on traditional buses and minibuses (busetas and colectivos) run by many private companies. The SITP gradually
            integrated them into a coordinated, zonal network with restructured routes and an integrated fare <Cite id="rodriguez2017" />. Shaded areas are
            the SITP’s zonal operating zones; the teal line in the south is TransMiCable.
          </>
        ),
      },
      {
        title: 'Informal transport persists at the edges',
        tag: 'research',
        layers: ['trunk', 'sitp'],
        view: { center: [-74.13, 4.56], zoom: 11 },
        body: (
          <>
            Informal transportation, including collective taxis and minibuses, continues to serve areas with limited public transit access
            <> </>
            <Cite id="oviedo2026" />, <Cite id="wri2026" />, <Cite id="villar2024" />.
            <span className="mt-4 block">
              <DataLimitation inline>
                No verified, openly licensed spatial dataset of informal routes was available, so none is drawn. The map does not imply where informal
                services operate.
              </DataLimitation>
            </span>
          </>
        ),
      },
      {
        title: 'Employer shuttles: a separate, unmapped system',
        tag: 'existing',
        layers: ['trunk', 'stations', 'employment'],
        view: { center: [-74.095, 4.65], zoom: 11.3 },
        body: (
          <>
            Companies plan, operate and finance employee shuttles independently, even where services overlap with public transit. The PIMS framework
            recognises institutional shuttles as a commuting option <Cite id="sdm2023a" />. Gold points mark widely known employment districts.
            <span className="mt-4 block">
              <DataLimitation inline>
                Employment points are approximate, hand-placed references, not derived from an employment dataset. Employer shuttle routes are not
                public data and are not shown.
              </DataLimitation>
            </span>
          </>
        ),
      },
      {
        title: 'Where a pilot could test feeder integration',
        tag: 'hypothetical',
        layers: ['trunk', 'stations', 'employment', 'scenario'],
        view: { center: [-74.095, 4.65], zoom: 11.3 },
        body: (
          <>
            Dashed links join each employment district to its nearest trunk station (straight-line distance). They illustrate the kind of shared feeder
            connection a pilot corridor would study. <strong>they are not existing or planned routes</strong>.
          </>
        ),
      },
    ],
    [],
  )

  // Initialise map
  useEffect(() => {
    if (!mapEl.current || map.current) return
    let m: maplibregl.Map
    try {
      m = new maplibregl.Map({
        container: mapEl.current,
        style: STYLE,
        center: [-74.105, 4.64],
        zoom: 10.6,
        attributionControl: { compact: true },
        cooperativeGestures: true,
      })
    } catch {
      setFailed(true)
      return
    }
    map.current = m
    m.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right')
    m.on('error', (e: maplibregl.ErrorEvent) => {
      if (!m.isStyleLoaded() && String(e.error?.message ?? '').includes('style')) setFailed(true)
    })

    m.on('load', async () => {
      const [trunk, stations, cable, zones] = await Promise.all(
        ['transmilenio-troncales', 'transmilenio-estaciones', 'transmicable', 'sitp-zonas'].map((f) =>
          fetch(`${BASE}data/${f}.geojson`).then((r) => r.json()),
        ),
      )

      // Hypothetical links: nearest station to each employment point
      const stationPts: { name: string; c: [number, number] }[] = stations.features.map((f: { properties: { nom_est: string }; geometry: { coordinates: number[] } }) => ({
        name: f.properties.nom_est,
        c: f.geometry.coordinates as [number, number],
      }))
      const links = employmentClusters.map((e) => {
        let best = stationPts[0]
        let bestD = Infinity
        for (const s of stationPts) {
          const d = haversine([e.lng, e.lat], s.c)
          if (d < bestD) {
            bestD = d
            best = s
          }
        }
        return { cluster: e.name, station: best.name, km: bestD, line: [[e.lng, e.lat], best.c] }
      })
      setNearest(links.map(({ cluster, station, km }) => ({ cluster, station, km })))

      m.addSource('sitp', { type: 'geojson', data: zones })
      m.addSource('trunk', { type: 'geojson', data: trunk })
      m.addSource('cable', { type: 'geojson', data: cable })
      m.addSource('stations', { type: 'geojson', data: stations })
      m.addSource('employment', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: employmentClusters.map((e) => ({ type: 'Feature', properties: { name: e.name }, geometry: { type: 'Point', coordinates: [e.lng, e.lat] } })),
        },
      })
      m.addSource('scenario', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: links.map((l) => ({ type: 'Feature', properties: { name: `${l.cluster} → ${l.station}` }, geometry: { type: 'LineString', coordinates: l.line } })),
        },
      })

      m.addLayer({ id: 'sitp-fill', type: 'fill', source: 'sitp', paint: { 'fill-color': C.evidence, 'fill-opacity': 0.12 } })
      m.addLayer({ id: 'sitp-line', type: 'line', source: 'sitp', paint: { 'line-color': C.evidence, 'line-width': 1, 'line-opacity': 0.7 } })
      m.addLayer({
        id: 'sitp-label',
        type: 'symbol',
        source: 'sitp',
        layout: { 'text-field': ['get', 'nombre'], 'text-size': 11, 'text-font': ['Open Sans Bold'] },
        paint: { 'text-color': C.evidenceText, 'text-halo-color': C.paper, 'text-halo-width': 1.5 },
      })
      m.addLayer({ id: 'trunk-casing', type: 'line', source: 'trunk', paint: { 'line-color': C.paper, 'line-width': 6 }, layout: { 'line-cap': 'round', 'line-join': 'round' } })
      m.addLayer({ id: 'trunk', type: 'line', source: 'trunk', paint: { 'line-color': C.field, 'line-width': 3.2 }, layout: { 'line-cap': 'round', 'line-join': 'round' } })
      m.addLayer({ id: 'cable', type: 'line', source: 'cable', paint: { 'line-color': C.evidence, 'line-width': 4 } })
      m.addLayer({
        id: 'scenario',
        type: 'line',
        source: 'scenario',
        paint: { 'line-color': C.sealInk, 'line-width': 2.5, 'line-dasharray': [2, 1.5] },
      })
      m.addLayer({
        id: 'stations',
        type: 'circle',
        source: 'stations',
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 10, 2.5, 14, 6],
          'circle-color': C.paper,
          'circle-stroke-color': C.field,
          'circle-stroke-width': 1.6,
        },
      })
      m.addLayer({
        id: 'employment',
        type: 'circle',
        source: 'employment',
        paint: { 'circle-radius': 9, 'circle-color': C.seal, 'circle-opacity': 0.9, 'circle-stroke-color': C.sealInk, 'circle-stroke-width': 1.5 },
      })
      m.addLayer({
        id: 'employment-label',
        type: 'symbol',
        source: 'employment',
        layout: { 'text-field': ['get', 'name'], 'text-size': 12, 'text-offset': [0, 1.3], 'text-anchor': 'top', 'text-font': ['Open Sans Bold'] },
        paint: { 'text-color': C.sealText, 'text-halo-color': C.paper, 'text-halo-width': 1.6 },
      })

      const popup = new maplibregl.Popup({ closeButton: true, maxWidth: '260px' })
      m.on('click', 'stations', (e: maplibregl.MapLayerMouseEvent) => {
        const p = e.features?.[0]?.properties as { nom_est: string; num_est: string; ub_est: string }
        popup
          .setLngLat(e.lngLat)
          .setHTML(`<strong>${p.nom_est}</strong><br/><span style="color:${C.muted}">TransMilenio trunk station, code ${p.num_est}${p.ub_est ? `, ${p.ub_est}` : ''}</span>`)
          .addTo(m)
      })
      m.on('click', 'trunk', (e: maplibregl.MapLayerMouseEvent) => {
        if (m.queryRenderedFeatures(e.point, { layers: ['stations'] }).length) return
        const p = e.features?.[0]?.properties as { nom_tronc: string; nom_traz: string; ori_traz: string; fin_traz: string; le_troncal: string }
        popup
          .setLngLat(e.lngLat)
          .setHTML(`<strong>Troncal ${p.nom_tronc} (${p.le_troncal})</strong><br/><span style="color:${C.muted}">${p.nom_traz}: ${p.ori_traz} to ${p.fin_traz}</span>`)
          .addTo(m)
      })
      m.on('click', 'employment', (e: maplibregl.MapLayerMouseEvent) => {
        const p = e.features?.[0]?.properties as { name: string }
        popup.setLngLat(e.lngLat).setHTML(`<strong>${p.name}</strong><br/><span style="color:${C.muted}">Approximate reference point, not from an employment dataset</span>`).addTo(m)
      })
      for (const id of ['stations', 'trunk', 'employment']) {
        m.on('mouseenter', id, () => (m.getCanvas().style.cursor = 'pointer'))
        m.on('mouseleave', id, () => (m.getCanvas().style.cursor = ''))
      }
      setReady(true)
    })
    return () => {
      m.remove()
      map.current = null
    }
  }, [])

  // Observe scroll steps
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-map-step]')
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setStep(Number((e.target as HTMLElement).dataset.mapStep))),
      { rootMargin: '-45% 0px -45% 0px' },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  // Apply step → visible layers and camera
  useEffect(() => {
    setVisible(new Set(steps[step].layers))
    const m = map.current
    if (!m || !ready) return
    const v = steps[step].view
    if (reduce) m.jumpTo(v)
    else m.flyTo({ ...v, duration: 1600, essential: false })
  }, [step, ready, reduce, steps])

  // Apply visibility
  useEffect(() => {
    const m = map.current
    if (!m || !ready) return
    const groups: Record<LayerKey, string[]> = {
      trunk: ['trunk', 'trunk-casing'],
      stations: ['stations'],
      sitp: ['sitp-fill', 'sitp-line', 'sitp-label'],
      cable: ['cable'],
      employment: ['employment', 'employment-label'],
      scenario: ['scenario'],
    }
    ;(Object.keys(groups) as LayerKey[]).forEach((k) =>
      groups[k].forEach((id) => m.getLayer(id) && m.setLayoutProperty(id, 'visibility', visible.has(k) ? 'visible' : 'none')),
    )
  }, [visible, ready])

  const toggle = (k: LayerKey) =>
    setVisible((prev) => {
      const n = new Set(prev)
      if (n.has(k)) n.delete(k)
      else n.add(k)
      return n
    })

  return (
    <Section id="fragmentation" surface="well">
      <ChapterHeader
        id="fragmentation"
        split
        title="Bogotá’s fragmented transportation system"
        lede="Formal BRT and zonal buses, informal minibuses and collective taxis, and employer-operated shuttles each plan, operate and finance their services separately."
      />

      <div className="relative grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        {/* Sticky map (right on desktop, top on mobile) */}
        <div className="print-static sticky top-16 z-10 order-first h-[46vh] lg:order-last lg:h-[calc(100vh-6rem)]">
          <div className="relative h-full overflow-hidden border border-rule bg-paper-3">
            <div className="absolute inset-0">
            <div
              ref={mapEl}
              className="h-full w-full"
              role="region"
              aria-label="Interactive map of Bogotá showing TransMilenio corridors, stations, SITP zones and, in later steps, approximate employment districts and hypothetical feeder links. The text alongside describes each view."
            />
            </div>
            {failed && (
              <div className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-muted">
                The interactive basemap could not load. All information in this chapter is described in the text.
              </div>
            )}
            <details open={typeof window === 'undefined' || window.innerWidth >= 768} className="no-print group absolute top-2 left-2 max-w-[calc(100%-4rem)] bg-paper/95 p-3 text-[0.8125rem] shadow-[0_1px_2px_var(--color-shadow)] md:max-w-xs">
              <summary className="cursor-pointer text-[0.875rem] font-semibold text-ink select-none">Map layers</summary>
              <ul className="mt-2 space-y-1.5">
                {(Object.keys(layerMeta) as LayerKey[]).map((k) => (
                  <li key={k}>
                    <label className="flex cursor-pointer items-center gap-2">
                      <input type="checkbox" checked={visible.has(k)} onChange={() => toggle(k)} className="accent-field" />
                      <span aria-hidden className={`inline-block w-4 shrink-0 ${layerMeta[k].swatch}`} />
                      <span className="leading-tight">
                        {layerMeta[k].label}
                        <span className="hidden text-[0.75rem] text-muted md:block">{layerMeta[k].status}</span>
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>

        {/* Scrolling narrative */}
        <ol className="relative z-20 space-y-[45vh] pt-4 pb-[30vh] lg:space-y-[55vh] lg:pt-[20vh]">
          {steps.map((s, i) => (
            <li
              key={s.title}
              data-map-step={i}
              aria-current={step === i ? 'step' : undefined}
              className={`border bg-paper p-6 transition-colors duration-200 md:p-8 ${step === i ? 'border-ink' : 'border-rule'}`}
            >
              <div className="flex items-center gap-3">
                <span className="tabular text-sm text-muted">
                  {i + 1}/{steps.length}
                </span>
                <StatusTag s={s.tag} />
              </div>
              <h3 className="text-title mt-3">{s.title}</h3>
              <div className="mt-3 font-serif text-[1.07rem] leading-relaxed">{s.body}</div>
              {i === steps.length - 1 && nearest.length > 0 && (
                <table className="mt-4 w-full text-left text-sm">
                  <caption className="sr-only">Nearest TransMilenio trunk station to each approximate employment district</caption>
                  <thead className="text-xs text-muted">
                    <tr>
                      <th className="py-1 font-semibold">Employment district</th>
                      <th className="py-1 font-semibold">Nearest station</th>
                      <th className="py-1 text-right font-semibold">km</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nearest.map((n) => (
                      <tr key={n.cluster} className="border-t border-rule">
                        <td className="py-1.5 pr-2">{n.cluster}</td>
                        <td className="py-1.5 pr-2">{n.station}</td>
                        <td className="tabular py-1.5 text-right">{n.km.toFixed(1)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </li>
          ))}
        </ol>
      </div>

      <div className="max-w-3xl">
        <SourceNote title="Map data, definitions and limitations">
          <p>
            <strong>Formal transit</strong> (solid lines, points and shaded zones): TransMilenio S.A. open data: trunk alignments (22 features), trunk
            stations (152), TransMiCable (3 segments) and SITP zones (9 polygons), downloaded 6 December 2026 as published <Cite id="tmData" />. SITP
            zonal routes are not drawn individually to keep the map readable.
          </p>
          <p>
            <strong>Informal transport</strong>: discussed in text only, with no verified open spatial data. <strong>Employer shuttles</strong>: not mapped;
            route data are held privately by employers.
          </p>
          <p>
            <strong>Employment districts</strong>: approximate points placed by hand at commonly cited business districts; flagged for review against
            an employment dataset (e.g., the Encuesta de Movilidad or DANE). <strong>Feeder links</strong>: straight lines to the nearest station,
            computed in the browser; hypothetical.
          </p>
          <p>
            Basemap © OpenStreetMap contributors, © CARTO <Cite id="osm" />.
          </p>
        </SourceNote>
      </div>
    </Section>
  )
}
