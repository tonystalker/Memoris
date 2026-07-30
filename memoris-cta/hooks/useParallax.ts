'use client'

/**
 * useParallax — creates a ScrollTrigger-driven parallax on a ref.
 * Animates translateY proportional to scroll position.
 * GSAP owns ScrollTrigger animations (per motion ownership matrix).
 */

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { useReducedMotion } from './useReducedMotion'

interface ParallaxOptions {
  /** Speed multiplier — 0.1 (subtle) to 0.5 (strong) */
  speed?: number
  /** Direction: 'up' moves element up as page scrolls down */
  direction?: 'up' | 'down'
}

export function useParallax<T extends HTMLElement>(
  options: ParallaxOptions = {}
) {
  const { speed = 0.15, direction = 'up' } = options
  const ref = useRef<T>(null)
  const prefersReduced = useReducedMotion()

  useGSAP(() => {
    if (prefersReduced || !ref.current) return

    const multiplier = direction === 'up' ? -1 : 1
    const yAmount = 100 * speed * multiplier

    gsap.to(ref.current, {
      y: yAmount,
      ease: 'none',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === ref.current) t.kill()
      })
    }
  }, { scope: ref, dependencies: [prefersReduced, speed, direction] })

  return ref
}
