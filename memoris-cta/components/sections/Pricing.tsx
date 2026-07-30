'use client'

/**
 * Pricing — Free (outline) + Pro (filled) cards per design.md.
 * Each card has its own inline EmailCapture wired to the correct source.
 * Pro card has "Early access pricing" badge.
 * GSAP stagger entrance.
 */

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { staggerChildren } from '@/animations/sections'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import EmailCapture from '@/components/ui/EmailCapture'

const plans = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    description: 'Up to 50 saves/month, basic search',
    badge: null,
    source: 'pricing-free',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$7',
    description: 'Unlimited saves, screenshot OCR, MCP access',
    badge: 'Early access pricing',
    source: 'pricing-pro',
  },
]

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()

  useGSAP(() => {
    if (prefersReduced || !sectionRef.current) return
    const grid = sectionRef.current.querySelector('[data-pricing-grid]')
    if (grid) staggerChildren(grid as HTMLElement, { stagger: 0.12, from: 'up' })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="py-[120px] max-sm:py-20 relative z-10 bg-white"
      aria-labelledby="pricing-heading"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <p className="text-xs font-medium uppercase tracking-[0.1em] text-ash-grey mb-4">
          Pricing preview
        </p>

        <h2
          id="pricing-heading"
          className="font-medium text-ink-roast mb-16 leading-tight text-5xl md:text-6xl"
        >
          Simple pricing.
          <br />
          No surprises.
        </h2>

        <div data-pricing-grid className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-[16px] p-8 flex flex-col gap-5 bg-paper-white transition-all duration-500 hover:-translate-y-1 relative border ${plan.id === 'pro' ? 'border-signal-orange sm:scale-105 z-10 shadow-lg' : 'border-black/5 shadow-md mt-0 sm:mt-4 mb-0 sm:mb-4'}`}
            >
              <span className="text-sm font-medium uppercase tracking-[0.03em] text-ink-roast">
                {plan.name}
              </span>
              <p
                className="font-medium text-ink-roast leading-tight"
                style={{ fontSize: 33 }}
              >
                {plan.price}{' '}
                <span className="text-sm font-normal text-ash-grey">/mo</span>
              </p>
              <p className="text-sm leading-relaxed text-ink-roast opacity-80">
                {plan.description}
              </p>
              {plan.badge && (
                <span
                  className="self-start text-[11px] font-medium tracking-[0.04em] text-signal-orange px-3 py-1 rounded-full bg-[rgba(247,59,32,0.05)]"
                >
                  {plan.badge}
                </span>
              )}
              <div className="mt-auto pt-2">
                <EmailCapture
                  source={plan.source}
                  buttonLabel="Join the waitlist"
                  successMessage="You're on the list!"
                  className="w-full"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
