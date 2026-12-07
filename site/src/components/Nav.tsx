import { Menu, Printer, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { chapters } from '../data/content'

/**
 * Running head: wordmark, chapter folios, print. Persistent chrome that also
 * carries the chapter number, so chapter heads need no kicker above them.
 */
export function Nav() {
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState<string>('introduction')
  const [open, setOpen] = useState(false)
  const [pastHero, setPastHero] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setProgress(max > 0 ? h.scrollTop / max : 0)
      setPastHero(h.scrollTop > window.innerHeight * 0.6)
      // Active chapter = last chapter whose top has passed 45% of the viewport.
      // Looked up on every scroll so lazily mounted sections are picked up.
      const line = window.innerHeight * 0.45
      let current: string = chapters[0].id
      for (const c of chapters) {
        const el = document.getElementById(c.id)
        if (el && el.getBoundingClientRect().top <= line) current = c.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const activeChapter = chapters.find((c) => c.id === active)
  const solid = pastHero || open

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-[300] transition-colors duration-200 ${
        solid ? 'border-b border-rule bg-paper text-ink' : 'border-b border-transparent bg-transparent text-field-ink'
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:bg-paper focus:px-3 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div className="container flex h-16 items-center gap-6">
        <a href="#introduction" aria-label="Bogotá TDM policy brief, back to the start" className="shrink-0 font-serif text-[1.1875rem] font-medium tracking-[-0.01em]">
          Bogotá TDM brief
        </a>

        <nav aria-label="Chapters" className="ml-auto hidden xl:block">
          <ol className="flex items-center text-[0.9375rem]">
            {chapters.map((c) => {
              const on = active === c.id
              return (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    title={c.short}
                    aria-current={on ? 'true' : undefined}
                    className={`relative block px-2 py-2 whitespace-nowrap transition-opacity duration-200 ${on ? '' : 'opacity-70 hover:opacity-100'}`}
                  >
                    <span className="tabular">{c.n}</span>
                    <span className="sr-only min-[1500px]:not-sr-only min-[1500px]:ml-1.5">{c.short}</span>
                    {on && (
                      <span aria-hidden className="ml-1.5 min-[1500px]:hidden">
                        {c.short}
                      </span>
                    )}
                    {on && <span aria-hidden className={`absolute inset-x-2 -bottom-px h-0.5 ${solid ? 'bg-accent' : 'bg-seal'}`} />}
                  </a>
                </li>
              )
            })}
          </ol>
        </nav>

        <span className="ml-auto truncate text-[0.9375rem] xl:hidden" aria-live="polite">
          {activeChapter && pastHero ? `${activeChapter.n}  ${activeChapter.short}` : ''}
        </span>

        <button
          type="button"
          onClick={() => window.print()}
          className="hidden shrink-0 items-center gap-2 py-2 text-[0.9375rem] whitespace-nowrap opacity-80 hover:opacity-100 md:inline-flex"
        >
          <Printer aria-hidden className="size-4" /> Print
        </button>

        <button
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close chapter menu' : 'Open chapter menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Chapters" className="border-t border-rule bg-paper xl:hidden">
          <ol className="container grid py-3 sm:grid-cols-2 sm:gap-x-8">
            {chapters.map((c) => (
              <li key={c.id} className="border-b border-rule last:border-b-0">
                <a
                  href={`#${c.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === c.id ? 'true' : undefined}
                  className={`flex gap-4 py-3 text-base ${active === c.id ? 'font-semibold text-accent' : ''}`}
                >
                  <span className="tabular w-5 text-muted">{c.n}</span>
                  {c.short}
                </a>
              </li>
            ))}
          </ol>
          <div className="container pb-4">
            <button type="button" onClick={() => window.print()} className="inline-flex min-h-11 items-center gap-2 text-base text-accent">
              <Printer aria-hidden className="size-4" /> Print or save as PDF
            </button>
          </div>
        </nav>
      )}

      <div
        className={`h-0.5 origin-left ${solid ? 'bg-accent' : 'bg-seal'}`}
        style={{ transform: `scaleX(${progress})` }}
        role="progressbar"
        aria-label="Reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      />
    </header>
  )
}
