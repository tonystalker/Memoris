/**
 * animations/text.ts — SplitText reveal factories.
 * GSAP owns all text animation (per motion ownership matrix).
 * Import gsap from lib/gsap (plugins pre-registered).
 */

import { gsap, SplitText, ScrollTrigger } from '@/lib/gsap'
import { DURATION, EASE } from '@/lib/tokens'

interface TextRevealOptions {
  /** Trigger element for ScrollTrigger */
  trigger?: Element | string
  /** Delay before starting (seconds) */
  delay?: number
  /** Stagger between words/lines */
  stagger?: number
  /** Start position for ScrollTrigger */
  start?: string
}

/**
 * revealByLines — splits text into lines, reveals each with clipPath + y.
 * Used for hero headline and section headings.
 */
export function revealByLines(
  element: Element,
  options: TextRevealOptions = {}
): gsap.core.Timeline {
  const {
    trigger = element,
    delay = 0,
    stagger = 0.12,
    start = 'top 85%',
  } = options

  const split = new SplitText(element, { type: 'lines', linesClass: 'split-line' })

  // Wrap lines for clip-path reveal
  split.lines.forEach((line) => {
    const wrapper = document.createElement('div')
    wrapper.style.overflow = 'hidden'
    line.parentNode?.insertBefore(wrapper, line)
    wrapper.appendChild(line)
  })

  const tl = gsap.timeline({
    scrollTrigger: trigger !== element ? undefined : {
      trigger,
      start,
      toggleActions: 'play none none none',
    },
    delay,
    onComplete: () => split.revert(),
  })

  gsap.set(split.lines, { y: '110%', opacity: 0 })

  tl.to(split.lines, {
    y: '0%',
    opacity: 1,
    duration: DURATION.slow,
    stagger,
    ease: EASE.out,
  })

  return tl
}

/**
 * revealByWords — splits text into words, reveals with stagger.
 * Used for section headings on scroll.
 */
export function revealByWords(
  element: Element,
  options: TextRevealOptions = {}
): gsap.core.Timeline {
  const { delay = 0, stagger = 0.05, start = 'top 85%' } = options

  const split = new SplitText(element, { type: 'words' })

  gsap.set(split.words, { y: 30, opacity: 0 })

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: element,
      start,
      toggleActions: 'play none none none',
    },
    delay,
    onComplete: () => split.revert(),
  })

  tl.to(split.words, {
    y: 0,
    opacity: 1,
    duration: DURATION.normal,
    stagger,
    ease: EASE.out,
  })

  return tl
}

/**
 * fadeReveal — simple fade + translateY entrance for body text.
 */
export function fadeReveal(
  element: Element | Element[],
  options: TextRevealOptions & { y?: number } = {}
): gsap.core.Tween {
  const { delay = 0, y = 24, start = 'top 88%' } = options

  const els = Array.isArray(element) ? element : [element]

  gsap.set(els, { y, opacity: 0 })

  return gsap.to(els, {
    y: 0,
    opacity: 1,
    duration: DURATION.normal,
    delay,
    ease: EASE.out,
    scrollTrigger: {
      trigger: els[0],
      start,
      toggleActions: 'play none none none',
    },
  })
}

/** Kill all ScrollTriggers associated with a container */
export function killTextTriggers(container: Element) {
  ScrollTrigger.getAll()
    .filter((t) => container.contains(t.trigger as Element))
    .forEach((t) => t.kill())
}
