import { motion, useReducedMotion } from 'framer-motion'

const img = `${import.meta.env.BASE_URL}images/transmilenio-avenida-caracas.jpg`

/** Poster hero: the city's own busway, full bleed; the argument sits low and left on its calmest part. */
export function Hero() {
  const reduce = useReducedMotion()
  const settle = reduce ? {} : { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } }
  return (
    <section id="introduction" aria-labelledby="introduction-title" className="relative isolate flex min-h-[100svh] flex-col bg-field-2 text-field-ink">
      <img
        src={img}
        width={1800}
        height={1200}
        fetchPriority="high"
        alt="Red articulated TransMilenio buses on the dedicated busway of Avenida Caracas, Bogotá, seen from a rooftop."
        className="no-print absolute inset-0 -z-10 h-full w-full object-cover object-[60%_40%]"
      />
      {/* One-hue scrim for legibility, heaviest under the text */}
      <div aria-hidden className="no-print absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--color-scrim)_0%,var(--color-scrim)_55%,var(--color-scrim-soft)_100%)]" />

      <div className="container mt-auto pt-32 pb-16 md:pb-20">
        <motion.div {...settle} className="max-w-[46rem]">
          <h1 id="introduction-title" className="text-display leading-[1.02] font-medium">
            Integrate employer TDM with Bogotá’s public transit
          </h1>
          <p className="text-lead mt-6 max-w-[40ch] leading-normal text-field-ink/90">
            Sharing services, governance and costs between employers and the city.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#finance"
              className="inline-flex min-h-12 items-center rounded-[2px] bg-seal px-6 font-semibold text-field-2 transition-colors duration-200 hover:bg-field-ink"
            >
              Read the brief
            </a>
            <a href="#partnership" className="inline-flex min-h-12 items-center font-medium underline decoration-field-ink/40 underline-offset-4 hover:decoration-field-ink">
              Go to the proposal
            </a>
          </div>
        </motion.div>

        <p className="mt-16 max-w-[60ch] text-[0.8125rem] leading-snug text-field-ink/70">
          Avenida Caracas, March 2018. Photo by Mario Roberto Durán Ortiz,{' '}
          <a className="underline" href="https://commons.wikimedia.org/wiki/File:Ave._Caracas_TransMilenio_BOG_03_2018_8592.jpg">
            Wikimedia Commons
          </a>
          ,{' '}
          <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/">
            CC BY-SA 4.0
          </a>
          .
        </p>
      </div>
    </section>
  )
}
