'use client'

/**
 * Navbar — transparent → glass on scroll > 60px.
 * Motion One owns the glass transition micro-interaction.
 * Magnetic CTA button (useMagneticButton via Button component).
 */

import { useRef, useEffect } from 'react'
import { applyGlass, removeGlass } from '@/animations/navbar'
import { useScrollY } from '@/hooks/useScrollProgress'
import Button from '@/components/ui/Button'

const GLASS_THRESHOLD = 60

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null)
  const scrollY = useScrollY()
  const wasGlass = useRef(false)

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    const shouldBeGlass = scrollY > GLASS_THRESHOLD

    if (shouldBeGlass && !wasGlass.current) {
      applyGlass(nav)
      wasGlass.current = true
    } else if (!shouldBeGlass && wasGlass.current) {
      removeGlass(nav)
      wasGlass.current = false
    }
  }, [scrollY])

  const scrollToWaitlist = () => {
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      ref={navRef}
      className="fixed top-0 inset-x-0 z-50"
      style={{ backgroundColor: 'rgba(255,255,255,0)' }}
    >
      <nav
        className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Wordmark */}
        <a
          href="/"
          className="text-base font-medium tracking-[0.02em] text-ink-roast hover:text-signal-orange transition-colors duration-200"
          aria-label="Memoris home"
        >
          Memoris
        </a>

        {/* Nav links — desktop */}
        <div className="hidden md:flex items-center gap-8">
          {(['Features', 'How it works', 'Pricing'] as const).map((label) => {
            const href = `#${label.toLowerCase().replace(/\s+/g, '-')}`
            return (
              <a
                key={label}
                href={href}
                className="relative text-body text-ink-roast opacity-60 hover:opacity-100 transition-opacity duration-200 group"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                {label}
                <span className="absolute -bottom-0.5 left-0 w-full h-px bg-signal-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </a>
            )
          })}
        </div>

        {/* CTA */}
        <Button variant="primary" onClick={scrollToWaitlist}>
          Get early access
        </Button>
      </nav>
    </header>
  )
}
