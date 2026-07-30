'use client'

/**
 * HeroSequence — Master GSAP timeline that coordinates all hero sub-components.
 * This component mounts invisibly and drives the entrance sequence.
 * All timing offsets come from HERO_SEQUENCE token.
 */

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { buildHeroTimeline } from '@/animations/hero'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export default function HeroSequence() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useGSAP(() => {
    if (prefersReduced) {
      // Static: just make everything visible immediately
      const elements = document.querySelectorAll('#hero-headline, #hero-sub, #hero-input, #hero-cta, #hero-scroll-indicator')
      elements.forEach((el) => {
        ;(el as HTMLElement).style.opacity = '1'
        ;(el as HTMLElement).style.transform = 'none'
      })
      const cards = document.querySelectorAll('#hero-cards > div')
      cards.forEach((el) => {
        ;(el as HTMLElement).style.opacity = '1'
      })
      return
    }

    const headline = document.getElementById('hero-headline')
    const subheadline = document.getElementById('hero-sub')
    const emailInput = document.getElementById('hero-input')
    const cta = document.getElementById('hero-cta')
    const scrollIndicator = document.getElementById('hero-scroll-indicator')
    const cards = Array.from(document.querySelectorAll('#hero-cards > div')) as HTMLElement[]

    if (!headline || !subheadline || !emailInput || !cta) return

    buildHeroTimeline({
      headline,
      subheadline,
      emailInput,
      cta,
      cards,
      scrollIndicator: scrollIndicator ?? undefined,
    })
  }, { scope: containerRef, dependencies: [prefersReduced] })

  // This component renders nothing visible — it only drives animations
  return <div ref={containerRef} aria-hidden="true" style={{ position: 'absolute' }} />
}
