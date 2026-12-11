import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Star } from 'lucide-react'

import { SpotlightCard } from '@/components/ui/spotlight-card'
import { branchById, type Game } from '@/data/games'
import { withAlpha } from '@/lib/color'
import { GameArt } from '@/lib/scene'
import { cn } from '@/lib/utils'

interface GameCardProps {
  game: Game
  index: number
  onSelect: (game: Game) => void
}

export function GameCard({ game, index, onSelect }: GameCardProps) {
  const branch = branchById[game.branch]
  const isMain = game.branch === 'main'
  const reducedMotion = useReducedMotion()

  const specs = [
    { label: 'Repack', value: game.repack },
    { label: 'Original', value: game.original },
    { label: 'Emulator', value: game.emu },
    { label: 'Language', value: game.langs },
  ]

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{
        duration: 0.42,
        ease: [0.16, 1, 0.3, 1],
        delay: reducedMotion ? 0 : Math.min(index * 0.045, 0.3),
      }}
      className="h-full"
    >
      <button
        type="button"
        onClick={() => onSelect(game)}
        className="group block h-full w-full rounded-[20px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#091120]"
        aria-label={`Open details for ${game.title}`}
      >
        <SpotlightCard
          className={cn(
            'note-card flex h-full flex-col',
            isMain ? 'card-main' : index % 2 === 0 ? 'note-tilt-a' : 'note-tilt-b'
          )}
          spotlightColor={withAlpha(branch.color, 0.2)}
        >
          <span className="tape -top-2 left-7 z-20" aria-hidden="true" />

          <div className="p-3.5 pb-0">
            <div className="art-frame">
              <GameArt game={game} />
              <div className="art-scrim" />

              <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-2 p-3">
                <span className="rounded-full border border-[rgba(255,250,238,0.5)] bg-[rgba(255,250,238,0.9)] px-2 py-1 font-mono text-[10px] tracking-[0.1em] text-[var(--ink)] shadow-sm">
                  {game.year}
                </span>

                <span
                  className="flex items-center gap-1.5 rounded-full border border-[rgba(255,250,238,0.5)] bg-[rgba(255,250,238,0.9)] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] shadow-sm"
                  style={{ color: branch.ink }}
                >
                  <span className="size-1 rounded-full" style={{ backgroundColor: branch.color }} />
                  {branch.short}
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-2 p-3">
                <span className="hand rotate-[-2deg] text-[15px] text-[#fff3d6] [text-shadow:0_1px_10px_rgba(4,10,20,0.8)]">
                  No. {String(index + 1).padStart(2, '0')}
                </span>
                <span className="max-w-[55%] truncate font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#fff3d6]/65">
                  {game.version}
                </span>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex flex-1 flex-col px-4 pb-4 pt-3 sm:px-5 sm:pb-5">
            <div className="flex items-start justify-between gap-3">
              <span className="label flex items-center gap-1.5">
                {isMain && <Star className="size-2.5 fill-[var(--gold-deep)] text-[var(--gold-deep)]" aria-hidden="true" />}
                {isMain ? 'Golden spine' : branch.label}
              </span>
              <span className="hand line-clamp-1 max-w-[58%] text-right text-[16px] leading-none text-[var(--berry)]">
                {game.quip}
              </span>
            </div>

            <h3 className="mt-1.5 font-serif text-[19px] font-medium leading-[1.12] tracking-[-0.015em] text-[var(--ink)] sm:text-[20.5px]">
              {game.title}
            </h3>
            <p className="mt-1.5 line-clamp-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[var(--ink-3)]">
              {game.tags.join(' · ')}
            </p>

            <dl className="mt-auto grid grid-cols-2 gap-1.5 pt-3.5">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-lg border border-[rgba(27,36,51,0.1)] bg-[rgba(27,36,51,0.035)] px-2.5 py-1.5"
                >
                  <dt className="label text-[8px]">{spec.label}</dt>
                  <dd className="mt-0.5 truncate font-mono text-[10.5px] text-[var(--ink-2)]" title={spec.value}>
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-3.5 flex items-center justify-between border-t border-dashed border-[rgba(27,36,51,0.18)] pt-2.5">
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--ink-3)]">
                {game.posted}
              </span>
              <span className="flex items-center gap-1 text-[11.5px] font-semibold text-[var(--ink)]">
                Open record
                <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </SpotlightCard>
      </button>
    </motion.div>
  )
}
