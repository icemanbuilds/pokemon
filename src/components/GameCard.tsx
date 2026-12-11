import { motion, useReducedMotion } from 'framer-motion'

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
        className="group block h-full w-full rounded-[20px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070a12]"
        aria-label={`Open details for ${game.title}`}
      >
        <SpotlightCard
          className={cn('flex h-full flex-col', isMain && 'card-main')}
          spotlightColor={withAlpha(branch.color, 0.13)}
        >
          {isMain && (
            <span className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent opacity-70" />
          )}

          <div className="art-frame">
            <GameArt game={game} />
            <div className="art-scrim" />

            <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-2 p-3.5">
              <span className="rounded-full border border-white/15 bg-black/40 px-2 py-1 font-mono text-[10px] tracking-[0.12em] text-white/90 backdrop-blur-sm">
                {game.year}
              </span>

              <span
                className="flex items-center gap-1.5 rounded-full border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] backdrop-blur-sm"
                style={{
                  borderColor: withAlpha(branch.color, 0.45),
                  color: branch.color,
                  backgroundColor: 'rgba(5, 8, 14, 0.55)',
                }}
              >
                <span
                  className="size-1 rounded-full"
                  style={{ backgroundColor: branch.color, boxShadow: `0 0 6px ${branch.color}` }}
                />
                {branch.short}
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-2 p-3.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/70">
                {game.version}
              </span>
              <span className="max-w-[45%] truncate font-mono text-[10px] text-white/45">{game.emu}</span>
            </div>
          </div>

          <div className="relative z-10 flex flex-1 flex-col p-4 sm:p-5">
            <h3 className="text-[15px] font-semibold leading-snug tracking-[-0.01em] text-foreground">
              {game.title}
            </h3>
            <p className="mt-1.5 line-clamp-1 text-[11.5px] text-muted-foreground">
              {game.tags.join(' · ')}
            </p>

            <dl className="mt-auto grid grid-cols-2 gap-1.5 pt-4">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5"
                >
                  <dt className="label text-[8px]">{spec.label}</dt>
                  <dd className="mt-0.5 truncate font-mono text-[11px] text-foreground/85" title={spec.value}>
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </SpotlightCard>
      </button>
    </motion.div>
  )
}
