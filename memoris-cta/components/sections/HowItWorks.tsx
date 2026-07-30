'use client'

/**
 * HowItWorks — 01/02/03 steps with GSAP ScrollTrigger stagger.
 * Desktop: horizontal pin with scrub (step reveals as you scroll).
 * Mobile: vertical stack.
 */

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { DURATION, EASE } from '@/lib/tokens'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useViewport } from '@/hooks/useViewport'

const steps = [
  {
    number: '01',
    title: 'Save it',
    description:
      'Forward a screenshot, link, or note to the bot — or bookmark natively on X, Reddit, or LinkedIn.',
  },
  {
    number: '02',
    title: 'We process it',
    description:
      'OCR reads your screenshots. AI tags everything and indexes it for semantic search — automatically.',
  },
  {
    number: '03',
    title: 'Ask for it',
    description:
      'Search in plain language, or let your AI agent pull it in as context via MCP.',
  },
]

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()
  const viewport = useViewport()

  useGSAP(() => {
    if (prefersReduced || !sectionRef.current) return
    const stepEls = sectionRef.current.querySelectorAll('[data-step]')

    if (viewport === 'desktop') {
      // Stagger steps on scroll — not a hard pin, just sequential reveal
      gsap.from(stepEls, {
        opacity: 0,
        y: 32,
        stagger: 0.15,
        duration: DURATION.normal,
        ease: EASE.out,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
          once: true,
        },
      })
    } else {
      // Mobile: simple fade-up each step
      stepEls.forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 24,
          duration: DURATION.normal,
          ease: EASE.out,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
            once: true,
          },
        })
      })
    }

    return () => ScrollTrigger.getAll().forEach((t) => t.kill())
  }, { scope: sectionRef, dependencies: [prefersReduced, viewport] })

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="py-[80px] max-sm:py-14"
      aria-labelledby="how-heading"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#ababab] mb-16">
          How it works
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step) => (
            <div key={step.number} data-step className="flex flex-col gap-4">
              <span className="text-sm font-medium text-[#f73b20] tracking-[0.05em]">
                {step.number}
              </span>
              <h3 className="font-medium text-[#360802] leading-tight" style={{ fontSize: 33 }}>
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#360802] opacity-70">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
