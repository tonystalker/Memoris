'use client'

/**
 * Hero section — assembles all hero sub-components.
 * Left: headline + subheadline + email input + CTA + scroll indicator
 * Right: HeroFloatingCards (desktop only)
 * HeroSequence runs the entrance timeline.
 */

import HeroHeadline from '@/components/hero/HeroHeadline'
import HeroFloatingCards from '@/components/hero/HeroFloatingCards'
import HeroSequence from '@/components/hero/HeroSequence'
import EmailCapture from '@/components/ui/EmailCapture'
import Button from '@/components/ui/Button'

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden"
      aria-labelledby="hero-headline"
    >
      <HeroSequence />

      <div className="max-w-[1200px] mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — editorial content */}
          <div className="flex flex-col">
            <HeroHeadline />

            {/* Subheadline */}
            <p
              id="hero-sub"
              className="text-base leading-relaxed text-[#360802] opacity-70 max-w-md mb-8 will-animate"
              style={{ opacity: 0 }}
            >
              Bookmarks, screenshots, and links — captured automatically, tagged with AI,
              and searchable the moment you need them. Even your AI agents can search it.
            </p>

            {/* Email input */}
            <div id="hero-input" className="mb-4 will-animate" style={{ opacity: 0 }}>
              <EmailCapture buttonLabel="Get early access" />
            </div>

            {/* Social proof micro-line */}
            <p
              id="hero-cta"
              className="text-xs text-[#ababab] will-animate"
              style={{ opacity: 0 }}
            >
              Join 400+ researchers, developers, and founders on the waitlist.
            </p>

            {/* Scroll indicator */}
            <div
              id="hero-scroll-indicator"
              className="mt-16 hidden md:flex items-center gap-2 will-animate"
              style={{ opacity: 0 }}
              aria-hidden="true"
            >
              <span className="text-xs text-[#ababab] tracking-[0.05em] uppercase">Scroll</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                style={{ animation: 'scroll-bounce 2s ease-in-out infinite' }}
              >
                <path d="M8 3v10M4 9l4 4 4-4" stroke="#ababab" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          {/* Right — floating knowledge cards (desktop) */}
          <div className="relative hidden lg:block h-[500px]">
            <HeroFloatingCards />
          </div>
        </div>
      </div>
    </section>
  )
}
