'use client'

/**
 * Features — 4 alternating feature blocks. Never identical layouts.
 * F1: right visual / left text
 * F2: left visual / right text
 * F3: centered full-width
 * F4: left text / right visual
 * Each enters with sectionEntrance factory (GSAP ScrollTrigger).
 */

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { staggerChildren } from '@/animations/sections'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface Feature {
  id: string
  number: string
  title: string
  description: string
  icon: React.ReactNode
  layout: 'text-left-visual-right' | 'visual-left-text-right' | 'centered' | 'wide'
  background?: string
}

const features: Feature[] = [
  {
    id: 'capture',
    number: '01',
    title: 'Capture anything, from anywhere',
    description:
      'Forward a screenshot, paste a link, or bookmark natively on X, Reddit, or LinkedIn. Memoris captures it all into one inbox — automatically.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="2" y="6" width="28" height="20" rx="3" stroke="#f73b20" strokeWidth="1.5" />
        <path d="M8 14l5 5 11-9" stroke="#f73b20" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    layout: 'text-left-visual-right',
  },
  {
    id: 'process',
    number: '02',
    title: 'AI tags everything automatically',
    description:
      'OCR reads your screenshots. AI extracts topics, entities, and relationships. Every save is semantically indexed the moment it arrives.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="8" stroke="#f73b20" strokeWidth="1.5" />
        <path d="M16 8v4M16 20v4M8 16h4M20 16h4" stroke="#f73b20" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="16" cy="16" r="2" fill="#f73b20" />
      </svg>
    ),
    layout: 'visual-left-text-right',
    background: '#f5ffbb',
  },
  {
    id: 'search',
    number: '03',
    title: 'Search in plain language',
    description:
      'Ask "papers I saved about transformer attention" and get back exactly what you saved — screenshots included. No folders. No tags. Just ask.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="14" cy="14" r="9" stroke="#f73b20" strokeWidth="1.5" />
        <path d="M21 21l7 7" stroke="#f73b20" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    layout: 'centered',
  },
  {
    id: 'agents',
    number: '04',
    title: 'Your AI agents can search it too',
    description:
      'Connect via MCP and let Claude, Cursor, or any MCP-compatible agent pull from your saved bookmarks and screenshots as live context.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="8" cy="16" r="3" stroke="#f73b20" strokeWidth="1.5" />
        <circle cx="24" cy="8" r="3" stroke="#f73b20" strokeWidth="1.5" />
        <circle cx="24" cy="24" r="3" stroke="#f73b20" strokeWidth="1.5" />
        <path d="M11 16h6M17 16l-5.5-7.5M17 16l-5.5 7.5" stroke="#f73b20" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    layout: 'text-left-visual-right',
    background: '#bcffbb',
  },
]

function FeatureVisual({ feature }: { feature: Feature }) {
  return (
    <div
      className="rounded-[16px] flex items-center justify-center h-64 lg:h-80"
      style={{ backgroundColor: feature.background ?? 'rgba(247,59,32,0.04)' }}
    >
      <div className="opacity-60">{feature.icon}</div>
    </div>
  )
}

function FeatureText({ feature }: { feature: Feature }) {
  return (
    <div>
      <span className="text-xs font-medium text-[#f73b20] tracking-[0.1em] uppercase mb-3 block">
        {feature.number}
      </span>
      <h3 className="font-medium text-[#360802] mb-4 leading-tight" style={{ fontSize: 33 }}>
        {feature.title}
      </h3>
      <p className="text-base leading-relaxed text-[#360802] opacity-70 max-w-md">
        {feature.description}
      </p>
    </div>
  )
}

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()

  useGSAP(() => {
    if (prefersReduced || !sectionRef.current) return
    const blocks = sectionRef.current.querySelectorAll('[data-feature-block]')
    blocks.forEach((block, i) => {
      staggerChildren(block as HTMLElement, {
        from: i % 2 === 0 ? 'left' : 'right',
        distance: 32,
        stagger: 0.12,
        start: 'top 80%',
        delay: 0,
      })
    })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      id="features"
      className="py-[80px] max-sm:py-14"
      aria-labelledby="features-heading"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section label */}
        <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#ababab] mb-16">
          What Memoris does
        </p>

        <div className="flex flex-col gap-24">
          {features.map((feature, i) => {
            if (feature.layout === 'centered') {
              return (
                <div key={feature.id} data-feature-block className="text-center max-w-2xl mx-auto">
                  <span className="text-xs font-medium text-[#f73b20] tracking-[0.1em] uppercase mb-3 block">
                    {feature.number}
                  </span>
                  <h3
                    className="font-medium text-[#360802] mb-4 leading-tight"
                    style={{ fontSize: 'clamp(33px, 4vw, 54px)' }}
                  >
                    {feature.title}
                  </h3>
                  <p className="text-base leading-relaxed text-[#360802] opacity-70">
                    {feature.description}
                  </p>
                </div>
              )
            }

            const isTextLeft =
              feature.layout === 'text-left-visual-right' || feature.layout === 'wide'
            return (
              <div
                key={feature.id}
                data-feature-block
                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${!isTextLeft ? 'lg:[&>*:first-child]:order-2' : ''}`}
              >
                {isTextLeft ? (
                  <>
                    <FeatureText feature={feature} />
                    <FeatureVisual feature={feature} />
                  </>
                ) : (
                  <>
                    <FeatureVisual feature={feature} />
                    <FeatureText feature={feature} />
                  </>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
