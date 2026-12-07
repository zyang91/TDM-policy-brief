import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { stages } from '../data/content'
import { ChapterHeader, Section, StatusTag } from './ui'

export function Partnership() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const s = stages[active]

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const n = (active + step + stages.length) % stages.length
    setActive(n)
    document.getElementById(`stage-tab-${n}`)?.focus()
  }

  return (
    <Section id="partnership" surface="field">
      <div className="[&_header_p]:text-field-muted">
        <ChapterHeader
          id="partnership"
          split
          title="An Integrated Employer-Public Transit Partnership"
          lede="Four linked components connect employer TDM programs with the public network. Select a stage to see how it would work, who is involved and what stands in the way."
        />
      </div>

      <p className="mb-8 flex flex-wrap items-center gap-3 text-[0.9375rem] text-field-muted">
        <StatusTag s="proposed" />
        The whole framework is a proposal. Each stage also shows the arrangement that exists today.
      </p>

      {/* The four stages, in order */}
      <ol role="tablist" aria-label="Partnership stages" onKeyDown={onKey} className="grid gap-px md:grid-cols-4 md:gap-8">
        {stages.map((st, i) => {
          const on = i === active
          return (
            <li key={st.key} role="presentation" className="min-w-0">
              <button
                id={`stage-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls="stage-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={`block h-full w-full border-t-4 pt-4 pb-6 text-left transition-colors duration-200 ${
                  on ? 'border-seal text-field-ink' : 'border-field-ink/25 text-field-muted hover:border-field-ink/60 hover:text-field-ink'
                }`}
              >
                <span className="tabular block font-serif text-[2.5rem] leading-none font-medium">{st.n}</span>
                <span className="mt-4 block font-serif text-[1.375rem] leading-snug font-medium">{st.title}</span>
                <span className="mt-2 block text-[0.9375rem] leading-snug opacity-85">{st.summary}</span>
              </button>
            </li>
          )
        })}
      </ol>
      <p className="mt-2 hidden text-[0.875rem] text-field-muted md:block">
        Infrastructure reinvested at stage 4 improves the shared network of stage 1, if verified savings materialise.
      </p>

      {/* Detail */}
      <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${active}`} tabIndex={0} className="mt-10 bg-paper text-ink">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={s.key}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="grid lg:grid-cols-12"
          >
            <div className="p-6 md:p-10 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-title">
                  Stage {s.n}: {s.title}
                </h3>
              </div>
              <h4 className="mt-8 font-sans text-[0.9375rem] font-semibold text-muted">How it would operate</h4>
              <ul className="mt-3 space-y-3 font-serif text-[1.125rem] leading-relaxed">
                {s.operations.map((o) => (
                  <li key={o} className="border-t border-rule pt-3 first:border-t-0 first:pt-0">
                    {o}
                  </li>
                ))}
              </ul>
              <div className="mt-8 bg-paper-2 p-5">
                <p className="text-[0.9375rem] leading-relaxed">
                  <strong className="font-semibold text-field">What exists today. </strong>
                  {s.existing}
                </p>
              </div>
            </div>
            <dl className="border-t border-rule p-6 md:p-10 lg:col-span-5 lg:border-t-0 lg:border-l">
              <dt className="text-[0.9375rem] font-semibold text-muted">Stakeholders</dt>
              <dd className="m-0 mt-2 leading-relaxed">{s.stakeholders.join('; ')}</dd>
              <dt className="mt-8 border-t border-rule pt-6 text-[0.9375rem] font-semibold text-hazard">Challenges</dt>
              <dd className="m-0 mt-2">
                <ul className="space-y-2 leading-snug">
                  {s.challenges.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </dd>
              <dt className="mt-8 border-t border-rule pt-6 text-[0.9375rem] font-semibold text-evidence">Expected benefits, not yet demonstrated</dt>
              <dd className="m-0 mt-2">
                <ul className="space-y-2 leading-snug">
                  {s.benefits.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </dd>
            </dl>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Print: every stage in full */}
      <div className="hidden print:block">
        {stages.map((st) => (
          <div key={st.key} className="mt-4">
            <p className="font-semibold">
              Stage {st.n}: {st.title}
            </p>
            <ul className="list-disc pl-5 text-sm">
              {st.operations.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
