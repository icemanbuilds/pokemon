import { Dialog } from '@base-ui/react/dialog'
import { ArrowDownRight, ArrowUpLeft, X } from 'lucide-react'
import type { CSSProperties } from 'react'

import { shortTitle } from '@/components/Flowchart'
import { GameMedia } from '@/components/media/GameMedia'
import { Typewriter } from '@/components/world/Typewriter'
import { childrenOf, parentsOf } from '@/data/chart'
import { branchById, gameById, type Game } from '@/data/games'
import { media } from '@/data/media'
import { GameArt } from '@/lib/scene'

interface GameDetailProps {
  game: Game | null
  onClose: () => void
  onSelect: (game: Game) => void
}

/** A frosted panel: a drawer on wide screens, a bottom sheet on phones. */
export function GameDetail({ game, onClose, onSelect }: GameDetailProps) {
  return (
    <Dialog.Root open={game !== null} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Backdrop className="panel-backdrop" />
        <Dialog.Popup className="panel">
          {game && <DetailBody game={game} onSelect={onSelect} />}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function DetailBody({ game, onSelect }: { game: Game; onSelect: (game: Game) => void }) {
  const branch = branchById[game.branch]
  const from = parentsOf(game.id).map((id) => gameById[id]).filter(Boolean)
  const next = childrenOf(game.id).map((id) => gameById[id]).filter(Boolean)

  const stats: Array<[string, string]> = [
    ['Released', String(game.year)],
    ['Version', game.version],
    ['Size', `${game.repack} (from ${game.original})`],
    ['Runs on', game.emu],
    ['Languages', game.langs],
    ['Genre', game.tags.slice(0, 3).join(', ')],
  ]

  return (
    <div className="panel-scroll" style={{ '--branch': branch.color } as CSSProperties}>
      <Dialog.Close className="panel-close" aria-label="Close">
        <X className="size-4" />
      </Dialog.Close>

      {media[game.id] ? (
        <GameMedia key={game.id} media={media[game.id]} title={game.title} />
      ) : (
        <div className="panel-art">
          <GameArt game={game} />
        </div>
      )}

      <div className="panel-body">
        <p className="panel-kicker">
          <span className="panel-dot" aria-hidden="true" />
          {game.year} · {branch.label}
        </p>
        <Dialog.Title className="panel-title">{game.title}</Dialog.Title>

        <Dialog.Description className="panel-hook">
          <Typewriter key={game.id} text={game.hook} speed={22} delay={200} />
        </Dialog.Description>
        <p className="panel-story">{game.story}</p>

        <dl className="panel-stats">
          {stats.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <p className="panel-best">
          <span>Best for</span>
          {game.bestFor}
        </p>

        {(from.length > 0 || next.length > 0) && (
          <div className="panel-paths">
            {from.map((item) => (
              <button key={item.id} type="button" className="path-link" onClick={() => onSelect(item)}>
                <ArrowUpLeft className="size-4" aria-hidden="true" />
                <span>
                  <span className="path-label">Comes from</span>
                  {shortTitle(item.title)}
                </span>
              </button>
            ))}
            {next.map((item) => (
              <button key={item.id} type="button" className="path-link" onClick={() => onSelect(item)}>
                <ArrowDownRight className="size-4" aria-hidden="true" />
                <span>
                  <span className="path-label">Leads to</span>
                  {shortTitle(item.title)}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
