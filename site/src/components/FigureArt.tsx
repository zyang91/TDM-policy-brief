const artwork = {
  financing: { alt: 'Solid arrows connect fares and FET to transit operations. Dashed flows link proposed contributions and potential savings to feeder services and resilient infrastructure.' },
  research: { alt: 'Two illustrated scenes connect fleet and network reform with air quality and health, and TransMilenio expansion with most of the gain in job access.' },
  climate: { alt: 'A raised station, a street drain, a protected hillside walkway and a shaded stop illustrate candidate adaptations.' },
  partnership: { alt: 'An employer shuttle and a public bus converge on shared transit infrastructure and a street adapted for heavy rain.' },
  scenario: { alt: 'An illustrative transit stop with a canopy, planted drainage and an accessible walkway.' },
} as const

export function FigureArt({ name }: { name: keyof typeof artwork }) {
  return (
    <div className={`figure-art figure-art--${name}`}>
      <img src={`${import.meta.env.BASE_URL}images/figure-${name}.jpg`} alt={artwork[name].alt}
        loading="lazy" decoding="async" />
      <p>AI-generated illustration</p>
    </div>
  )
}
