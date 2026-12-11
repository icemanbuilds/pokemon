import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Network } from 'lucide-react'

import { games } from '@/data/games'

interface HeroProps {
  onExplore: () => void
  onAbout: () => void
}

const words = ['ten', 'nine', 'eight', 'seven', 'six', 'five', 'four', 'three', 'two', 'one']

export function Hero({ onExplore, onAbout }: HeroProps) {
  const reducedMotion = useReducedMotion()
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reducedMotion ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
  })
  const count = words[10 - games.length] ?? String(games.length)

  return (
    <>
      <header className="nav-wrap">
        <motion.nav className="glass nav" aria-label="Site" {...rise(0)}>
          <span className="nav-mark" aria-hidden="true">
            <Network className="size-4" />
          </span>
          <button type="button" className="nav-link" onClick={onExplore}>
            The chart
          </button>
          <button type="button" className="nav-link" onClick={onAbout}>
            About
          </button>
        </motion.nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <motion.h1 id="hero-title" className="hero-title" {...rise(0.15)}>
          <span className="capitalize">{count}</span> journeys,
          <br />
          one family tree
        </motion.h1>

        <motion.div className="glass hero-panel" {...rise(0.4)}>
          <p>
            Every Pokémon game of the Switch era, drawn as one chart. The gold line is the main series. Each branch
            leaves it in the year it forked.
          </p>
          <div className="hero-links">
            <button type="button" className="text-link" onClick={onExplore}>
              Explore the chart <ArrowDown className="size-4" aria-hidden="true" />
            </button>
            <button type="button" className="text-link is-wavy" onClick={onAbout}>
              About the guide <ArrowUpRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </section>
    </>
  )
}
