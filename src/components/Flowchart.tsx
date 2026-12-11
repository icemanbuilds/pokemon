import { motion, useReducedMotion } from 'framer-motion'
import { useCallback, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'

import { chartEdges, ghostById, narrowLayout, wideLayout, type ChartEdge, type ChartLayout } from '@/data/chart'
import { Still } from '@/components/media/Still'
import { branchById, gameById, type BranchId, type Game } from '@/data/games'
import { frameUrl, media } from '@/data/media'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { GameArt } from '@/lib/scene'
import { cn } from '@/lib/utils'

interface Box {
  left: number
  right: number
  top: number
  bottom: number
  cx: number
  cy: number
}

interface FlowchartProps {
  focus: BranchId | null
  selectedId: string | null
  onSelect: (game: Game) => void
}

export const shortTitle = (title: string) => title.replace(/^Pokémon\s+/, '')

/** Builds a path through points with softly rounded corners. */
function rounded(points: Array<[number, number]>, radius = 12) {
  let d = `M ${points[0][0]} ${points[0][1]}`
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1]
    const [x, y] = points[i]
    const [nx, ny] = points[i + 1]
    const inLen = Math.hypot(x - px, y - py)
    const outLen = Math.hypot(nx - x, ny - y)
    const r = Math.min(radius, inLen / 2, outLen / 2)
    const ax = x - ((x - px) / inLen) * r
    const ay = y - ((y - py) / inLen) * r
    const bx = x + ((nx - x) / outLen) * r
    const by = y + ((ny - y) / outLen) * r
    d += ` L ${ax} ${ay} Q ${x} ${y} ${bx} ${by}`
  }
  const last = points[points.length - 1]
  return `${d} L ${last[0]} ${last[1]}`
}

function route(edge: ChartEdge, boxes: Record<string, Box>, layout: ChartLayout['place']) {
  const s = boxes[edge.from]
  const t = boxes[edge.to]
  if (!s || !t) return null
  const [sRow, sCol] = layout[edge.from]
  const [tRow, tCol] = layout[edge.to]

  if (sRow === tRow) return rounded([[s.right, s.cy], [t.left, t.cy]])

  if (sCol === tCol) {
    const blocked = Object.entries(layout).some(
      ([id, [row, col]]) => id !== edge.from && id !== edge.to && col === sCol && row > sRow && row < tRow
    )
    if (!blocked) return rounded([[s.cx, s.bottom], [t.cx, t.top]])
    const x = Math.max(s.right, t.right) + 14
    return rounded([[s.right, s.cy], [x, s.cy], [x, t.cy], [t.right, t.cy]])
  }

  // Drop out of the bottom of the source, then run across into the target.
  const siblings = chartEdges.filter((item) => {
    if (item.from !== edge.from) return false
    const [row, col] = layout[item.to]
    return row !== sRow && col !== sCol
  })
  const lane = Math.max(0, siblings.indexOf(edge))
  const x = s.right - 22 - lane * 14
  return rounded([[x, s.bottom], [x, t.cy], [t.left, t.cy]], 16)
}

export function Flowchart({ focus, selectedId, onSelect }: FlowchartProps) {
  const wide = useMediaQuery('(min-width: 900px)')
  const chart = wide ? wideLayout : narrowLayout
  const layout = chart.place
  const reducedMotion = useReducedMotion()
  const stageRef = useRef<HTMLDivElement>(null)
  const nodeRefs = useRef<Record<string, HTMLElement | null>>({})
  const [boxes, setBoxes] = useState<Record<string, Box>>({})
  const [size, setSize] = useState({ width: 0, height: 0 })

  const measure = useCallback(() => {
    const stage = stageRef.current
    if (!stage) return
    const origin = stage.getBoundingClientRect()
    const next: Record<string, Box> = {}
    for (const [id, node] of Object.entries(nodeRefs.current)) {
      if (!node) continue
      const rect = node.getBoundingClientRect()
      const left = rect.left - origin.left
      const top = rect.top - origin.top
      next[id] = {
        left,
        top,
        right: left + rect.width,
        bottom: top + rect.height,
        cx: left + rect.width / 2,
        cy: top + rect.height / 2,
      }
    }
    setBoxes(next)
    setSize({ width: origin.width, height: origin.height })
  }, [])

  useLayoutEffect(() => {
    measure()
    const observer = new ResizeObserver(measure)
    if (stageRef.current) observer.observe(stageRef.current)
    document.fonts?.ready.then(measure)
    return () => observer.disconnect()
  }, [measure, wide])

  const ids = Object.keys(layout)

  return (
    <div ref={stageRef} className={cn('chart', wide ? 'chart-wide' : 'chart-narrow')}>
      <svg className="chart-lines" width={size.width} height={size.height} aria-hidden="true">
        {chartEdges.map((edge) => {
          const d = route(edge, boxes, layout)
          if (!d) return null
          const branch = branchById[edge.branch]
          const dim = focus !== null && focus !== edge.branch
          return (
            <g key={`${edge.from}-${edge.to}-${wide}`} className={cn('chart-edge', dim && 'is-dim')}>
              <path d={d} stroke={branch.color} className="chart-edge-glow" />
              <motion.path
                d={d}
                stroke={branch.color}
                className={cn('chart-edge-line', edge.branch === 'stray' && 'is-dashed')}
                initial={reducedMotion ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
              />
            </g>
          )
        })}
      </svg>

      {wide &&
        chart.rows.map((year, row) =>
          chart.rows[row - 1] === year ? null : (
            <span key={year} className="chart-year" style={{ gridRow: row + 1 }}>
              {year}
            </span>
          )
        )}

      {ids.map((id, index) => {
        const [row, col] = layout[id]
        const ghost = ghostById[id]
        if (ghost) {
          return (
            <div
              key={id}
              ref={(node) => {
                nodeRefs.current[id] = node
              }}
              className={cn('node is-ghost', focus !== null && 'is-dim')}
              style={{ gridRow: row + 1, gridColumn: col + (wide ? 2 : 1) }}
            >
              <span className="node-thumb ghost-thumb" aria-hidden="true" />
              <span className="node-text">
                <span className="node-kicker">{wide ? 'Not in archive' : `${ghost.year} · Not here`}</span>
                <span className="node-title">{shortTitle(ghost.title)}</span>
                <span className="node-note">{ghost.kind}</span>
              </span>
            </div>
          )
        }
        const game = gameById[id]
        if (!game) return null
        const branch = branchById[game.branch]
        const dim = focus !== null && focus !== game.branch && !(focus !== 'main' && isForkPoint(id, focus))
        return (
          <motion.button
            key={id}
            ref={(node) => {
              nodeRefs.current[id] = node
            }}
            type="button"
            data-node-id={id}
            onClick={() => onSelect(game)}
            className={cn(
              'node',
              game.branch === 'main' && 'is-main',
              game.branch === 'stray' && 'is-stray',
              dim && 'is-dim',
              selectedId === id && 'is-selected'
            )}
            style={
              {
                gridRow: row + 1,
                gridColumn: col + (wide ? 2 : 1),
                '--branch': branch.color,
              } as CSSProperties
            }
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-5% 0px' }}
            transition={{ duration: 0.6, delay: reducedMotion ? 0 : (index % 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="node-thumb">
              {media[id] ? (
                <Still
                  src={frameUrl(media[id].stills, 2, false)}
                  fallback={frameUrl(media[id].stills, 2, false)}
                  alt=""
                  loading="lazy"
                />
              ) : (
                <GameArt game={game} />
              )}
            </span>
            <span className="node-text">
              <span className="node-kicker">
                {game.year} · {branch.short}
              </span>
              <span className="node-title">
                <span className="node-cursor" aria-hidden="true">
                  ▸
                </span>
                {shortTitle(game.title)}
              </span>
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}

/** The main-series game a branch leaves from stays lit when that branch is in focus. */
function isForkPoint(id: string, branch: BranchId) {
  return chartEdges.some((edge) => edge.from === id && edge.branch === branch)
}
