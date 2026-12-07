import { motion, useReducedMotion } from 'framer-motion'

const img = `${import.meta.env.BASE_URL}images/transmilenio-avenida-caracas.jpg`

/** Poster hero: the city's own busway, full bleed; the argument sits low and left on its calmest part. */
export function Hero() {
  const reduce = useReducedMotion()
  const settle = reduce ? {} : { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } }
  return (
    <section id="introduction" aria-labelledby="introduction-title" className="atlas-cover">
      <div className="cover-copy">
        <motion.div {...settle}>
          <h1 id="introduction-title" className="text-display leading-[1.02] font-medium">
            Connecting Bogotá
          </h1>
          <p className="text-lead mt-6 max-w-[40ch] leading-normal text-ink-2">
            A policy brief on integrating employer transportation demand management (TDM) with Bogotá’s public transit.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#fragmentation"
              className="inline-flex min-h-12 items-center rounded-[2px] bg-field px-5 font-semibold text-field-ink transition-colors duration-200 hover:bg-field-2"
            >
              Explore the transit map
            </a>
            <a href="#partnership" className="inline-flex min-h-12 items-center font-medium underline decoration-rule-strong underline-offset-4 hover:decoration-ink">
              Go to the proposal
            </a>
          </div>
        </motion.div>

      </div>

      <figure className="cover-photo">
        <img src={img} width={1800} height={1200} fetchPriority="high"
          alt="Red articulated TransMilenio buses on the dedicated busway of Avenida Caracas, Bogotá, seen from a rooftop." />
        <figcaption>          Avenida Caracas, March 2018. Photo by Mario Roberto Durán Ortiz,{' '}
          <a className="underline" href="https://commons.wikimedia.org/wiki/File:Ave._Caracas_TransMilenio_BOG_03_2018_8592.jpg">
            Wikimedia Commons
          </a>
          ,{' '}
          <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/">
            CC BY-SA 4.0
          </a>
          .
        </figcaption>
      </figure>
    </section>
  )
}
