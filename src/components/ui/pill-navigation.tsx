'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useRef, useState } from 'react'

import { motionTransitions } from '@/lib/motion-tokens'
import { cn } from '@/lib/utils'

export interface PillNavigationItem {
  id: string
  label: string
  hint?: string
}

export interface PillNavigationProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  items?: PillNavigationItem[]
  value?: string
  defaultValue?: string
  panelId?: string
  onChange?: (id: string) => void
}

const defaultItems: PillNavigationItem[] = [
  { id: 'catalogue', label: 'Catalogue' },
  { id: 'story', label: 'Story tree' },
]

/**
 * Segmented view switch with a shared pill that glides between options.
 * Arrow keys move selection, Home/End jump to the ends.
 */
export const PillNavigation: React.FC<PillNavigationProps> = ({
  items = defaultItems,
  value,
  defaultValue,
  panelId,
  onChange,
  className,
  ...props
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue ?? items[0]?.id)
  const activeId = value ?? internalValue
  const reducedMotion = useReducedMotion()
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([])

  const select = (id: string) => {
    setInternalValue(id)
    onChange?.(id)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = items.findIndex((item) => item.id === activeId)
    if (currentIndex === -1) return
    let nextIndex: number | null = null

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % items.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + items.length) % items.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = items.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      select(items[nextIndex].id)
      buttonRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <div
      role="tablist"
      aria-label="Archive view"
      aria-orientation="horizontal"
      onKeyDown={onKeyDown}
      className={cn(
        'inline-flex select-none items-center gap-0.5 rounded-full border border-white/10 bg-[var(--surface)] p-1',
        className
      )}
      {...props}
    >
      {items.map((item, index) => {
        const active = item.id === activeId
        return (
          <button
            key={item.id}
            ref={(node) => {
              buttonRefs.current[index] = node
            }}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={panelId}
            tabIndex={active ? 0 : -1}
            onClick={() => select(item.id)}
            onFocus={() => !active && select(item.id)}
            className={cn(
              'relative flex h-9 cursor-pointer items-center gap-2 rounded-full px-4 text-[13px] font-medium transition-colors',
              active ? 'text-[var(--primary-foreground)]' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {active && (
              <motion.span
                layoutId="archive-view-pill"
                transition={reducedMotion ? { duration: 0 } : motionTransitions.springMorph}
                className="absolute inset-0 rounded-full bg-gradient-to-b from-[var(--gold-bright)] to-[var(--gold)] shadow-[0_2px_14px_rgba(246,199,106,0.35)]"
              />
            )}
            <span className="relative z-10">{item.label}</span>
            {item.hint && (
              <span
                className={cn(
                  'relative z-10 font-mono text-[10px] tabular-nums',
                  active ? 'text-[var(--primary-foreground)]/70' : 'text-muted-foreground/70'
                )}
              >
                {item.hint}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
