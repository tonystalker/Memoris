'use client'

/**
 * UseCases — 3-column user type cards.
 * Developer / Researcher / Founder
 * Citrus / Mint / Linen Blush backgrounds per design.md
 */

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { staggerChildren } from '@/animations/sections'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const useCases = [
  {
    id: 'developer',
    type: 'Developer',
    headline: 'Your second brain for code context',
    description:
      'Save docs, Stack Overflow threads, and GitHub issues. Search them in natural language. Let your AI coding agent pull them as context via MCP.',
    bgClass: 'bg-citrus-wash',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 6l-2 12" stroke="#f73b20" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'researcher',
    type: 'Researcher',
    headline: 'All your papers. Actually searchable.',
    description:
      'Screenshot PDFs, save ArXiv links, clip key passages. Ask "papers about diffusion models from last month" and get them back instantly.',
    bgClass: 'bg-mint-wash',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="2" width="14" height="18" rx="2" stroke="#f73b20" strokeWidth="1.4" />
        <path d="M7 7h6M7 11h4M17 8l4 4-4 4" stroke="#f73b20" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'founder',
    type: 'Founder',
    headline: 'Never lose a competitor insight again',
    description:
      'Bookmark competitor landing pages, tweet threads, and product launches. Build a searchable intelligence layer for your company.',
    bgClass: 'bg-linen-blush',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 3l2 6h6l-5 4 2 6-5-3.5L7 19l2-6-5-4h6z" stroke="#f73b20" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export default function UseCases() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()

  useGSAP(() => {
    if (prefersReduced || !sectionRef.current) return
    const grid = sectionRef.current.querySelector('[data-use-cases-grid]')
    if (grid) staggerChildren(grid as HTMLElement, { stagger: 0.12, from: 'up' })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      className="py-[120px] max-sm:py-20 relative z-10 bg-paper-white"
      aria-labelledby="use-cases-heading"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <p className="text-xs font-medium uppercase tracking-[0.1em] text-ash-grey mb-4">
          Who it's for
        </p>

        <h2
          id="use-cases-heading"
          className="text-heading md:text-heading-lg font-medium tracking-heading-lg text-ink-roast leading-heading-lg mb-16 max-w-2xl"
        >
          Built for people who think in tabs.
        </h2>

        <div data-use-cases-grid className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {useCases.map((uc, i) => (
            <div
              key={uc.id}
              className={`group relative overflow-hidden rounded-[16px] ${uc.bgClass} p-8 flex flex-col gap-6 transition-all duration-500 hover:shadow-md hover:-translate-y-1 cursor-crosshair`}
            >
              {/* Subtle hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-signal-orange/0 to-signal-orange/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="text-ash-grey group-hover:text-signal-orange transition-colors duration-300">
                  {uc.icon}
                </div>
              </div>
              
              <div className="relative z-10 mt-auto pt-24">
                <span className="text-xs font-medium uppercase tracking-[0.06em] text-ink-roast mb-2 block">
                  {uc.type}
                </span>
                <h3 className="text-heading-sm font-medium text-ink-roast leading-heading-sm tracking-heading-sm mb-3">
                  {uc.headline}
                </h3>
                <p className="text-sm leading-relaxed text-ink-roast/60">
                  {uc.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
