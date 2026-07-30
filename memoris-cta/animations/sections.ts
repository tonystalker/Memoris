/**
 * animations/sections.ts — Standard section entrance factory.
 * Every section uses this to ensure consistent scroll animation rhythm.
 * Alternate stagger directions to prevent monotony.
 */

import { gsap, ScrollTrigger } from '@/lib/gsap'
import { DURATION, EASE } from '@/lib/tokens'

type Direction = 'up' | 'left' | 'right' | 'none'

interface SectionEntranceOptions {
  /** Direction the element enters from */
  from?: Direction
  /** Distance to travel */
  distance?: number
  /** Stagger for child elements */
  stagger?: number
  /** ScrollTrigger start */
  start?: string
  /** Scale entrance (subtle) */
  scale?: boolean
  /** Delay before the animation */
  delay?: number
}

/**
 * sectionEntrance — animates a container element into view on scroll.
 * Returns the ScrollTrigger for manual control.
 */
export function sectionEntrance(
  element: Element,
  options: SectionEntranceOptions = {}
): ScrollTrigger {
  const {
    from = 'up',
    distance = 40,
    stagger = 0,
    start = 'top 80%',
    scale = true,
    delay = 0,
  } = options

  const fromVars: gsap.TweenVars = {
    opacity: 0,
    scale: scale ? 0.97 : 1,
    duration: DURATION.normal,
    ease: EASE.out,
    delay,
  }

  if (from === 'up') fromVars.y = distance
  if (from === 'left') fromVars.x = -distance
  if (from === 'right') fromVars.x = distance

  gsap.set(element, fromVars)

  const tween = gsap.to(element, {
    opacity: 1,
    y: 0,
    x: 0,
    scale: 1,
    duration: DURATION.normal,
    ease: EASE.out,
    delay,
    stagger,
  })

  const trigger = ScrollTrigger.create({
    trigger: element,
    start,
    animation: tween,
    toggleActions: 'play none none none',
    once: true,
  })

  return trigger
}

/**
 * staggerChildren — reveals direct children of a container with stagger.
 */
export function staggerChildren(
  container: Element,
  options: SectionEntranceOptions = {}
): gsap.core.Timeline {
  const {
    from = 'up',
    distance = 32,
    stagger = 0.12,
    start = 'top 80%',
    delay = 0,
  } = options

  const children = Array.from(container.children)

  const fromVars: gsap.TweenVars = {
    opacity: 0,
  }
  if (from === 'up') fromVars.y = distance
  if (from === 'left') fromVars.x = -distance
  if (from === 'right') fromVars.x = distance

  gsap.set(children, fromVars)

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start,
      toggleActions: 'play none none none',
      once: true,
    },
    delay,
  })

  tl.to(children, {
    opacity: 1,
    y: 0,
    x: 0,
    duration: DURATION.normal,
    stagger,
    ease: EASE.out,
  })

  return tl
}
