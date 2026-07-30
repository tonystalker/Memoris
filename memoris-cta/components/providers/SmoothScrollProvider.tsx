'use client'

/**
 * SmoothScrollProvider — wraps the app in Lenis smooth scroll.
 * Integrates Lenis with GSAP ScrollTrigger via tick callback.
 * Respects prefers-reduced-motion.
 */

import { ReactLenis } from 'lenis/react'
import { useEffect } from 'react'
import { ScrollTrigger } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface Props {
  children: React.ReactNode
}

export default function SmoothScrollProvider({ children }: Props) {
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    // ScrollTrigger.refresh() after fonts and images load
    const timeout = setTimeout(() => ScrollTrigger.refresh(), 500)
    return () => clearTimeout(timeout)
  }, [])

  if (prefersReduced) {
    // No smooth scroll when user prefers reduced motion
    return <>{children}</>
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.08,
        duration: 1.2,
        smoothWheel: true,
        // Feed Lenis scroll events to GSAP ScrollTrigger
        // @ts-expect-error — onScroll exists in lenis but types may lag
        onScroll: () => ScrollTrigger.update(),
      }}
    >
      {children}
    </ReactLenis>
  )
}
