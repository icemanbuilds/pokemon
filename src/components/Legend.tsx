import type { CSSProperties } from 'react'

import { branches, games, type BranchId } from '@/data/games'

interface LegendProps {
  focus: BranchId | null
  onFocus: (branch: BranchId | null) => void
}

/** Branch key. Tapping a branch lights up its line and fades the rest. */
export function Legend({ focus, onFocus }: LegendProps) {
  return (
    <div className="glass legend" role="group" aria-label="Highlight a branch">
      {branches.map((branch) => {
        const count = games.filter((game) => game.branch === branch.id).length
        const active = focus === branch.id
        return (
          <button
            key={branch.id}
            type="button"
            className="legend-item"
            aria-pressed={active}
            style={{ '--branch': branch.color } as CSSProperties}
            onClick={() => onFocus(active ? null : branch.id)}
          >
            <span className="legend-swatch" aria-hidden="true" />
            {branch.short}
            <span className="legend-count">{count}</span>
          </button>
        )
      })}
    </div>
  )
}
