'use client'

/**
 * Pricing — Free (outline) + Pro (filled) cards per design.md.
 * Both buttons scroll to #waitlist.
 * Pro card has "Early access pricing" badge.
 * GSAP stagger entrance.
 */

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { staggerChildren } from '@/animations/sections'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import Button from '@/components/ui/Button'

const plans = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    description: 'Up to 50 saves/month, basic search',
    badge: null,
    variant: 'ghost' as const,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$7',
    description: 'Unlimited saves, screenshot OCR, MCP access',
    badge: 'Early access pricing',
    variant: 'primary' as const,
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
      className="py-[80px] max-sm:py-14"
      aria-labelledby="pricing-heading"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#ababab] mb-4">
          Pricing preview
        </p>

        <h2
          id="pricing-heading"
          className="font-medium text-[#360802] mb-16 leading-tight"
          style={{ fontSize: 44 }}
        >
          Simple pricing.
          <br />
          No surprises.
        </h2>

        <div data-pricing-grid className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="rounded-[16px] p-8 flex flex-col gap-4 bg-white transition-all duration-300 hover:-translate-y-1"
              style={{ boxShadow: 'rgba(0, 0, 0, 0.05) 0px -4px 16px 0px' }}
            >
              <span className="text-sm font-medium uppercase tracking-[0.03em] text-[#360802]">
                {plan.name}
              </span>
              <p
                className="font-medium text-[#360802] leading-tight"
                style={{ fontSize: 33 }}
              >
                {plan.price}{' '}
                <span className="text-sm font-normal text-[#ababab]">/mo</span>
              </p>
              <p className="text-sm leading-relaxed text-[#360802] opacity-80">
                {plan.description}
              </p>
              {plan.badge && (
                <span
                  className="self-start text-[11px] font-medium tracking-[0.04em] text-[#f73b20] px-3 py-1 rounded-full"
                  style={{ backgroundColor: 'rgba(247,59,32,0.05)' }}
                >
                  {plan.badge}
                </span>
              )}
              <div className="mt-auto pt-2">
                <Button variant={plan.variant} href="#waitlist" className="w-full justify-center">
                  Join the waitlist
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
