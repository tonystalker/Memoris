/**
 * animations/hero.ts — Hero entrance sequence timeline factory.
 * GSAP owns all major timelines (per motion ownership matrix).
 * Called once from HeroSequence.tsx via useGSAP.
 */

import { gsap, SplitText } from '@/lib/gsap'
import { DURATION, EASE, HERO_SEQUENCE } from '@/lib/tokens'

interface HeroElements {
  headline: Element
  subheadline: Element
  emailInput: Element
  cta: Element
  cards: Element[]
  scrollIndicator?: Element
}

/**
 * buildHeroTimeline — builds the master hero entrance timeline.
 * Sequence is defined by HERO_SEQUENCE token offsets.
 * Returns the timeline for external pause/play control.
 */
export function buildHeroTimeline(els: HeroElements): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: EASE.out } })

  // --- Headline: SplitText line reveal ---
  const headlineSplit = new SplitText(els.headline, {
    type: 'lines',
    linesClass: 'overflow-hidden',
  })

  // Wrap each line in an overflow:hidden container for clip reveal
  headlineSplit.lines.forEach((line) => {
    const wrapper = document.createElement('span')
    wrapper.style.cssText = 'display:block;overflow:hidden'
    line.parentNode?.insertBefore(wrapper, line)
    wrapper.appendChild(line)
  })

  gsap.set(headlineSplit.lines, { y: '110%' })
  gsap.set([els.subheadline, els.emailInput, els.cta], { opacity: 0, y: 24 })
  if (els.cards.length) gsap.set(els.cards, { opacity: 0, y: 40, scale: 0.96 })
  if (els.scrollIndicator) gsap.set(els.scrollIndicator, { opacity: 0, y: -8 })

  // t = 0.3s → headline lines reveal
  tl.to(
    headlineSplit.lines,
    {
      y: '0%',
      duration: DURATION.slow,
      stagger: HERO_SEQUENCE.headline2 - HERO_SEQUENCE.headline1,
      ease: EASE.out,
      onComplete: () => headlineSplit.revert(),
    },
    HERO_SEQUENCE.headline1
  )

  // t = 0.6s → subheadline
  tl.to(
    els.subheadline,
    { opacity: 1, y: 0, duration: DURATION.normal },
    HERO_SEQUENCE.subheadline
  )

  // t = 0.75s → email input
  tl.to(
    els.emailInput,
    { opacity: 1, y: 0, duration: DURATION.normal },
    HERO_SEQUENCE.emailInput
  )

  // t = 0.85s → CTA button
  tl.to(
    els.cta,
    { opacity: 1, y: 0, duration: DURATION.normal },
    HERO_SEQUENCE.cta
  )

  // t = 1.0s → floating cards stagger in
  if (els.cards.length) {
    tl.to(
      els.cards,
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: DURATION.slow,
        stagger: 0.1,
      },
      HERO_SEQUENCE.cards
    )
  }

  // t = 1.5s → scroll indicator bounces in
  if (els.scrollIndicator) {
    tl.to(
      els.scrollIndicator,
      { opacity: 1, y: 0, duration: DURATION.fast },
      HERO_SEQUENCE.scrollIndicator
    )
  }

  return tl
}

/**
 * buildCardFloat — continuous sine-wave float for a single card.
 * Each card gets a unique duration, amplitude, and delay.
 */
export function buildCardFloat(
  card: Element,
  options: {
    amplitude?: number
    duration?: number
    delay?: number
  } = {}
): gsap.core.Tween {
  const {
    amplitude = 14,
    duration = 6 + Math.random() * 6,
    delay = Math.random() * 4,
  } = options

  return gsap.to(card, {
    y: `-=${amplitude}`,
    duration,
    delay,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
  })
}
