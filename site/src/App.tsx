import { MotionConfig } from 'framer-motion'
import { lazy, Suspense } from 'react'
import { CaseStudies } from './components/CaseStudies'
import { Evidence } from './components/Evidence'
import { FieldPhotos } from './components/FieldPhotos'
import { Finance } from './components/Finance'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Partnership } from './components/Partnership'
import { Recommendations } from './components/Recommendations'
import { Simulator } from './components/Simulator'
import { Sources } from './components/Sources'
// MapLibre is large; load the map chapter as its own chunk.
const StoryMap = lazy(() => import('./components/StoryMap').then((m) => ({ default: m.StoryMap })))
import { Timeline } from './components/Timeline'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main id="main">
        <Hero />
        <FieldPhotos />
        <Suspense fallback={<section id="fragmentation" className="min-h-screen border-t border-rule bg-white" aria-busy="true" />}>
          <StoryMap />
        </Suspense>
        <Finance />
        <Evidence />
        <Partnership />
        <Simulator />
        <CaseStudies />
        <Recommendations />
        <Timeline />
        <Conclusion />
        <Sources />
      </main>
      <footer className="bg-paper-2">
        <div className="container grid gap-8 py-16 text-[0.9375rem] leading-relaxed text-ink-2 lg:grid-cols-12">
          <p className="font-serif text-[1.25rem] leading-snug text-ink lg:col-span-6">
            Integrate Employer Transportation Demand Management (TDM) Programs with Public Transportation in Bogotá, Colombia. An interactive policy
            brief.
          </p>
          <p className="lg:col-span-5 lg:col-start-8">
            Map data from TransMilenio S.A. open data. Basemap © OpenStreetMap contributors, © CARTO. Photographs from Wikimedia Commons, credited where
            they appear. Sources and verification notes are in chapter 10.
          </p>
        </div>
      </footer>
    </MotionConfig>
  )
}

function Conclusion() {
  return (
    <section aria-labelledby="conclusion-title" className="bg-field text-field-ink">
      <div className="container grid gap-10 py-[var(--section-gap-s)] lg:grid-cols-12 lg:gap-8">
        <h2 id="conclusion-title" className="text-section leading-[1.04] lg:col-span-5">
          From separate systems to one coordinated model
        </h2>
        <div className="space-y-5 font-serif text-[1.25rem] leading-relaxed text-field-ink/90 lg:col-span-6 lg:col-start-7">
          <p>
            Bogotá’s experience integrating traditional bus services shows why coordinated transportation planning matters. The continued presence of
            informal mobility and independently organised employer transport shows how hard it is to provide urban mobility through fragmented
            institutions.
          </p>
          <p>
            Rather than treating employer transportation and public transit as separate systems, Bogotá should explore a model that integrates service
            planning, governance, financing and infrastructure investment. An Integrated Employer-Public Transit Partnership could improve efficiency,
            mobilise private resources, and create room to reinvest in climate-resilient infrastructure.
          </p>
        </div>
      </div>
    </section>
  )
}
