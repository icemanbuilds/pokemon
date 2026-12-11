'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { motionTransitions } from '@/lib/motion-tokens'
import { cn } from '@/lib/utils'

export interface ExpandableSearchProps {
  placeholder?: string
  value?: string
  onSearch?: (query: string) => void
  className?: string
}

/**
 * Search pill that widens on focus. Opens on click, focus, or the "/" key.
 */
export const ExpandableSearch: React.FC<ExpandableSearchProps> = ({
  placeholder = 'Search titles, tags, years',
  value,
  onSearch,
  className,
}) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [internalValue, setInternalValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const reducedMotion = useReducedMotion()
  const current = value ?? internalValue

  const open = () => {
    setIsExpanded(true)
    requestAnimationFrame(() => inputRef.current?.focus())
  }

  const clear = () => {
    setInternalValue('')
    onSearch?.('')
    inputRef.current?.focus()
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (document.activeElement?.tagName ?? '').toLowerCase()
      if (event.key === '/' && tag !== 'input' && tag !== 'textarea') {
        event.preventDefault()
        open()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInternalValue(event.target.value)
    onSearch?.(event.target.value)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      if (current) {
        clear()
      } else {
        inputRef.current?.blur()
        setIsExpanded(false)
      }
    }
  }

  const active = isExpanded || Boolean(current)

  return (
    <div className={cn('relative w-full max-w-[30rem]', className)} onClick={open}>
      <motion.div
        animate={{ width: active ? '100%' : '84%' }}
        transition={reducedMotion ? { duration: 0 } : motionTransitions.springMorph}
        data-open={active}
        className={cn(
          'search-pill flex h-11 items-center gap-2.5 rounded-full border px-4',
          active
            ? 'border-[var(--gold-line)] bg-[var(--surface-raised)] shadow-[0_0_0_4px_rgba(246,199,106,0.08)]'
            : 'border-white/10 bg-[var(--surface)] hover:border-white/25'
        )}
      >
        <Search
          className={cn(
            'size-4 shrink-0 transition-colors',
            active ? 'text-[var(--gold)]' : 'text-muted-foreground'
          )}
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          role="searchbox"
          aria-label={placeholder}
          value={current}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsExpanded(true)}
          onBlur={() => !current && setIsExpanded(false)}
          placeholder={active ? placeholder : 'Search the archive'}
          className="w-full min-w-0 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        <AnimatePresence initial={false}>
          {current ? (
            <motion.button
              key="clear"
              type="button"
              aria-label="Clear search"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={motionTransitions.springSnappy}
              onClick={(event) => {
                event.stopPropagation()
                clear()
              }}
              className="grid size-6 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
            >
              <X className="size-3.5" />
            </motion.button>
          ) : (
            <motion.kbd
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              aria-hidden="true"
              className="hidden shrink-0 select-none rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] leading-4 text-muted-foreground sm:block"
            >
              /
            </motion.kbd>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
