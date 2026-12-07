import { ExternalLink } from 'lucide-react'
import { sources, type CheckStatus } from '../data/sources'
import { statusLabel, type Status } from '../data/content'
import { ChapterHeader, Section, StatusTag } from './ui'

const checkStyle: Record<CheckStatus, { label: string; cls: string }> = {
  verified: { label: 'Verified', cls: 'text-evidence' },
  partial: { label: 'Partly verified', cls: 'text-accent' },
  review: { label: 'Flagged for review', cls: 'text-seal-ink' },
}

const statusMeaning: Record<Status, string> = {
  existing: 'A policy or program in force today.',
  outcome: 'A reported result of an existing program, with its year.',
  research: 'A finding from peer-reviewed research.',
  target: 'An official goal, not an achievement.',
  proposed: 'The brief’s recommendation; not adopted.',
  hypothetical: 'An illustrative scenario with assumed values.',
}

export function Sources() {
  const brief = sources.filter((s) => !s.addedBySite)
  const added = sources.filter((s) => s.addedBySite)
  return (
    <Section id="sources" opening="double">
      <ChapterHeader id="sources" title="Sources and methodology" />

      <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="space-y-12 text-[0.9375rem] leading-relaxed lg:col-span-5">
          <div>
            <h3 className="text-title">How to read the labels</h3>
            <dl className="mt-4">
              {(Object.keys(statusLabel) as Status[]).map((s) => (
                <div key={s} className="grid grid-cols-[11rem_minmax(0,1fr)] items-baseline gap-4 border-t border-rule py-3">
                  <dt>
                    <StatusTag s={s} />
                  </dt>
                  <dd className="m-0 text-muted">{statusMeaning[s]}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="text-title">Data sources and study years</h3>
            <p className="mt-3">
              Program figures come from the Secretaría Distrital de Movilidad’s investment evaluation for the 2025 reporting year (published February
              2026) and a November 2026 news release. Research findings come from Bonilla (2025) and Rodríguez et al. (2017). Map layers are TransMilenio
              S.A. open data downloaded on 6 December 2026. The Emery Go-Round figures refer to 2024.
            </p>
          </div>
          <div>
            <h3 className="text-title">Definitions</h3>
            <dl className="mt-3 space-y-2">
              {[
                ['TDM', 'Transportation Demand Management: strategies that shift how, when and whether people travel.'],
                ['PIMS', 'Planes Integrales de Movilidad Sostenible, organisational sustainable-mobility plans.'],
                ['SITP', 'Sistema Integrado de Transporte Público, integrating TransMilenio trunk and zonal bus services.'],
                ['FET', 'Fondo de Estabilización Tarifaria, covering the gap between operating costs and fare revenue.'],
                ['IEPTP', 'The proposed Integrated Employer-Public Transit Partnership.'],
              ].map(([t, d]) => (
                <div key={t} className="grid grid-cols-[4rem_minmax(0,1fr)] gap-3">
                  <dt className="font-semibold">{t}</dt>
                  <dd className="m-0">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="text-title">Limitations</h3>
            <ul className="mt-3 space-y-2">
              <li>Employer shuttle routes, ridership and costs are not public; none are mapped or estimated.</li>
              <li>No open spatial data on informal transport or climate-hazard zones was verified for this site.</li>
              <li>Employment districts on the map are approximate reference points.</li>
              <li>Only one budget figure (FET transfers, 2025) is quantified; fare revenue and capital budgets are not.</li>
              <li>The financing simulator uses illustrative assumptions and is not a fiscal forecast.</li>
              <li>Some sources could not be verified automatically and are flagged in the references.</li>
            </ul>
          </div>
          <p className="bg-paper-2 p-5">
            <strong className="font-semibold">Acknowledgment, from the brief. </strong>
            ChatGPT was used to translate Spanish-language materials into English. All content was written by the author.
          </p>
        </div>

        <div className="lg:col-span-7">
          <h3 className="text-title">References</h3>
          <p className="mt-2 text-[0.9375rem] text-muted">From the policy brief. Each entry notes what was checked when this site was built, 6 December 2026.</p>
          <ol className="mt-6 border-t border-ink">
            {brief.map((s) => (
              <Ref key={s.id} s={s} />
            ))}
          </ol>
          <h3 className="text-title mt-16">Data and images added for this website</h3>
          <ol className="mt-6 border-t border-ink">
            {added.map((s) => (
              <Ref key={s.id} s={s} />
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}

function Ref({ s }: { s: (typeof sources)[number] }) {
  const c = checkStyle[s.check]
  const shown = s.url.replace(/^https?:\/\//, '')
  return (
    <li id={`src-${s.id}`} className="scroll-mt-24 border-b border-rule py-4 target:bg-seal-soft">
      <p className="text-[0.9375rem] leading-relaxed">
        {s.authors} ({s.year}). <em>{s.title}</em>
        {s.container ? `. ${s.container}` : ''}.{' '}
        <a href={s.url} className="link inline-flex items-center gap-1 break-all">
          {shown.slice(0, 64)}
          {shown.length > 64 ? '…' : ''}
          <ExternalLink aria-hidden className="size-3 shrink-0" />
        </a>
      </p>
      <details className="mt-1.5 text-[0.875rem]">
        <summary className="cursor-pointer">
          <span className={`font-semibold ${c.cls}`}>{c.label}</span> <span className="text-muted">({s.kind.toLowerCase()})</span>
        </summary>
        <p className="mt-1.5 max-w-[70ch] leading-relaxed text-muted">{s.checkNote}</p>
      </details>
    </li>
  )
}
