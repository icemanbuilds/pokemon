import { useEffect, useRef, useState } from 'react'

import { AboutDialog } from '@/components/AboutDialog'
import { Flowchart } from '@/components/Flowchart'
import { GameDetail } from '@/components/GameDetail'
import { Hero } from '@/components/Hero'
import { Legend } from '@/components/Legend'
import { WorldBackdrop, type WorldPhase } from '@/components/world/WorldBackdrop'
import type { BranchId, Game } from '@/data/games'

export default function App() {
  const [selected, setSelected] = useState<Game | null>(null)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [focus, setFocus] = useState<BranchId | null>(null)
  const [phase, setPhase] = useState<WorldPhase>('dawn')
  const chartRef = useRef<HTMLElement>(null)

  // The sky moves with the timeline: dawn at the start, day through the middle years, dusk at the newest games.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const chart = chartRef.current
      if (!chart) return
      const rect = chart.getBoundingClientRect()
      const middle = window.innerHeight / 2
      const progress = (middle - rect.top) / Math.max(rect.height, 1)
      setPhase(progress < 0.12 ? 'dawn' : progress < 0.68 ? 'day' : 'dusk')
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  const explore = () => chartRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <div className="app">
      <WorldBackdrop phase={phase} />
      <Hero onExplore={explore} onAbout={() => setAboutOpen(true)} />

      <main ref={chartRef} className="chart-section" aria-label="Flowchart of the games">
        <Legend focus={focus} onFocus={setFocus} />
        <Flowchart focus={focus} selectedId={selected?.id ?? null} onSelect={setSelected} />
      </main>

      <GameDetail game={selected} onClose={() => setSelected(null)} onSelect={setSelected} />
      <AboutDialog open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </div>
  )
}
