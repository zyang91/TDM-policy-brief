import { useEffect, useRef, useState } from 'react'

/**
 * Proportional flow (a small Sankey) for the scenario simulator.
 * Sources on the left: private contributions, the municipal match, and net
 * verified savings. Destinations on the right: the infrastructure pool and
 * the savings not reinvested. Ribbon thickness is proportional to money.
 * Pixel units, so labels stay at real size on any screen.
 */
interface Props {
  privateAmt: number
  publicAmt: number
  savings: number // positive net savings (0 if none)
  reinvested: number // part of savings sent to infrastructure
  fmt: (n: number) => string
}

const C = {
  private: 'var(--chart-private)',
  public: 'var(--chart-public)',
  savings: 'var(--chart-savings)',
}

export function FundingFlow({ privateAmt, publicAmt, savings, reinvested, fmt }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [W, setW] = useState(640)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(300, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const narrow = W < 520
  const labelW = narrow ? 106 : 176
  const barW = 12
  const H = 260
  const gap = 16
  const retained = Math.max(savings - reinvested, 0)
  const total = privateAmt + publicAmt + savings
  const usable = H - gap * 2
  const k = total > 0 ? usable / total : 0

  // Left stack
  const L = [
    { key: 'private', name: narrow ? 'Private' : 'Private contributions', v: privateAmt, color: C.private },
    { key: 'public', name: narrow ? 'Public match' : 'Municipal match', v: publicAmt, color: C.public },
    { key: 'savings', name: narrow ? 'Net savings' : 'Net verified savings', v: savings, color: C.savings },
  ]
  let y = 0
  const left = L.map((s) => {
    const h = s.v * k
    const o = { ...s, y, h }
    y += h + gap
    return o
  })
  // Right stack: pool (private, public, reinvested), then retained
  const pool = privateAmt + publicAmt + reinvested
  const rightX = W - labelW - barW
  const poolY = 0
  const poolH = pool * k
  const retY = poolH + gap * 2
  const retH = retained * k

  const ribbon = (x0: number, y0: number, x1: number, y1: number, h: number) => {
    const mx = (x0 + x1) / 2
    return `M${x0},${y0} C${mx},${y0} ${mx},${y1} ${x1},${y1} L${x1},${y1 + h} C${mx},${y1 + h} ${mx},${y0 + h} ${x0},${y0 + h} Z`
  }
  const x0 = labelW + barW
  const x1 = rightX

  // Ribbon geometry
  const rPriv = { y0: left[0].y, y1: poolY, h: privateAmt * k }
  const rPub = { y0: left[1].y, y1: poolY + privateAmt * k, h: publicAmt * k }
  const rReinv = { y0: left[2].y, y1: poolY + (privateAmt + publicAmt) * k, h: reinvested * k }
  const rKept = { y0: left[2].y + reinvested * k, y1: retY, h: retained * k }

  const text = (x: number, yy: number, anchor: 'start' | 'end', a: string, b: string) => (
    <text x={x} y={yy} textAnchor={anchor} fontFamily="var(--font-body)" fill="var(--color-ink)">
      <tspan x={x} fontSize={narrow ? 12.5 : 14}>
        {a}
      </tspan>
      <tspan x={x} dy={narrow ? 15 : 17} fontSize={narrow ? 13 : 15} fontWeight={700}>
        {b}
      </tspan>
    </text>
  )
  const mid = (yy: number, h: number) => Math.min(Math.max(yy + h / 2 - 4, 12), H - 18)
  // Keep the three left labels from colliding when a segment is thin
  const step = narrow ? 34 : 40
  const leftLabelY: number[] = []
  left.forEach((s, i) => {
    const want = mid(s.y, s.h)
    leftLabelY.push(i === 0 ? want : Math.max(want, leftLabelY[i - 1] + step))
  })
  for (let i = left.length - 1; i >= 0; i--) {
    const cap = i === left.length - 1 ? H - 18 : leftLabelY[i + 1] - step
    leftLabelY[i] = Math.min(leftLabelY[i], cap)
  }

  return (
    <div ref={ref} className="w-full">
      <svg width={W} height={H + 4} viewBox={`0 -2 ${W} ${H + 4}`} role="img" aria-label={`Funding flow. Private contributions ${fmt(privateAmt)}, municipal match ${fmt(publicAmt)} and ${fmt(reinvested)} of reinvested savings go to an infrastructure pool of ${fmt(pool)}. ${fmt(retained)} of net savings is not reinvested.`}>
        {/* ribbons */}
        {rPriv.h > 0 && <path d={ribbon(x0, rPriv.y0, x1, rPriv.y1, rPriv.h)} fill={C.private} opacity={0.45} />}
        {rPub.h > 0 && <path d={ribbon(x0, rPub.y0, x1, rPub.y1, rPub.h)} fill={C.public} opacity={0.4} />}
        {rReinv.h > 0 && <path d={ribbon(x0, rReinv.y0, x1, rReinv.y1, rReinv.h)} fill={C.savings} opacity={0.45} />}
        {rKept.h > 0 && <path d={ribbon(x0, rKept.y0, x1, rKept.y1, rKept.h)} fill="var(--chart-neutral)" opacity={0.7} />}

        {/* source bars and labels */}
        {left.map((s, i) => (
          <g key={s.key}>
            {s.h > 0 && <rect x={labelW} y={s.y} width={barW} height={Math.max(s.h, 1)} rx={2} fill={s.color} />}
            {text(labelW - 8, leftLabelY[i], 'end', s.name, s.v > 0 ? fmt(s.v) : 'None')}
          </g>
        ))}

        {/* destination bars and labels */}
        {poolH > 0 && (
          <g>
            <rect x={rightX} y={poolY} width={barW} height={poolH} rx={2} fill="var(--color-field)" />
            {text(rightX + barW + 8, mid(poolY, poolH), 'start', narrow ? 'Infra pool' : 'Infrastructure pool', fmt(pool))}
          </g>
        )}
        <g>
          {retH > 0 && <rect x={rightX} y={retY} width={barW} height={retH} rx={2} fill="var(--chart-neutral)" />}
          {savings > 0 && text(rightX + barW + 8, mid(retY, retH), 'start', narrow ? 'Kept' : 'Savings not reinvested', fmt(retained))}
        </g>
      </svg>
    </div>
  )
}
