'use client'

/**
 * FinalCTA — Orange-Tinted Card with "Be first to try it" heading.
 * Shared EmailCapture component. GSAP entrance.
 */

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { sectionEntrance } from '@/animations/sections'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import EmailCapture from '@/components/ui/EmailCapture'

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useGSAP(() => {
    if (prefersReduced || !cardRef.current) return
    sectionEntrance(cardRef.current, { from: 'up', scale: true, start: 'top 80%' })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      id="waitlist"
      className="py-[80px] max-sm:py-14"
      aria-labelledby="cta-heading"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div
          ref={cardRef}
          className="rounded-[16px] p-14 max-w-2xl max-sm:p-8"
          style={{ backgroundColor: 'rgba(247,59,32,0.05)' }}
        >
          <h2
            id="cta-heading"
            className="font-medium text-[#360802] mb-3 leading-tight"
            style={{ fontSize: 44 }}
          >
            Be first to try it
          </h2>
          <p className="text-base leading-relaxed text-[#360802] opacity-70 mb-8 max-w-md">
            We're opening early access in small batches. Join now to get in early and lock in
            the early access price.
          </p>
          <EmailCapture
            buttonLabel="Get early access"
            successMessage="You're on the list. We'll email you when it's ready."
          />
        </div>
      </div>
    </section>
  )
}
