import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Compass, MapPinned, Sparkles } from 'lucide-react'

import { branches, games, pokemonCount, yearSpan } from '@/data/games'
import type { ViewId } from '@/components/Toolbar'

const stats = [
  { label: 'Titles', value: String(games.length).padStart(2, '0') },
  { label: 'Branches', value: String(branches.length).padStart(2, '0') },
  { label: 'Pokémon', value: String(pokemonCount).padStart(2, '0') },
  { label: 'Years', value: `${yearSpan[0]}-${String(yearSpan[1]).slice(2)}` },
]

interface HeroProps {
  onView: (view: ViewId) => void
}

export function Hero({ onView }: HeroProps) {
  const reducedMotion = useReducedMotion()

  const go = (view: ViewId) => {
    onView(view)
    window.setTimeout(() => {
      document.getElementById('archive-view')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reducedMotion ? 0 : 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const, delay: reducedMotion ? 0 : delay },
  })

  return (
    <header className="hero">
      <div className="hero-art">
        <img
          src={`${import.meta.env.BASE_URL}art/hero-journey.png`}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="hero-shade" />

      <div className="relative z-10 mx-auto flex min-h-[700px] w-full max-w-[1360px] flex-col px-5 pb-8 pt-5 sm:min-h-[780px] sm:px-7 lg:min-h-[840px]">
        <nav aria-label="Primary" className="flex items-center justify-between gap-4">
          <a
            href="#archive-view"
            className="hero-kicker rounded-full px-3 py-1.5"
            aria-label="Pokémon Field Guide home"
          >
            <span className="grid size-5 place-items-center rounded-full border border-[rgba(255,239,205,0.4)] bg-[rgba(255,239,205,0.12)]">
              <span className="size-1.5 rounded-full bg-[#ffe6a8] shadow-[0_0_8px_#ffe6a8]" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#fff3d6]">
              PKMN / Field Guide
            </span>
          </a>

          <div className="hero-glass hidden items-center gap-1 rounded-full px-1.5 py-1 md:flex">
            <button type="button" className="hero-nav-link" onClick={() => go('catalogue')}>
              The shelf
            </button>
            <button type="button" className="hero-nav-link" onClick={() => go('story')}>
              Story trail
            </button>
            <span className="mx-1 h-4 w-px bg-[rgba(27,36,51,0.18)]" aria-hidden="true" />
            <span className="px-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-3)]">
              {yearSpan[0]} to {yearSpan[1]}
            </span>
          </div>

          <span className="hero-sticker hidden rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] sm:block">
            Fan catalogue
          </span>
        </nav>

        <motion.div {...rise(0.05)} className="mx-auto mt-16 max-w-3xl text-center sm:mt-20 lg:mt-24">
          <p className="hero-kicker mx-auto inline-flex rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.24em]">
            <Sparkles className="size-3 text-[#ffe6a8]" aria-hidden="true" />
            Ten games, one bright thread
          </p>

          <h1 className="hero-title mt-6 text-[clamp(3rem,8.4vw,6.8rem)]">
            Ten journeys,
            <br />
            <span className="italic text-[#ffe6b0]">one long summer</span>
          </h1>

          <p className="hero-sub mx-auto mt-6 max-w-lg text-[14.5px] leading-relaxed sm:text-base">
            The Switch era, painted into a field guide. Pick a game off the shelf, or follow the
            golden trail and see where each side road forks away.
          </p>
        </motion.div>

        <div className="mt-12 grid flex-1 items-end gap-6 sm:mt-16 lg:grid-cols-[minmax(0,28rem)_1fr]">
          <motion.div {...rise(0.2)} className="hero-glass order-2 p-5 sm:p-6 lg:order-1">
            <p className="hand text-[22px] leading-none text-[var(--berry)]">how to travel</p>
            <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--ink-2)]">
              Search it like a library, or read it like a map. Gold is the mainline spine. Every
              other colour is a detour that still counts.
            </p>

            <dl className="mt-4 grid grid-cols-4 gap-2 border-t border-dashed border-[rgba(27,36,51,0.16)] pt-3 sm:hidden">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="label text-[7.5px]">{stat.label}</dt>
                  <dd className="font-mono text-[12px] leading-tight text-[var(--ink)]">{stat.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => go('catalogue')}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-b from-[#ffe3a4] to-[#f0b64b] px-5 py-2.5 text-[13px] font-semibold text-[#22180a] shadow-[0_14px_34px_-14px_rgba(240,182,75,0.95)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Compass className="size-4" aria-hidden="true" />
                Open the shelf
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => go('story')}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[rgba(27,36,51,0.24)] bg-[rgba(255,250,240,0.45)] px-5 py-2.5 text-[13px] font-medium text-[var(--ink)] transition-colors hover:border-[rgba(27,36,51,0.45)] hover:bg-[rgba(255,253,246,0.9)]"
              >
                <MapPinned className="size-4" aria-hidden="true" />
                Follow the trail
              </button>
            </div>

            <div className="mt-5 flex items-center gap-2 border-t border-dashed border-[rgba(27,36,51,0.16)] pt-4 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--ink-3)]">
              <span className="size-1 rounded-full bg-[var(--gold-deep)]" />
              No download links
              <span className="text-[rgba(27,36,51,0.25)]">/</span>
              Art drawn for the page
            </div>
          </motion.div>

          <motion.div {...rise(0.32)} className="order-1 hidden justify-end sm:flex lg:order-2">
            <div className="note-card note-tilt-b w-[16.5rem] p-4">
              <span className="tape -top-2 left-6" aria-hidden="true" />
              <p className="hand text-[19px] leading-none text-[var(--berry)]">field notes</p>
              <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="label">{stat.label}</dt>
                    <dd className="font-mono text-[17px] leading-tight text-[var(--ink)]">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.p
        {...rise(0.45)}
        className="hero-train-note hand pointer-events-none absolute right-[20%] top-[52%] z-10 hidden rotate-[-4deg] text-[21px] xl:block"
        aria-hidden="true"
      >
        the 6:40 to Paldea
        <span className="ml-2 inline-block text-[15px]">⤴</span>
      </motion.p>
    </header>
  )
}
