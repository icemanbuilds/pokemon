import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

interface TypewriterProps {
  text: string
  /** Milliseconds per character. */
  speed?: number
  delay?: number
  className?: string
}

/** Prints a line one letter at a time, like an RPG text box. Tap to finish it at once. */
export function Typewriter({ text, speed = 24, delay = 0, className }: TypewriterProps) {
  const reducedMotion = useReducedMotion()
  const [count, setCount] = useState(reducedMotion ? text.length : 0)

  useEffect(() => {
    if (reducedMotion) {
      setCount(text.length)
      return
    }
    setCount(0)
    let timer = 0
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        setCount((value) => {
          if (value >= text.length) {
            window.clearInterval(timer)
            return value
          }
          return value + 1
        })
      }, speed)
    }, delay)
    return () => {
      window.clearTimeout(start)
      window.clearInterval(timer)
    }
  }, [text, speed, delay, reducedMotion])

  return (
    <span className={className} onClick={() => setCount(text.length)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, count)}
        <span className="invisible">{text.slice(count)}</span>
      </span>
    </span>
  )
}
