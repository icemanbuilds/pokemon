import { ArrowUpRight, Compass } from 'lucide-react'

import { SettleModal } from '@/components/ui/settle-modal'
import { branchById, branches, games, type Game } from '@/data/games'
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

  const beats: Array<{ label: string; value: string }> = [
    { label: 'Arrive', value: `${game.year} · ${game.posted}` },
    { label: 'Where it sits', value: `Entry ${position} of ${siblings.length} on the ${branch.short.toLowerCase()} line` },
    { label: 'Size on disk', value: `${game.original} original · ${game.repack} repacked` },
    { label: 'Run it', value: `${game.emu} · ${game.langs}` },
    {
      label: 'Fork point',
      value:
        branch.id === 'main'
          ? `Starts the run in ${branch.forkYear}`
          : `${branch.forkFrom} · ${branch.forkYear}`,
    },
  ]

  const specs: Array<[string, string]> = [
    ['Released', String(game.year)],
    ['In archive', game.posted],
    ['Version', game.version],
    ['Repack', game.repack],
    ['Original', game.original],
    ['Emulator', game.emu],
    ['Languages', game.langs],
    ['Branch', branch.label],
  ]

  const arrows = '→'.repeat(36)

  return (
    <SettleModal
      open
      onClose={onClose}
      size="xl"
      className="modal-sheet"
      title={game.title}
      description={
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-3)]">
          {game.tags.join(' · ')}
        </span>
      }
      media={
        <div className="relative">
          <div className="art-frame art-wide" style={{ aspectRatio: '16 / 7' }}>
            <GameArt game={game} />
            <div className="art-scrim" />
          </div>

          <div className="absolute left-4 top-4 z-10 flex flex-wrap items-center gap-2">
            <span className="flex items-baseline gap-1.5 rounded-full border border-[rgba(255,250,238,0.55)] bg-[rgba(255,250,238,0.92)] px-2.5 py-1 shadow-sm">
              <span className="hand text-[17px] leading-none text-[var(--ink)]">
                No. {String(position).padStart(2, '0')}
              </span>
              <span className="font-mono text-[9px] text-[var(--ink-3)]">/ {String(siblings.length).padStart(2, '0')}</span>
            </span>

            <span
              className="flex items-center gap-1.5 rounded-full border border-[rgba(255,250,238,0.55)] bg-[rgba(255,250,238,0.92)] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] shadow-sm"
              style={{ color: branch.ink }}
            >
              <span className="size-1 rounded-full" style={{ backgroundColor: branch.color }} />
              {branch.label}
            </span>

            {game.remake && (
              <span className="rounded-full border border-[rgba(255,250,238,0.55)] bg-[rgba(255,250,238,0.92)] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--ink-3)] shadow-sm">
                Remake
              </span>
            )}
          </div>
        </div>
      }
      footer={
        <>
          <p className="mr-auto max-w-[15rem] text-[10.5px] leading-relaxed text-[var(--ink-3)]">
            Fan listing. No download links are provided anywhere in this guide.
          </p>
          <button
            type="button"
            onClick={() => onShowInTree(game)}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-b from-[#ffe3a4] to-[#f0b64b] px-4 py-2 text-[12.5px] font-semibold text-[#22180a] shadow-[0_10px_30px_-12px_rgba(240,182,75,0.9)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Show in story tree
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </>
      }
    >
      <p className="hand -rotate-1 text-[26px] leading-none text-[var(--berry)]">{game.quip}</p>

      <div aria-hidden="true" className="mt-3 space-y-1 overflow-hidden">
        <p className="arrow-row truncate text-[12px] leading-none tracking-[0.34em]">{arrows}</p>
        <p className="arrow-row is-accent truncate text-[12px] leading-none tracking-[0.34em]">{arrows}</p>
        <p className="arrow-row truncate text-[12px] leading-none tracking-[0.34em] opacity-60">{arrows}</p>
      </div>

      <div className="mt-5 grid gap-6 sm:grid-cols-[1.12fr_0.88fr]">
        <div>
          <p className="label flex items-center gap-2">
            <Compass className="size-3 text-[var(--gold-deep)]" aria-hidden="true" />
            The run
          </p>
          <div className="mt-1.5">
            {beats.map((beat, index) => (
              <div key={beat.label} className={index === 0 ? 'beat-row is-key' : 'beat-row'}>
                <span className="beat-num">{String(index + 1).padStart(2, '0')}</span>
                <span className="beat-label text-[var(--ink-2)]">{beat.label}</span>
                <span className="font-mono text-[10.5px] text-[var(--ink-3)]">{beat.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-dashed border-[rgba(27,36,51,0.22)] bg-[rgba(240,182,75,0.08)] px-4 py-3.5">
            <p className="label">The hook</p>
            <p className="hook-line mt-1.5">{game.hook}</p>
            <p className="mt-2.5 text-[11.5px] leading-relaxed text-[var(--ink-2)]">
              <span className="font-semibold text-[var(--ink)]">Best for:</span> {game.bestFor}
            </p>
          </div>
        </div>

        <div>
          <p className="label">The record</p>
          <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink-2)]">{game.story}</p>

          <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[rgba(27,36,51,0.14)] bg-[rgba(27,36,51,0.12)]">
            {specs.map(([label, value]) => (
              <div key={label} className="bg-[#fffaf0] px-3 py-2.5">
                <dt className="label text-[8px]">{label}</dt>
                <dd className="mt-0.5 truncate font-mono text-[11px] text-[var(--ink-2)]" title={value}>
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="stamp">{branch.short}</span>
            <button
              type="button"
              onClick={() => onShowInTree(game)}
              className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[rgba(27,36,51,0.2)] bg-[rgba(255,250,240,0.7)] px-3 py-1.5 text-[11.5px] font-medium text-[var(--ink)] transition-colors hover:bg-[#fffdf6]"
            >
              Find it on the trail
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <p className="mt-5 text-[10.5px] leading-relaxed text-[var(--ink-3)]">
        {branches.find((item) => item.id === branch.id)?.blurb}
      </p>
    </SettleModal>
  )
}
