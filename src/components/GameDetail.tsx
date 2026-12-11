import { ArrowUpRight } from 'lucide-react'

import { SettleModal } from '@/components/ui/settle-modal'
import { branchById, branches, games, type Game } from '@/data/games'
import { withAlpha } from '@/lib/color'
import { GameArt } from '@/lib/scene'

interface GameDetailProps {
  game: Game
  onClose: () => void
  onShowInTree: (game: Game) => void
}

export function GameDetail({ game, onClose, onShowInTree }: GameDetailProps) {
  const branch = branchById[game.branch]
  const siblings = games
    .filter((item) => item.branch === game.branch)
    .sort((a, b) => a.year - b.year)
  const position = siblings.findIndex((item) => item.id === game.id) + 1

  const meta: Array<[string, string]> = [
    ['Released', String(game.year)],
    ['In archive', game.posted],
    ['Version', game.version],
    ['Repack', game.repack],
    ['Original', game.original],
    ['Emulator', game.emu],
    ['Languages', game.langs],
    ['Branch', branch.label],
  ]

  return (
    <SettleModal
      open
      onClose={onClose}
      size="xl"
      title={game.title}
      description={
        <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
          {game.tags.join(' · ')}
        </span>
      }
      media={
        <div className="relative">
          <div className="art-frame !aspect-[16/8]">
            <GameArt game={game} />
            <div className="art-scrim" />
          </div>
          <div className="absolute left-4 top-4 z-10 flex items-center gap-2">
            <span className="rounded-full border border-white/20 bg-black/45 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-white/90 backdrop-blur-sm">
              {game.year}
            </span>
            <span
              className="flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] backdrop-blur-sm"
              style={{
                borderColor: withAlpha(branch.color, 0.5),
                color: branch.color,
                backgroundColor: 'rgba(5, 8, 14, 0.6)',
              }}
            >
              <span
                className="size-1 rounded-full"
                style={{ backgroundColor: branch.color, boxShadow: `0 0 6px ${branch.color}` }}
              />
              {branch.short}
            </span>
            {game.remake && (
              <span className="rounded-full border border-white/20 bg-black/45 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/70 backdrop-blur-sm">
                Remake
              </span>
            )}
          </div>
        </div>
      }
      footer={
        <>
          <p className="mr-auto max-w-[15rem] text-[10.5px] leading-relaxed text-muted-foreground">
            Fan listing. No download links are provided anywhere in this archive.
          </p>
          <button
            type="button"
            onClick={() => onShowInTree(game)}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-b from-[var(--gold-bright)] to-[var(--gold)] px-4 py-2 text-[12.5px] font-semibold text-[var(--primary-foreground)] shadow-[0_10px_30px_-12px_rgba(246,199,106,0.9)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Show in story tree
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </>
      }
    >
      <p className="max-w-[36rem] text-[14px] leading-relaxed text-muted-foreground">{game.story}</p>

      <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-4">
        {meta.map(([label, value]) => (
          <div key={label} className="bg-[#0a0e18] px-3.5 py-3">
            <dt className="label">{label}</dt>
            <dd className="mt-1 font-mono text-[12px] text-foreground/90">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11.5px] text-muted-foreground">
        <span className="flex items-center gap-2">
          <span
            className="size-2 rounded-full"
            style={{ backgroundColor: branch.color, boxShadow: `0 0 10px ${branch.color}` }}
          />
          Entry {position} of {siblings.length} in the {branch.label.toLowerCase()}
        </span>
        <span>
          {branch.id === 'main'
            ? `Starts the run in ${branch.forkYear}`
            : `Forks from ${branch.forkFrom} in ${branch.forkYear}`}
        </span>
        <span>
          {branches.find((item) => item.id === branch.id)?.blurb}
        </span>
      </div>
    </SettleModal>
  )
}
