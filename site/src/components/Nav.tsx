import { ChevronDown, ChevronLeft, ChevronRight, Printer } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { chapters } from '../data/content'

/**
 * Running head: the wordmark, where the reader is ("Chapter 4 of 10, Evidence"),
 * previous/next, and a Contents menu that names every chapter. A thin bar
 * under it shows reading progress.
 */
export function Nav() {
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState<string>('introduction')
  const [open, setOpen] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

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

  // Close the contents menu on Escape or a click outside it
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onClick = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node) && !buttonRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [open])

  const index = chapters.findIndex((c) => c.id === active)
  const current = chapters[index]
  const prev = chapters[index - 1]
  const next = chapters[index + 1]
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
      <div className="container flex h-16 items-center gap-4 md:gap-8">
        <a href="#introduction" aria-label="Bogotá TDM policy brief, back to the start" className="shrink-0 font-serif text-[1.1875rem] font-medium tracking-[-0.01em]">
          Bogotá TDM brief
        </a>

        {/* Where the reader is */}
        <p className={`hidden min-w-0 items-baseline gap-2 truncate text-[0.9375rem] md:flex ${pastHero ? '' : 'invisible'}`} aria-live="polite">
          <span className="shrink-0 opacity-70">
            Chapter {current.n} of {chapters.length}
          </span>
          <span className="truncate font-semibold">{current.short}</span>
        </p>

        <div className="ml-auto flex items-center gap-1 md:gap-2">
          <a
            href={prev ? `#${prev.id}` : undefined}
            aria-label={prev ? `Previous chapter: ${prev.short}` : 'No previous chapter'}
            aria-disabled={!prev}
            className={`hidden size-10 items-center justify-center rounded-[2px] md:inline-flex ${prev ? 'hover:bg-ink/5' : 'pointer-events-none opacity-30'}`}
          >
            <ChevronLeft aria-hidden className="size-5" />
          </a>
          <a
            href={next ? `#${next.id}` : undefined}
            aria-label={next ? `Next chapter: ${next.short}` : 'No next chapter'}
            aria-disabled={!next}
            className={`hidden size-10 items-center justify-center rounded-[2px] md:inline-flex ${next ? 'hover:bg-ink/5' : 'pointer-events-none opacity-30'}`}
          >
            <ChevronRight aria-hidden className="size-5" />
          </a>

          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls="contents-menu"
            onClick={() => setOpen((o) => !o)}
            className={`inline-flex min-h-10 items-center gap-1.5 rounded-[2px] border px-3 text-[0.9375rem] font-medium whitespace-nowrap ${
              solid ? 'border-rule hover:border-ink' : 'border-field-ink/40 hover:border-field-ink'
            }`}
          >
            Contents
            <ChevronDown aria-hidden className={`size-4 ${open ? 'rotate-180' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            aria-label="Print or save as PDF"
            className="hidden min-h-10 items-center gap-2 px-2 text-[0.9375rem] whitespace-nowrap opacity-80 hover:opacity-100 md:inline-flex"
          >
            <Printer aria-hidden className="size-4" /> Print
          </button>
        </div>
      </div>

      {open && (
        <div ref={menuRef} id="contents-menu" className="border-t border-rule bg-paper text-ink shadow-[0_8px_24px_var(--color-shadow)]">
          <nav aria-label="Chapters" className="container py-6">
            <ol className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
              {chapters.map((c) => {
                const on = active === c.id
                return (
                  <li key={c.id} className="border-t border-rule">
                    <a
                      href={`#${c.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={on ? 'true' : undefined}
                      className={`flex gap-3 py-3 leading-snug hover:text-accent ${on ? 'font-semibold text-accent' : ''}`}
                    >
                      <span className="tabular w-5 shrink-0 text-muted">{c.n}</span>
                      {c.short}
                    </a>
                  </li>
                )
              })}
            </ol>
            <button type="button" onClick={() => window.print()} className="mt-4 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] text-accent md:hidden">
              <Printer aria-hidden className="size-4" /> Print or save as PDF
            </button>
          </nav>
        </div>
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
