'use client'

import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import React, { useRef } from 'react'

import { cn } from '@/lib/utils'

export interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  spotlightColor?: string
  spotlightSize?: number
  className?: string
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  spotlightColor = 'rgba(246, 199, 106, 0.10)',
  spotlightSize = 380,
  className,
  ...props
}) => {
  const mouseX = useMotionValue(-1000)
  const mouseY = useMotionValue(-1000)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const { left, top } = cardRef.current.getBoundingClientRect()
    mouseX.set(event.clientX - left)
    mouseY.set(event.clientY - top)
  }

  const backgroundGradient = useMotionTemplate`radial-gradient(${spotlightSize}px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(-1000)
        mouseY.set(-1000)
      }}
      className={cn(
        'group relative overflow-hidden rounded-[20px] border border-white/10 bg-[var(--card)] transition-all duration-300 hover:border-white/20 hover:shadow-[0_30px_70px_-40px_rgba(0,0,0,0.95)]',
        className
      )}
      {...props}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: backgroundGradient }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
