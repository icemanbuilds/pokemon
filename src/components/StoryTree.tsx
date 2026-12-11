import { motion, useReducedMotion } from 'framer-motion'
import type { CSSProperties } from 'react'

import { branchById, branches, type Game } from '@/data/games'
import { GameArt } from '@/lib/scene'
import { cn } from '@/lib/utils'

const YEAR_START = 2018
const YEAR_END = 2026
const ROW = 104
const TOP = 64
const COLUMNS = [24, 47, 68, 86]
/** Extra horizontal offset right of the spine before a wire drops to its node. */
const RISER: Record<string, number> = { stray: 27, pokopia: 33 }
const FORK_OFFSET: Record<string, number> = { stray: 6, pokopia: 18 }

const years = Array.from({ length: YEAR_END - YEAR_START + 1 }, (_, index) => YEAR_START + index)
const yFor = (year: number) => TOP + (year - YEAR_START) * ROW

interface StoryTreeProps {
  games: Game[]
  isMatch: (game: Game) => boolean
  onSelect: (game: Game) => void
  spotlightId: string | null
}

export function StoryTree({ games, isMatch, onSelect, spotlightId }: StoryTreeProps) {
  const reducedMotion = useReducedMotion()
  const height = yFor(YEAR_END) + 96
  const mainGames = games
    .filter((game) => game.branch === 'main')
    .sort((a, b) => a.year - b.year)

  const yPct = (px: number) => (px / height) * 100
  const rX = 1.3
  const rY = (12 / height) * 100

  function wire(x0: number, y0: number, x1: number, y1: number, x2?: number) {
    const a = yPct(y0)
    const b = yPct(y1)
    if (y1 === y0) return `M ${x0} ${a} H ${x1}`
    if (x2 === undefined) {
      return `M ${x0} ${a} H ${x1 - rX} Q ${x1} ${a} ${x1} ${a + rY} V ${b}`
    }
    return `M ${x0} ${a} H ${x1 - rX} Q ${x1} ${a} ${x1} ${a + rY} V ${b - rY} Q ${x1} ${b} ${x1 + rX} ${b} H ${x2}`
  }

  const wires = branches
    .filter((item) => item.id !== 'main')
    .flatMap((item) => {
      const own = games.filter((game) => game.branch === item.id).sort((a, b) => a.year - b.year)
      if (own.length === 0) return []
      const x0 = COLUMNS[0]
      const target = COLUMNS[item.column]
      const y0 = yFor(item.forkYear) + (FORK_OFFSET[item.id] ?? 0)
      const yEnd = yFor(own[own.length - 1].year)
      const riser = RISER[item.id]
      const d = riser ? wire(x0, y0, riser, yEnd, target) : wire(x0, y0, target, yEnd)
      return [{ id: item.id, color: item.color, d }]
    })

  return (
    <section id="story-tree" aria-label="Story tree" className="mx-auto max-w-[1280px] px-5 pb-24 pt-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="max-w-xl">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--gold-line)]" />
            The story trail
          </p>
          <h2 className="mt-3 font-serif text-[clamp(1.9rem,4vw,2.7rem)] leading-[1.05] tracking-[-0.02em] text-[var(--ink)]">
            One spine, six branches
          </h2>
          <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--ink-2)]">
            The gold line is the mainline run from Kanto to Paldea. Every other colour leaves it at
            the year it forked. Select a stop to open the record.
          </p>
        </div>
        <p className="hand rotate-[-1.5deg] text-[19px] leading-none text-[var(--berry)]/85">
          follow the gold, or don't
        </p>
      </div>

      {/* Desktop map */}
      <div className="mt-8 hidden lg:block">
        <div className="tree-stage">
          <div className="map-head">
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-[var(--gold-deep)] shadow-[0_0_8px_rgba(240,182,75,0.8)]" />
              The route · {YEAR_START} to {YEAR_END}
            </span>
            <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {branches.map((item) => (
                <span key={item.id} className="flex items-center gap-1.5">
                  <span
                    className="size-1.5 rounded-full"
                    style={{ backgroundColor: item.color, boxShadow: `0 0 6px ${item.color}` }}
                  />
                  {item.short}
                </span>
              ))}
            </span>
            <span className="text-[var(--ink-3)]">Select a stop to open it</span>
          </div>

          <div className="overflow-x-auto px-6 pb-10 pt-5">
            <div className="tree-shell" style={{ height }}>
              <div className="tree-canvas" style={{ height }}>
                <svg className="wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  {wires.map((item) => (
                    <g key={item.id}>
                      <path
                        d={item.d}
                        fill="none"
                        stroke={item.color}
                        strokeWidth={7}
                        strokeOpacity={0.16}
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        d={item.d}
                        fill="none"
                        stroke={item.color}
                        strokeWidth={1.7}
                        strokeOpacity={0.9}
                        strokeLinecap="round"
                        strokeDasharray="7 5"
                        vectorEffect="non-scaling-stroke"
                      />
                    </g>
                  ))}
                </svg>

                {years.map((year) => {
                  const isMain = mainGames.some((game) => game.year === year)
                  return (
                    <div key={year}>
                      <span className={cn('tree-year', isMain && 'is-main')} style={{ top: yFor(year) }}>
                        {year}
                      </span>
                      <span className="tree-guide" style={{ top: yFor(year) }} />
                    </div>
                  )
                })}

                <div
                  className="spine"
                  style={{
                    left: `${COLUMNS[0]}%`,
                    top: yFor(mainGames[0].year) - 30,
                    height: yFor(mainGames[mainGames.length - 1].year) - yFor(mainGames[0].year) + 60,
                  }}
                />

                {games.map((game, index) => {
                  const item = branchById[game.branch]
                  const dimmed = !isMatch(game)
                  return (
                    <div
                      key={game.id}
                      className="tree-node"
                      style={{ left: `${COLUMNS[item.column]}%`, top: yFor(game.year) }}
                    >
                      <motion.div
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: dimmed ? 0.18 : 1, scale: 1 }}
                        transition={{
                          duration: 0.4,
                          ease: [0.16, 1, 0.3, 1],
                          delay: reducedMotion ? 0 : Math.min(index * 0.05, 0.3),
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => onSelect(game)}
                          title={game.title}
                          data-node-id={game.id}
                          style={{ '--branch': item.color } as CSSProperties}
                          className={cn(
                            'node-card',
                            game.branch === 'main' && 'is-main',
                            spotlightId === game.id && 'node-spot'
                          )}
                        >
                          <span className="node-thumb">
                            <GameArt game={game} />
                          </span>
                          <span className="min-w-0">
                            <span
                              className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.1em]"
                              style={{ color: item.ink }}
                            >
                              {game.year}
                              <span className="text-[rgba(27,36,51,0.3)]">/</span>
                              {item.short}
                            </span>
                            <span className="mt-1 line-clamp-2 block text-[11px] font-medium leading-[1.25] text-[var(--ink)] [text-wrap:balance]">
                              {game.title}
                            </span>
                          </span>
                        </button>
                      </motion.div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile branch stack */}
      <div className="mt-8 space-y-5 lg:hidden">
        {branches.map((item) => {
          const own = games.filter((game) => game.branch === item.id).sort((a, b) => a.year - b.year)
          if (own.length === 0) return null
          return (
            <div
              key={item.id}
              className="note-card p-4"
              style={{ '--branch': item.color } as CSSProperties}
            >
              <span className="tape -top-2 left-6" aria-hidden="true" />
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="flex items-center gap-2 font-serif text-[17px] font-medium text-[var(--ink)]">
                  <span
                    className="size-2 rounded-full"
                    style={{ backgroundColor: item.color, boxShadow: `0 0 8px ${item.color}` }}
                  />
                  {item.label}
                </h3>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ink-3)]">
                  {own.length} titles
                </span>
              </div>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--ink-2)]">
                {item.id === 'main'
                  ? `Starts the run in ${item.forkYear}. ${item.blurb}`
                  : `Forks from ${item.forkFrom} in ${item.forkYear}. ${item.blurb}`}
              </p>

              <div className={cn('branch-rail mt-3.5 space-y-2', item.id === 'main' && 'is-main')}>
                {own.map((game) => {
                  const dimmed = !isMatch(game)
                  return (
                    <button
                      key={game.id}
                      type="button"
                      onClick={() => onSelect(game)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-xl border border-[rgba(27,36,51,0.12)] bg-[rgba(255,251,240,0.5)] p-2.5 text-left transition-all',
                        game.branch === 'main' && 'border-[rgba(184,121,31,0.4)] bg-[rgba(240,182,75,0.1)]',
                        dimmed && 'opacity-30',
                        spotlightId === game.id && 'node-spot'
                      )}
                    >
                      <span className="node-thumb size-11">
                        <GameArt game={game} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em]"
                          style={{ color: item.ink }}
                        >
                          {game.year}
                          <span className="text-[rgba(27,36,51,0.3)]">/</span>
                          {item.short}
                        </span>
                        <span className="mt-0.5 block truncate text-[12.5px] font-semibold text-[var(--ink)]">
                          {game.title}
                        </span>
                        <span className="mt-0.5 block truncate font-mono text-[9.5px] text-[var(--ink-3)]">
                          {game.repack} · {game.emu}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
