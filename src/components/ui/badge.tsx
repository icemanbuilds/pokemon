"use client";

import * as React from "react";
import { AnimatePresence, motion, type HTMLMotionProps } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "../../lib/utils";

const spring = { type: "spring", stiffness: 520, damping: 36, mass: 0.6 } as const;

export type BadgeVariant = "soft" | "solid" | "outline";
export type BadgeTone = "neutral" | "success" | "warning" | "danger";

const styles: Record<BadgeVariant, Record<BadgeTone, string>> = {
  soft: {
    neutral: 'bg-white/[0.06] text-foreground',
    success: 'bg-[rgba(121,224,163,0.14)] text-[#9ceabf]',
    warning: 'bg-[rgba(246,199,106,0.14)] text-[var(--gold-bright)]',
    danger: 'bg-[rgba(255,92,114,0.14)] text-[#ff9aa8]',
  },
  solid: {
    neutral: 'bg-white text-[#0a0e18]',
    success: 'bg-[#79e0a3] text-[#06170d]',
    warning: 'bg-[var(--gold)] text-[var(--primary-foreground)]',
    danger: 'bg-[#ff5c72] text-[#1a0409]',
  },
  outline: {
    neutral: 'border-white/15 text-foreground',
    success: 'border-[rgba(121,224,163,0.35)] text-[#9ceabf]',
    warning: 'border-[var(--gold-line)] text-[var(--gold-bright)]',
    danger: 'border-[rgba(255,92,114,0.35)] text-[#ff9aa8]',
  },
}

const dots: Record<BadgeTone, string> = {
  neutral: 'bg-[var(--gold)]',
  success: 'bg-[#79e0a3]',
  warning: 'bg-[var(--gold)]',
  danger: 'bg-[#ff5c72]',
}

export type BadgeProps = Omit<HTMLMotionProps<"span">, "children"> & {
  variant?: BadgeVariant;
  tone?: BadgeTone;
  /** Leading status dot. */
  dot?: boolean;
  /** Soft ping on the dot, use for live status only. */
  pulse?: boolean;
  /** Shows an × button (chip). */
  onRemove?: () => void;
  children?: React.ReactNode;
};

export function Badge({
  variant = "soft",
  tone = "neutral",
  dot,
  pulse,
  onRemove,
  className,
  children,
  ...props
}: BadgeProps) {
  // strings & numbers roll when they change (counts, status labels)
  const roll = typeof children === "string" || typeof children === "number";

  return (
    <motion.span
      style={{ fontFamily: 'var(--font-sans)', ...props.style }}
      className={cn(
        "font-sans relative inline-flex h-6 items-center gap-1.5 whitespace-nowrap rounded-full border border-transparent px-2.5 text-xs font-medium",
        styles[variant][tone],
        onRemove && "pr-1.5",
        className
      )}
      {...props}
    >
      {dot && (
        <span className="relative flex size-1.5 shrink-0">
          {pulse && (
            <span
              className={cn(
                "absolute inset-0 animate-ping rounded-full opacity-60 motion-reduce:animate-none",
                variant === "solid" ? "bg-current" : dots[tone]
              )}
            />
          )}
          <span className={cn("relative size-1.5 rounded-full", variant === "solid" ? "bg-current" : dots[tone])} />
        </span>
      )}

      {roll ? (
        <span className="relative inline-flex overflow-hidden py-px">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={String(children)}
              initial={{ y: "70%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-70%", opacity: 0 }}
              transition={spring}
              className="inline-block tabular-nums"
            >
              {children}
            </motion.span>
          </AnimatePresence>
        </span>
      ) : (
        children
      )}

      {onRemove && (
        <button
          type="button"
          aria-label="Remove"
          onClick={onRemove}
          className="grid size-4 place-items-center rounded-full opacity-60 outline-none transition hover:bg-black/10 hover:opacity-100 focus-visible:ring-2 focus-visible:ring-current dark:hover:bg-white/15"
        >
          <X className="size-3" />
        </button>
      )}
    </motion.span>
  );
}
