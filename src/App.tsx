import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useMemo, useState } from 'react'

import { CatalogueView } from '@/components/CatalogueView'
import { GameDetail } from '@/components/GameDetail'
import { Hero } from '@/components/Hero'
import { StoryTree } from '@/components/StoryTree'
import { Toolbar, type BranchFilter, type SortKey, type ViewId } from '@/components/Toolbar'
import { branchById, branches, games, pokemonCount, yearSpan, type Game } from '@/data/games'

export default function App() {
  const [view, setView] = useState<ViewId>('catalogue')
  const [query, setQuery] = useState('')
  const [branch, setBranch] = useState<BranchFilter>('all')
  const [sort, setSort] = useState<SortKey>('new')
  const [selected, setSelected] = useState<Game | null>(null)
  const [spotlightId, setSpotlightId] = useState<string | null>(null)
  const reducedMotion = useReducedMotion()

  const normalized = query.trim().toLowerCase()

  const isMatch = useCallback(
    (game: Game) => {
      if (branch !== 'all' && game.branch !== branch) return false
      if (!normalized) return true
      const haystack = [
        game.title,
        String(game.year),
        game.tags.join(' '),
        game.emu,
        game.version,
        branchById[game.branch].label,
        game.story,
      ]
        .join(' ')
        .toLowerCase()
      return normalized.split(/\s+/).every((term) => haystack.includes(term))
    },
    [branch, normalized]
  )

  const visible = useMemo(() => {
    const list = games.filter(isMatch)
    return list.sort((a, b) => {
      switch (sort) {
        case 'old':
          return a.year - b.year || a.title.localeCompare(b.title)
        case 'az':
          return a.title.localeCompare(b.title)
        case 'small':
          return a.repackGB - b.repackGB
        default:
          return b.year - a.year || a.title.localeCompare(b.title)
      }
    })
  }, [isMatch, sort])

  useEffect(() => {
    if (!spotlightId) return
    const timer = window.setTimeout(() => setSpotlightId(null), 4200)
    return () => window.clearTimeout(timer)
  }, [spotlightId])

  const resetFilters = () => {
    setQuery('')
    setBranch('all')
  }

  const showInTree = (game: Game) => {
    setSelected(null)
    setView('story')
    setBranch('all')
    setSpotlightId(game.id)
    window.setTimeout(() => {
      document
        .querySelector(`[data-node-id="${game.id}"]`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 750)
  }

  return (
    <div className="relative min-h-screen">
      <div className="page-glow" data-view={view} aria-hidden="true" />

      <Hero onView={setView} />

      <Toolbar
        query={query}
        onQuery={setQuery}
        view={view}
        onView={setView}
        branch={branch}
        onBranch={setBranch}
        sort={sort}
        onSort={setSort}
      />

      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={view}
          id="archive-view"
          role="tabpanel"
          aria-label={view === 'catalogue' ? 'Catalogue view' : 'Story tree view'}
          initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reducedMotion ? 0 : -8 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          {view === 'catalogue' ? (
            <CatalogueView games={visible} onSelect={setSelected} onReset={resetFilters} />
          ) : (
            <StoryTree
              games={games}
              isMatch={isMatch}
              onSelect={setSelected}
              spotlightId={spotlightId}
            />
          )}
        </motion.main>
      </AnimatePresence>

      <footer className="page-footer">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--ink-3)]">
              PKMN / Field Guide
            </p>
            <p className="mt-2 max-w-md text-[11.5px] leading-relaxed text-[var(--ink-2)]">
              An unofficial fan index of {pokemonCount + 1} titles that shipped through the same
              Switch archive, plus one stray. Artwork is drawn in the browser; nothing is scraped
              and no downloads are hosted.
            </p>
            <p className="hand mt-3 rotate-[-1deg] text-[20px] leading-none text-[var(--berry)]">
              thanks for wandering
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-3)]">
            <span>{yearSpan[0]} to {yearSpan[1]}</span>
            <span>{branches.length} branches</span>
            <span>Built with React + EasyUI</span>
          </div>
        </div>
      </footer>

      {selected && (
        <GameDetail game={selected} onClose={() => setSelected(null)} onShowInTree={showInTree} />
      )}
    </div>
  )
}
