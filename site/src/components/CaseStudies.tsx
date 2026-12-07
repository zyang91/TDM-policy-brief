import { ExternalLink } from 'lucide-react'
import { ChapterHeader, Cite, DataLimitation, Section, StatusTag } from './ui'

const emeryImg = `${import.meta.env.BASE_URL}images/emery-go-round-macarthur.jpg`

const adapt = [
  ['Shared networks', 'Fare-free feeder from employment areas to a regional rail station', 'Jointly financed feeders from employment districts to TransMilenio and SITP stations'],
  ['Shared governance', 'Nonprofit TMA with a board of local stakeholders coordinates operations', 'Partnership convened by the Secretaría Distrital de Movilidad with TransMilenio S.A. and employers'],
  ['Shared financing', 'Property-Based Business Improvement District assessment plus city support', 'Employer contributions from existing TDM budgets plus eligible public resources'],
  ['Open to the public', 'Service open to employees, residents and visitors', 'Selected services open to the public, subject to regulation and operating agreements'],
]

export function CaseStudies() {
  return (
    <Section id="cases" opening="hair">
      <ChapterHeader
        id="cases"
        title="Real-world policy case studies"
        lede="One precedent for employer-funded transit open to everyone, and one financing precedent from Bogotá itself."
      />

      {/* Emery Go-Round: split, photograph on the left */}
      <article className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <figure className="m-0 lg:col-span-5">
          <img
            src={emeryImg}
            width={1000}
            height={750}
            loading="lazy"
            alt="An Emery Go-Round shuttle bus at the MacArthur BART station in Oakland, California."
            className="aspect-[4/3] w-full rounded-[2px] object-cover"
          />
          <figcaption className="mt-3 text-[0.8125rem] leading-snug text-muted">
            Emery Go-Round at MacArthur BART, September 2019. Photo by Pi.1415926535,{' '}
            <a className="link" href="https://commons.wikimedia.org/wiki/File:Emery-Go-Round_bus_at_MacArthur_station,_September_2019.JPG">
              Wikimedia Commons
            </a>
            , CC BY-SA 3.0.
          </figcaption>
        </figure>

        <div className="lg:col-span-6 lg:col-start-7">
          <h3 className="text-section leading-[1.04]">Emery Go-Round, Emeryville, California</h3>
          <div className="prose-brief mt-6">
            <p>
              A fare-free shuttle linking commercial and employment areas in Emeryville with the MacArthur BART station. It is open to employees,
              residents and visitors, and run by the nonprofit Emeryville Transportation Management Association (ETMA).
            </p>
            <p>
              It is funded mainly through a Property-Based Business Improvement District (PBID), in which commercial property owners pay toward
              transport, with support from the City of Emeryville. ETMA coordinates operations under a board of local stakeholders.
            </p>
          </div>
          <dl className="mt-8 grid grid-cols-2 border-t border-ink">
            <div className="pt-4 pr-6">
              <dd className="tabular m-0 font-serif text-[clamp(2.25rem,2vw+1.25rem,3.25rem)] leading-none font-medium text-field">543,334</dd>
              <dt className="mt-2 text-[0.9375rem]">passenger trips in 2024</dt>
            </div>
            <div className="border-l border-rule pt-4 pl-6">
              <dd className="tabular m-0 font-serif text-[clamp(2.25rem,2vw+1.25rem,3.25rem)] leading-none font-medium text-field">$5.02</dd>
              <dt className="mt-2 text-[0.9375rem]">approximate operating cost per passenger trip, USD, 2024</dt>
            </div>
          </dl>
          <div className="mt-4 text-[0.8125rem] leading-snug text-muted">
            <StatusTag s="outcome" />
            <p className="mt-2">
              Source: ETMA 2025 operations report, as cited in the brief <Cite id="etma2025" />. Its full citation is missing from the brief’s
              bibliography.
            </p>
          </div>
        </div>
      </article>

      <div className="mt-[var(--section-gap-s)]">
        <h3 className="text-title">What could transfer to Bogotá</h3>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="text-[0.875rem] text-muted">
                <th scope="col" className="w-1/5 border-b border-ink pb-2 font-medium">Feature</th>
                <th scope="col" className="border-b border-ink pb-2 font-medium">
                  Emery Go-Round <StatusTag s="existing" className="ml-2" />
                </th>
                <th scope="col" className="border-b border-ink pb-2 font-medium">
                  Bogotá adaptation <StatusTag s="proposed" className="ml-2" />
                </th>
              </tr>
            </thead>
            <tbody>
              {adapt.map(([f, e, b]) => (
                <tr key={f} className="align-top">
                  <th scope="row" className="border-b border-rule py-4 pr-6 font-semibold text-field">
                    {f}
                  </th>
                  <td className="border-b border-rule py-4 pr-6 leading-snug">{e}</td>
                  <td className="border-b border-rule py-4 leading-snug">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-[68ch] font-serif text-[1.1875rem] leading-relaxed">
          More evaluation would be needed to establish whether integration in Bogotá could generate savings for climate-resilient infrastructure. No
          equivalent of a PBID assessment is assumed here.
        </p>
      </div>

      {/* Bogotá bikeshare PPP: a change of paper */}
      <article className="mt-[var(--section-gap-s)] grid gap-8 bg-paper-2 p-6 md:p-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h3 className="text-title">Bogotá’s public bikeshare partnership</h3>
          <p className="mt-2 text-[0.9375rem] text-muted">A financing precedent, OECD 2026</p>
          <dl className="mt-6 grid grid-cols-2 border-t border-ink">
            <div className="pt-4 pr-4">
              <dd className="tabular m-0 font-serif text-[2.25rem] leading-none font-medium text-field">€8.5M</dd>
              <dt className="mt-2 text-[0.9375rem]">private equity investment</dt>
            </div>
            <div className="border-l border-rule pt-4 pl-4">
              <dd className="tabular m-0 font-serif text-[2.25rem] leading-none font-medium text-field">300</dd>
              <dt className="mt-2 text-[0.9375rem]">stations</dt>
            </div>
          </dl>
        </div>
        <div className="space-y-4 leading-relaxed lg:col-span-7 lg:col-start-6">
          <p>
            The OECD blended-finance case study describes how the city brought private capital into an inclusive bikeshare system through a partnership
            between the government and a private operator, with public coordination and project preparation enabling the investment{' '}
            <Cite id="oecd2026" />.
          </p>
          <p className="font-semibold text-field">
            It shows Bogotá can structure a partnership that brings private capital into public mobility. It is not evidence that employer shuttles have
            been, or can be, integrated with the SITP.
          </p>
          <a
            href={'https://www.oecd.org/en/publications/blended-finance-case-studies_2fb90b9a-en/mobilising-private-capital-for-bogota-s-inclusive-ppp-bikeshare-system_701f4390-en.html'}
            className="link inline-flex items-center gap-1.5"
          >
            Read the OECD case study <ExternalLink aria-hidden className="size-3.5" />
          </a>
          <DataLimitation>
            The OECD page blocked automated checking. The €8.5 million and 300-station figures, the operator and the contract terms are flagged for the
            author to confirm against the original.
          </DataLimitation>
        </div>
      </article>
    </Section>
  )
}
