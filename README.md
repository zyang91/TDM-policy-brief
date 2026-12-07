# Integrate Employer TDM Programs with Public Transportation in Bogotá — Interactive Policy StoryMap

A scroll-driven, research-based StoryMap built from the policy brief
`policy-brief.docx` (the authoritative source for the argument).

**Stack:** React 19 + TypeScript · Vite · Tailwind CSS v4 (mapped onto Hallmark tokens in `site/src/styles/tokens.css`) · MapLibre GL JS ·
hand-built SVG charts · Framer Motion · Lucide icons. Fully static — no backend, keys or paid APIs.

## Run locally

Requires Node.js 20 or newer.

```bash
cd site
npm install
npm run dev        # http://localhost:5173
```

Production build and local check of the built site:

```bash
cd site
npm run build      # outputs site/dist
npm run preview
```

## Deploy

The build uses relative asset paths (`base: './'`), so `site/dist` works on any static host,
including a GitHub Pages project sub-path.

- **GitHub Pages:** `.github/workflows/deploy.yml` builds and publishes on every push to `main`.
  In the repository, open *Settings → Pages* and set *Source* to **GitHub Actions** once.
- **Netlify:** base directory `site`, build command `npm run build`, publish directory `site/dist`.
- **Vercel:** root directory `site`, framework preset *Vite* (defaults are correct).

## Project structure

```
site/
  public/
    data/        TransMilenio open-data GeoJSON layers + provenance README
    images/      Field photographs and generated illustrations (credited on the page)
  src/
    data/
      sources.ts   Bibliography with per-source verification status
      content.ts   Chapter content: indicators, stages, recommendations, timeline
    components/    One component per chapter + shared UI (ui.tsx)
```

## Chapters

1 Introduction · 2 Bogotá transit map · 3 Transit finance ·
4 Evidence (an indicator panel, figures 2 and 3) · 5 Partnership framework (interactive four-stage diagram) ·
6 Financing scenario simulator · 7 Case studies · 8 Recommendations · 9 Timeline ·
Conclusion · 10 Sources & methodology. Every claim carries a label: *existing policy*,
*documented outcome*, *empirical research*, *policy target*, *proposed reform* or *hypothetical scenario*.

## Review: data accuracy and citations (checked 6 December 2026)

**Verified against the original source**
- 45 PIMS, 26 events/activities, 1,300+ attendees (2025) — SDM *Informe evaluativo… vigencia 2025*, p. 104.
- FET transfers of COP 3,133,588,134,019 in the 2025 reporting period — same report, p. 19. (Added; the only budget figure shown.)
- "Cerca de 600" Red Muévete Mejor organisations — SDM news release, 27 Nov 2026.
- 77% sustainable-mode target for 2035; 80% SITP financial-sustainability goal — SDM *Plan de movilidad sostenible y segura*.
- Rodríguez et al. (2017) findings — abstract via Crossref.
- Map layers — TransMilenio S.A. open data; photos — Wikimedia Commons licence metadata.

**Flagged for the author's review** (shown as such on the site)
- Bonilla (2025): DOI confirmed, but the abstract could not be retrieved; confirm the pollutant behind "21 μg/m³" and the study period.
- OECD (2026) bikeshare case: page blocks automated access; €8.5 M and 300 stations not independently confirmed.
- Secretaría Distrital de Ambiente (2023): page unreachable (TLS error); hazard list taken from the brief.
- SDM (2023a) PIMS guide: URL in the brief returns 404.
- Emery Go-Round 543,334 trips / ~$5.02 per trip: the brief cites an ETMA 2025 report that is missing from its bibliography.
- The SDM release of 27 Nov 2026 also cites a 74% sustainable-mode target for 2027, alongside the Plan's 77% for 2035.
- Brief text: Current Policy section attributes the 45 PIMS to a "2026 evaluation report" while the research section calls it the "2025 investment evaluation report" — it is the 2026-published report covering 2025.

**Deliberately not shown (no verified data):** fare revenue and capital budget amounts, informal-transport routes,
employer shuttle routes, climate-hazard map layers. Employment districts on the map are approximate, hand-placed
reference points; the dashed feeder links are computed straight lines to the nearest station and are labelled hypothetical.
The simulator's defaults are illustrative, not fiscal data.

## Figures

Five numbered figures, each with a title, the visual, a one-line takeaway and a collapsible source note:
1. Who pays for what (generated funding-flow illustration; existing solid, proposed dashed; the FET stays in operations).
2. What the research attributes to each reform (Bonilla 2025 joint estimate; Rodríguez et al. 2017 access findings).
3. Climate hazards against transit assets (a conceptual matrix, not a risk score).
4. How the partnership would work (employer and public inputs, four interactive stages and a conditional feedback path).
5. Where the money would go (a proportional flow driven by the simulator's hypothetical inputs).

Figure artwork was generated with ImageGen. The on-page text gives the policy relationships and qualifications; the risk matrix, stage controls, and simulator calculations remain live.

Chart colours (`--chart-public`, `--chart-private`, `--chart-savings` in `tokens.css`) were checked with a colour-vision validator.

## Review: accessibility and responsiveness

- Semantic landmarks, skip link, one `h1`, chapter `h2`s, labelled sections; keyboard-operable tabs (arrow keys in the
  partnership diagram), visible gold focus ring.
- Charts have text alternatives (`aria-describedby` / `role="img"` labels); every figure has units, period, source and a
  "Reading" interpretation; source notes are collapsible.
- `prefers-reduced-motion` disables reveal animations, map fly-to and smooth scrolling.
- The map fills the viewport behind the desktop story panels. On mobile it pins above the text. Scroll or use the six scene buttons to change the camera and visible layers. Manual zoom is disabled.
- "Print brief" uses native printing; print CSS hides navigation and expands collapsible notes and all recommendations,
  stages and timeline years.
- The interactive map needs WebGL. The bundled transit geometries can render without the CARTO basemap. The story text remains available if WebGL is unavailable. The map chunk (~300 kB gzipped) is lazy-loaded.

## Credits

Hero photo: Mario Roberto Durán Ortiz, *Ave. Caracas TransMilenio BOG 03 2018 8592.jpg*, Wikimedia Commons, CC BY-SA 4.0.
Emery Go-Round photo: Pi.1415926535, Wikimedia Commons, CC BY-SA 3.0.
Opening photographs: [Peter Angritt, Calle 26, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_TransMilenio_Calle_26.JPG) and [Mussi Katz, TransMiCable, CC0](https://commons.wikimedia.org/wiki/File:Bogota_(52427948424).jpg).
Informal transport photograph: Laura Valentina Penagos-Ávila, Brisas del Volador, 17 July 2021, [Villar-Uribe et al., Territorios, figure 15](https://revistas.urosario.edu.co/index.php/territorios/article/view/12405), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).
Map data: TransMilenio S.A. open data. Basemap © OpenStreetMap contributors, © CARTO.

## Design system

Redesigned with the Hallmark skill (full redesign, editorial genre). The project palette (navy, transit blue, teal, gold) is
converted to OKLCH tokens in `site/src/styles/tokens.css` with named roles: navy field, transit-blue signal, teal
evidence, gold seal for proposals. Headings are set in Newsreader and text in Public Sans. Chapters open with rules,
bands or nothing at all (no small kicker labels), and the running head carries the chapter number.  The map's WebGL colours mirror the tokens in `site/src/data/mapPalette.ts`.
