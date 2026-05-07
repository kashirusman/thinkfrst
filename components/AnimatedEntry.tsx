'use client'

import { useEffect, useRef, ReactNode } from 'react'

interface AnimatedEntryProps {
  children: ReactNode
  delay?: number
  style?: React.CSSProperties
}

export default function AnimatedEntry({ children, delay = 0, style }: AnimatedEntryProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const trigger = () => el.classList.add('in-view')
          delay > 0 ? setTimeout(trigger, delay) : trigger()
          observer.unobserve(el)
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div ref={ref} className="anim-entry" style={style}>
      {children}
    </div>
  )
}
