/**
 * Animation tokens — single source of truth for all timing and easing.
 * Every GSAP timeline, Motion One animation, and CSS transition must reference these.
 * Never invent durations or easings outside this file.
 */

export const DURATION = {
  /** Hover states, micro-interactions, instant feedback */
  fast: 0.25,
  /** Standard section entrances, card reveals */
  normal: 0.6,
  /** Hero paragraph, large text reveals, slow parallax */
  slow: 1.2,
  /** Hero headline sequence, full-page entrances */
  hero: 2.4,
  /** Continuous floating cards — randomized per card */
  float: { min: 6, max: 12 },
} as const

export const EASE = {
  /** Primary easing — all entrances and exits */
  out: 'cubic-bezier(.22,1,.36,1)',
  /** Smooth transitions between states */
  inOut: 'cubic-bezier(.65,0,.35,1)',
  /** Magnetic button release — spring overshoot */
  spring: 'cubic-bezier(.34,1.56,.64,1)',
  /** Shader uniforms, continuous loops */
  linear: 'none',
} as const

export const DELAY = {
  /** No delay — immediate response */
  hover: 0,
  /** Between staggered text characters/words */
  stagger: 0.08,
  /** Between section sub-elements */
  section: 0.15,
  /** Floating cards — use GSAP random() to prevent sync */
  float: 'random(0, 4)',
} as const

/** Hero animation sequence offsets (seconds from t=0) */
export const HERO_SEQUENCE = {
  background: 0,
  headline1: 0.3,
  headline2: 0.45,
  subheadline: 0.6,
  emailInput: 0.75,
  cta: 0.85,
  cards: 1.0,
  scrollIndicator: 1.5,
} as const
