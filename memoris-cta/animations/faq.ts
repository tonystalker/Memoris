/**
 * animations/faq.ts — GSAP accordion open/close.
 * Never uses CSS `height: auto` — measures actual height and animates to it.
 */

import { gsap } from '@/lib/gsap'
import { DURATION, EASE } from '@/lib/tokens'

/**
 * openAccordion — expands a content element to its natural height.
 * @param content — the hidden content div (not the trigger)
 */
export function openAccordion(content: HTMLElement): gsap.core.Tween {
  const height = content.scrollHeight
  content.style.overflow = 'hidden'
  gsap.set(content, { height: 0, opacity: 0 })

  return gsap.to(content, {
    height,
    opacity: 1,
    duration: DURATION.normal,
    ease: EASE.out,
    onComplete: () => {
      content.style.height = 'auto'
      content.style.overflow = 'visible'
    },
  })
}

/**
 * closeAccordion — collapses a content element to zero height.
 */
export function closeAccordion(content: HTMLElement): gsap.core.Tween {
  const height = content.offsetHeight
  content.style.height = `${height}px`
  content.style.overflow = 'hidden'

  return gsap.to(content, {
    height: 0,
    opacity: 0,
    duration: DURATION.fast,
    ease: EASE.inOut,
  })
}
