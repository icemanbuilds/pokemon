import { AnimatePresence, motion } from 'framer-motion'
import { Compass, SearchX } from 'lucide-react'

import { GameCard } from '@/components/GameCard'
import { games as allGames, type Game } from '@/data/games'

interface CatalogueViewProps {
  games: Game[]
  onSelect: (game: Game) => void
  onReset: () => void
}

export function CatalogueView({ games, onSelect, onReset }: CatalogueViewProps) {
  return (
    <section aria-label="Game catalogue" className="mx-auto max-w-[1280px] px-5 pb-24 pt-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="max-w-xl">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--gold-line)]" />
            The shelf
          </p>
          <h2 className="mt-3 font-serif text-[clamp(1.9rem,4vw,2.7rem)] leading-[1.05] tracking-[-0.02em] text-[var(--ink)]">
            Every title worth the trip
          </h2>
          <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--ink-2)]">
            Gold is the mainline spine. Every other colour is a detour, and each card opens the
            full record: what it is, how big it is, and who it is for.
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 sm:items-end">
          <span className="sticker mb-1 gap-2 px-3 py-1.5 text-[10px]">
            <span className="size-1.5 rounded-full bg-[var(--gold-deep)]" />
            {`${games.length} of ${allGames.length} shown`}
          </span>
          <p className="hand rotate-[-1.5deg] text-[19px] leading-none text-[var(--berry)]/85">
            tap a card, we tell you the story
          </p>
        </div>
      </div>

      {games.length > 0 ? (
        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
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
          className="note-card mt-10 flex flex-col items-center justify-center px-6 py-16 text-center"
        >
          <span className="tape -top-2 left-1/2 -translate-x-1/2" aria-hidden="true" />
          <span className="grid size-12 place-items-center rounded-full border border-[rgba(27,36,51,0.16)] bg-[rgba(27,36,51,0.04)]">
            <SearchX className="size-5 text-[var(--ink-2)]" aria-hidden="true" />
          </span>
          <p className="hand mt-4 text-[22px] text-[var(--berry)]">nothing on this road</p>
          <h3 className="mt-1 font-serif text-2xl text-[var(--ink)]">No titles match that search</h3>
          <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-[var(--ink-2)]">
            Try a year, a region, a tag, or part of a title. Or drop the filters and wander the
            whole shelf.
          </p>
          <button
            type="button"
            onClick={onReset}
            className="group mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-b from-[#ffe3a4] to-[#f0b64b] px-4 py-2 text-[12.5px] font-semibold text-[#22180a] shadow-[0_12px_28px_-14px_rgba(240,182,75,0.9)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <Compass className="size-4" aria-hidden="true" />
            Clear filters
          </button>
        </motion.div>
      )}
    </section>
  )
}
