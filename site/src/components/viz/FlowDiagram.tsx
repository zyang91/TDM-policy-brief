import { useEffect, useId, useRef, useState, type ReactNode } from 'react'

/**
 * A small node-and-arrow diagram in SVG.
 * - Existing flows are solid, proposed flows are dashed (status is also stated in each node).
 * - Hover or keyboard focus on a node fades everything not connected to it.
 * - Two layouts: a wide one, and a stacked one for narrow screens, so text is
 *   never scaled below a readable size.
 */
export type NodeKind = 'existing' | 'proposed' | 'outcome' | 'muted'
export type EdgeStatus = 'existing' | 'proposed'

export interface FlowNode {
  id: string
  title: string
  sub?: ReactNode
  kind: NodeKind
}
export interface FlowEdge {
  id: string
  from: string
  to: string
  status: EdgeStatus
  label?: string
  /** stroke width in px, used only where the weight carries meaning */
  weight?: number
}
interface Box {
  x: number
  y: number
  w: number
  h: number
}
export interface FlowLayout {
  width: number
  height: number
  dir: 'h' | 'v'
  pos: Record<string, Box>
  /** per-edge anchor offsets along the node side, and optional control points */
  routes?: Record<string, { fromOff?: number; toOff?: number; c1?: [number, number]; c2?: [number, number]; label?: [number, number]; anchor?: 'start' | 'middle' | 'end'; hideLabel?: boolean }>
  dividers?: { x1: number; y1: number; x2: number; y2: number }[]
  notes?: { x: number; y: number; text: string; anchor?: 'start' | 'middle' | 'end'; tone?: 'muted' | 'hazard'; weight?: number }[]
  groups?: { x: number; y: number; w: number; h: number; label: string }[]
}

const nodeStyle: Record<NodeKind, { fill: string; stroke: string; dash?: string; title: string }> = {
  existing: { fill: 'var(--color-paper)', stroke: 'var(--color-field)', title: 'var(--color-ink)' },
  proposed: { fill: 'var(--color-seal-soft)', stroke: 'var(--color-seal-ink)', dash: '5 4', title: 'var(--color-ink)' },
  outcome: { fill: 'var(--color-paper-2)', stroke: 'var(--color-rule-strong)', title: 'var(--color-ink)' },
  muted: { fill: 'var(--color-paper)', stroke: 'var(--color-muted)', dash: '2 3', title: 'var(--color-ink-2)' },
}
const edgeColor: Record<EdgeStatus, string> = { existing: 'var(--color-field)', proposed: 'var(--color-seal-ink)' }

function anchors(a: Box, b: Box, dir: 'h' | 'v', fromOff = 0, toOff = 0) {
  if (dir === 'h') return { x1: a.x + a.w, y1: a.y + a.h / 2 + fromOff, x2: b.x, y2: b.y + b.h / 2 + toOff }
  return { x1: a.x + a.w / 2 + fromOff, y1: a.y + a.h, x2: b.x + b.w / 2 + toOff, y2: b.y }
}

export function FlowDiagram({
  nodes,
  edges,
  wide,
  narrow,
  breakpoint = 640,
  label,
}: {
  nodes: FlowNode[]
  edges: FlowEdge[]
  wide: FlowLayout
  narrow: FlowLayout
  breakpoint?: number
  label: string
}) {
  const markerId = useId()
  const ref = useRef<HTMLDivElement>(null)
  const [isNarrow, setIsNarrow] = useState(false)
  const [focus, setFocus] = useState<string | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setIsNarrow(e.contentRect.width < breakpoint))
    ro.observe(el)
    return () => ro.disconnect()
  }, [breakpoint])

  const L = isNarrow ? narrow : wide
  const linked = (eid: FlowEdge) => !focus || eid.from === focus || eid.to === focus
  const nodeLinked = (id: string) => !focus || id === focus || edges.some((e) => (e.from === focus && e.to === id) || (e.to === focus && e.from === id))

  return (
    <div ref={ref} className="w-full">
      <svg viewBox={`0 0 ${L.width} ${L.height}`} className="block h-auto w-full max-w-full" role="group" aria-label={label} style={{ maxWidth: L.width * 1.25 }}>
        <defs>
          {(['existing', 'proposed'] as EdgeStatus[]).map((s) => (
            <marker key={s} id={`${markerId}-arrow-${s}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,1 L9,5 L0,9 z" fill={edgeColor[s]} />
            </marker>
          ))}
        </defs>

        {L.groups?.map((g) => (
          <g key={g.label}>
            <rect x={g.x} y={g.y} width={g.w} height={g.h} rx={4} fill="none" stroke="var(--color-muted)" strokeWidth={1} />
            <text x={g.x + 10} y={g.y - 7} fontSize={12.5} fill="var(--color-muted)" fontFamily="var(--font-body)">
              {g.label}
            </text>
          </g>
        ))}

        {L.dividers?.map((d, i) => (
          <line key={i} x1={d.x1} y1={d.y1} x2={d.x2} y2={d.y2} stroke="var(--color-rule)" strokeWidth={1} />
        ))}

        {edges.map((e) => {
          const a = L.pos[e.from]
          const b = L.pos[e.to]
          if (!a || !b) return null
          const r = L.routes?.[e.id] ?? {}
          const { x1, y1, x2, y2 } = anchors(a, b, L.dir, r.fromOff, r.toOff)
          const c1 = r.c1 ?? (L.dir === 'h' ? [x1 + (x2 - x1) / 2, y1] : [x1, y1 + (y2 - y1) / 2])
          const c2 = r.c2 ?? (L.dir === 'h' ? [x2 - (x2 - x1) / 2, y2] : [x2, y2 - (y2 - y1) / 2])
          const d = `M${x1},${y1} C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${L.dir === 'h' ? x2 - 3 : x2},${L.dir === 'h' ? y2 : y2 - 3}`
          // midpoint of the cubic for the label
          const mx = 0.125 * x1 + 0.375 * c1[0] + 0.375 * c2[0] + 0.125 * x2
          const my = 0.125 * y1 + 0.375 * c1[1] + 0.375 * c2[1] + 0.125 * y2
          const [lx, ly] = r.label ?? [mx, my - 8]
          const on = linked(e)
          return (
            <g key={e.id} style={{ opacity: on ? 1 : 0.15, transition: 'opacity 160ms' }}>
              <path
                d={d}
                fill="none"
                stroke={edgeColor[e.status]}
                strokeWidth={e.weight ?? 2}
                strokeDasharray={e.status === 'proposed' ? '7 5' : undefined}
                markerEnd={`url(#${markerId}-arrow-${e.status})`}
              />
              {e.label && !r.hideLabel && (
                <text
                  x={lx}
                  y={ly}
                  textAnchor={r.anchor ?? 'middle'}
                  fontSize={13}
                  fontFamily="var(--font-body)"
                  fontWeight={600}
                  fill="var(--color-ink)"
                  paintOrder="stroke"
                  stroke="var(--color-paper)"
                  strokeWidth={4}
                >
                  {e.label}
                </text>
              )}
            </g>
          )
        })}

        {L.notes?.map((n, i) => (
          <text
            key={i}
            x={n.x}
            y={n.y}
            textAnchor={n.anchor ?? 'start'}
            fontSize={12.5}
            fontWeight={n.weight ?? 400}
            fontFamily="var(--font-body)"
            fill={n.tone === 'hazard' ? 'var(--color-hazard)' : 'var(--color-muted)'}
          >
            {n.text}
          </text>
        ))}

        {nodes.map((n) => {
          const b = L.pos[n.id]
          if (!b) return null
          const st = nodeStyle[n.kind]
          return (
            <g
              key={n.id}
              tabIndex={0}
              role="img"
              aria-label={`${n.title}. ${n.kind === 'proposed' ? 'Proposed.' : n.kind === 'existing' ? 'Exists today.' : ''}`}
              onMouseEnter={() => setFocus(n.id)}
              onMouseLeave={() => setFocus(null)}
              onFocus={() => setFocus(n.id)}
              onBlur={() => setFocus(null)}
              style={{ opacity: nodeLinked(n.id) ? 1 : 0.35, transition: 'opacity 160ms', outline: 'none' }}
              className="cursor-default [&:focus-visible>rect]:stroke-[var(--color-focus)] [&:focus-visible>rect]:[stroke-width:3]"
            >
              <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={3} fill={st.fill} stroke={st.stroke} strokeWidth={1.5} strokeDasharray={st.dash} />
              <foreignObject x={b.x} y={b.y} width={b.w} height={b.h} style={{ pointerEvents: 'none' }}>
                <div className="flex h-full flex-col justify-center px-3 py-1.5 font-sans leading-tight" style={{ color: st.title }}>
                  <span className="text-[14px] font-semibold">{n.title}</span>
                  {n.sub && <span className="mt-0.5 text-[12.5px] text-ink-2">{n.sub}</span>}
                </div>
              </foreignObject>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

/** Shared legend for the flow diagrams: line style and box style both carry status. */
export function FlowLegend({ items = ['existing', 'proposed'] }: { items?: EdgeStatus[] }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.875rem] text-ink-2">
      {items.includes('existing') && (
        <li className="flex items-center gap-2">
          <svg aria-hidden width="34" height="10">
            <line x1="0" y1="5" x2="34" y2="5" stroke="var(--color-field)" strokeWidth="2" />
          </svg>
          Existing flow, documented
        </li>
      )}
      {items.includes('proposed') && (
        <li className="flex items-center gap-2">
          <svg aria-hidden width="34" height="10">
            <line x1="0" y1="5" x2="34" y2="5" stroke="var(--color-seal-ink)" strokeWidth="2" strokeDasharray="7 5" />
          </svg>
          Proposed flow, not in place
        </li>
      )}
    </ul>
  )
}
