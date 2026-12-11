'use client'

import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import React, { useId } from 'react'

import { AccessibleDialog } from '@/lib/AccessibleDialog'
import { cn } from '@/lib/utils'

export interface SettleModalProps {
  open: boolean
  onClose: () => void
  title?: React.ReactNode
  description?: React.ReactNode
  /** Full-bleed area above the content, typically artwork. */
  media?: React.ReactNode
  children?: React.ReactNode
  footer?: React.ReactNode
  hideCloseButton?: boolean
  closeOnBackdrop?: boolean
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  contentClassName?: string
}

const sizeMap: Record<NonNullable<SettleModalProps['size']>, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-[52rem]',
}

/**
 * Panel scales 0.94 -> 1.02 -> 1.0 with a short travel, then the content
 * settles a layer later. Feels placed, not popped.
 */
export const SettleModal: React.FC<SettleModalProps> = ({
  open,
  onClose,
  title,
  description,
  media,
  children,
  footer,
  hideCloseButton = false,
  closeOnBackdrop = true,
  size = 'md',
  className,
  contentClassName,
}) => {
  const titleId = useId()

  return (
    <AccessibleDialog
      open={open}
      onOpenChange={(nextOpen) => !nextOpen && onClose()}
      label={typeof title === 'string' ? title : 'Title details'}
      closeOnOutsidePress={closeOnBackdrop}
      backdropClassName="bg-[#03050a]/80 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 10 }}
        animate={{ opacity: 1, scale: [0.94, 1.015, 1], y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 6 }}
        transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'relative w-full overflow-hidden rounded-[26px] border border-white/12 bg-[var(--card)] text-foreground shadow-[0_60px_140px_-40px_rgba(0,0,0,0.95)]',
          sizeMap[size],
          className
        )}
      >
        {media && <div className="relative w-full">{media}</div>}

        {!hideCloseButton && (
          <button
            type="button"
            aria-label="Close details"
            onClick={onClose}
            className="absolute right-3.5 top-3.5 z-20 grid size-9 cursor-pointer place-items-center rounded-full border border-white/15 bg-black/45 text-white/80 backdrop-blur-md transition-colors hover:bg-black/70 hover:text-white"
          >
            <X className="size-4" />
          </button>
        )}

        <motion.div
          initial={{ opacity: 0, scale: 0.99, y: 6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.995, y: 3 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
          className={cn('p-6 sm:p-8', contentClassName)}
        >
          {title && (
            <h2 id={titleId} className="pr-10 font-serif text-2xl leading-tight tracking-tight sm:text-[28px]">
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
          )}

          {children && <div className="mt-5">{children}</div>}

          {footer && <div className="mt-7 flex flex-wrap justify-end gap-2">{footer}</div>}
        </motion.div>
      </motion.div>
    </AccessibleDialog>
  )
}
