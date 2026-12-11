import { ExpandableSearch } from '@/components/ui/expandable-search'
import { PillNavigation } from '@/components/ui/pill-navigation'
import { branches, games } from '@/data/games'
import type { CSSProperties } from 'react'

export type ViewId = 'catalogue' | 'story'
export type BranchFilter = 'all' | (typeof branches)[number]['id']
export type SortKey = 'new' | 'old' | 'az' | 'small'

const sortOptions: Array<{ value: SortKey; label: string }> = [
  { value: 'new', label: 'Newest first' },
  { value: 'old', label: 'Oldest first' },
  { value: 'az', label: 'A to Z' },
  { value: 'small', label: 'Smallest repack' },
]

interface ToolbarProps {
  query: string
  onQuery: (query: string) => void
  view: ViewId
  onView: (view: ViewId) => void
  branch: BranchFilter
  onBranch: (branch: BranchFilter) => void
  sort: SortKey
  onSort: (sort: SortKey) => void
}

export function Toolbar({ query, onQuery, view, onView, branch, onBranch, sort, onSort }: ToolbarProps) {
  return (
    <div className="toolbar-paper sticky top-0 z-40 backdrop-blur-xl">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--gold-line)] to-transparent"
      />
      <div className="mx-auto max-w-[1280px] px-4 py-2.5 sm:px-6 sm:py-3">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <ExpandableSearch
            value={query}
            onSearch={onQuery}
            className="order-1 w-full min-w-0 sm:order-none sm:w-auto sm:min-w-[210px] sm:flex-1"
          />

          <PillNavigation
            value={view}
            onChange={(next) => onView(next as ViewId)}
            panelId="archive-view"
            className="order-3 sm:order-none"
            items={[
              { id: 'catalogue', label: 'Catalogue', hint: String(games.length) },
              { id: 'story', label: 'Story trail', hint: String(branches.length) },
            ]}
          />

          <label className="sr-only" htmlFor="sort">
            Sort titles
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(event) => onSort(event.target.value as SortKey)}
            className="sort-select order-2 ml-auto hidden sm:order-none sm:block"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-2.5 flex items-center gap-3">
          <div className="no-scrollbar flex flex-1 items-center gap-2 overflow-x-auto pb-0.5 [mask-image:linear-gradient(90deg,#000_92%,transparent)]">
            <button
              type="button"
              className="chip"
              data-active={branch === 'all'}
              style={{ '--chip': '#f6c76a' } as CSSProperties}
              onClick={() => onBranch('all')}
            >
              <span className="size-1.5 rounded-full bg-[var(--chip)]" />
              All titles
              <span className="font-mono text-[10px] text-[var(--ink-3)]">{games.length}</span>
            </button>

            {branches.map((item) => {
              const count = games.filter((game) => game.branch === item.id).length
              return (
                <button
                  key={item.id}
                  type="button"
                  className="chip"
                  data-active={branch === item.id}
                  style={{ '--chip': item.color } as CSSProperties}
                  onClick={() => onBranch(item.id)}
                  aria-pressed={branch === item.id}
                >
                  <span
                    className="size-1.5 rounded-full"
                    style={{ backgroundColor: item.color, boxShadow: `0 0 8px ${item.color}` }}
                  />
                  {item.label}
                  <span className="font-mono text-[10px] text-[var(--ink-3)]">{count}</span>
                </button>
              )
            })}
          </div>

          <p className="hand hidden shrink-0 rotate-[-1.5deg] text-[17px] text-[var(--berry)]/80 xl:block">
            pick a road, any road
          </p>
        </div>
      </div>
    </div>
  )
}
