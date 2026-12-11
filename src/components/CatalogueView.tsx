import { AnimatePresence, motion } from 'framer-motion'
import { SearchX } from 'lucide-react'

import { GameCard } from '@/components/GameCard'
import { Badge } from '@/components/ui/badge'
import { games as allGames, type Game } from '@/data/games'

interface CatalogueViewProps {
  games: Game[]
  onSelect: (game: Game) => void
  onReset: () => void
}

export function CatalogueView({ games, onSelect, onReset }: CatalogueViewProps) {
  return (
    <section aria-label="Game catalogue" className="mx-auto max-w-[1280px] px-6 pb-24 pt-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">The shelf</p>
          <h2 className="mt-2 font-serif text-[26px] leading-tight sm:text-3xl">
            Every title in the archive
          </h2>
          <p className="mt-2 max-w-lg text-[13px] leading-relaxed text-muted-foreground">
            Gold marks the mainline spine. Every other colour is a branch, and each card opens
            the full record.
          </p>
        </div>

        <Badge variant="soft" dot className="mb-1 gap-2 px-3 py-1.5 text-[11px]">
          {`${games.length} of ${allGames.length} shown`}
        </Badge>
      </div>

      {games.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {games.map((game, index) => (
              <GameCard key={game.id} game={game} index={index} onSelect={onSelect} />
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col items-center justify-center rounded-[20px] border border-dashed border-white/12 bg-white/[0.015] px-6 py-20 text-center"
        >
          <span className="grid size-12 place-items-center rounded-full border border-white/10 bg-white/[0.03]">
            <SearchX className="size-5 text-muted-foreground" aria-hidden="true" />
          </span>
          <h3 className="mt-5 font-serif text-xl">No titles match that search</h3>
          <p className="mt-2 max-w-sm text-[13px] text-muted-foreground">
            Try a year, a region, a tag, or part of a title.
          </p>
          <button
            type="button"
            onClick={onReset}
            className="mt-6 cursor-pointer rounded-full border border-[var(--gold-line)] bg-[rgba(246,199,106,0.1)] px-4 py-2 text-[12px] font-medium text-[var(--gold-bright)] transition-colors hover:bg-[rgba(246,199,106,0.18)]"
          >
            Clear filters
          </button>
        </motion.div>
      )}
    </section>
  )
}
