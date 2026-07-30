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
      className="font-medium text-[#360802] max-w-4xl mb-6 tracking-[0.01em] will-animate"
      style={{ fontSize: 'clamp(54px, 6.5vw, 106px)', lineHeight: 0.95 }}
    >
      Everything you save,
      <br />
      in one place you can
      <br />
      actually search.
    </h1>
  )
}
