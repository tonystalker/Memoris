'use client'

/**
 * HeroHeadline — The emotional centerpiece text.
 * Animation is delegated to HeroSequence (GSAP SplitText line reveal).
 * This component just renders the markup — HeroSequence drives the motion.
 */

export default function HeroHeadline() {
  return (
    <h1
      id="hero-headline"
      className="font-medium text-ink-roast max-w-4xl mb-10 tracking-[0.01em] will-animate"
      style={{ fontSize: 'clamp(44px, 5.5vw, 88px)', lineHeight: 1.02 }}
    >
      Everything you save,
      <br />
      in one place you can
      <br />
      actually search.
    </h1>
  )
}
