'use client'

/**
 * HeroFloatingCards — 4 knowledge cards floating with independent sine waves.
 * On desktop: positioned absolutely on the right side of hero.
 * On mobile: CSS floating animation (no Three.js).
 *
 * Each card has a unique amplitude, duration, and delay per the implementation plan.
 * GSAP owns the float animation. Mouse parallax: subtle tilt ±5°.
 */

import { useRef, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { buildCardFloat } from '@/animations/hero'
import { useMousePosition } from '@/hooks/useMousePosition'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface KnowledgeCard {
  id: string
  label: string
  source: string
  snippet: string
  icon: React.ReactNode
  color: string
  /** float parameters */
  amplitude: number
  floatDuration: number
  floatDelay: number
  /** Initial position relative to the container */
  top: string
  left?: string
  right?: string
}

const cards: KnowledgeCard[] = [
  {
    id: 'card-bookmark',
    label: 'Bookmark',
    source: 'x.com',
    snippet: 'The future of AI agents is context, not just capability.',
    icon: (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M10 1H4a1 1 0 00-1 1v10l4-2.5L11 12V2a1 1 0 00-1-1z" stroke="#f73b20" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    color: '#fff',
    amplitude: 12,
    floatDuration: 7,
    floatDelay: 0,
    top: '8%',
    right: '0%',
  },
  {
    id: 'card-screenshot',
    label: 'Screenshot',
    source: 'figma.com',
    snippet: 'Component audit — design tokens v2',
    icon: (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <rect x="1" y="2" width="12" height="9" rx="1.5" stroke="#f73b20" strokeWidth="1.2" />
        <circle cx="7" cy="6.5" r="1.8" stroke="#f73b20" strokeWidth="1.2" />
      </svg>
    ),
    color: '#fff',
    amplitude: 18,
    floatDuration: 9,
    floatDelay: 1.2,
    top: '36%',
    right: '8%',
  },
  {
    id: 'card-note',
    label: 'Note',
    source: 'memoris',
    snippet: 'Ideas for the MCP integration — vector search endpoint',
    icon: (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <rect x="1.5" y="1.5" width="11" height="11" rx="1.5" stroke="#f73b20" strokeWidth="1.2" />
        <path d="M4 5h6M4 7.5h4" stroke="#f73b20" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    color: '#f5ffbb',
    amplitude: 14,
    floatDuration: 11,
    floatDelay: 0.6,
    top: '62%',
    right: '2%',
  },
  {
    id: 'card-search',
    label: 'AI Result',
    source: 'search',
    snippet: '"papers about semantic search" → 14 results found',
    icon: (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <circle cx="6" cy="6" r="4.5" stroke="#f73b20" strokeWidth="1.2" />
        <path d="M9.5 9.5l2.5 2.5" stroke="#f73b20" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    color: '#bcffbb',
    amplitude: 10,
    floatDuration: 8,
    floatDelay: 2.0,
    top: '20%',
    right: '22%',
  },
]

export default function HeroFloatingCards() {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map())
  const mouse = useMousePosition()
  const prefersReduced = useReducedMotion()

  // Float animations
  useGSAP(() => {
    if (prefersReduced) return
    cards.forEach((card) => {
      const el = cardRefs.current.get(card.id)
      if (!el) return
      buildCardFloat(el, {
        amplitude: card.amplitude,
        duration: card.floatDuration,
        delay: card.floatDelay,
      })
    })
  }, { scope: containerRef })

  // Mouse parallax tilt (max ±5°)
  useEffect(() => {
    if (prefersReduced) return
    cards.forEach((card, i) => {
      const el = cardRefs.current.get(card.id)
      if (!el) return
      const depth = (i + 1) * 0.4
      const rotX = (mouse.y - 0.5) * -5 * depth
      const rotY = (mouse.x - 0.5) * 5 * depth
      el.style.transform = `${el.style.transform.replace(/rotateX.*/, '')} rotateX(${rotX}deg) rotateY(${rotY}deg)`
    })
  }, [mouse, prefersReduced])

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full"
      style={{ perspective: 800 }}
      id="hero-cards"
      aria-hidden="true"
    >
      {cards.map((card) => (
        <div
          key={card.id}
          id={card.id}
          ref={(el) => { if (el) cardRefs.current.set(card.id, el) }}
          className="absolute rounded-[16px] p-4 w-64 will-animate"
          style={{
            top: card.top,
            right: card.right,
            left: card.left,
            backgroundColor: card.color,
            boxShadow: 'rgba(0, 0, 0, 0.05) 0px 4px 24px 0px, rgba(0, 0, 0, 0.03) 0px 1px 4px 0px',
            transformStyle: 'preserve-3d',
            opacity: 0, // hidden until HeroSequence reveals
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            {card.icon}
            <span className="text-[11px] font-medium text-[#ababab] tracking-[0.05em] uppercase">
              {card.label}
            </span>
            <span className="ml-auto text-[10px] text-[#ababab]">{card.source}</span>
          </div>
          <p className="text-xs text-[#360802] leading-relaxed">{card.snippet}</p>
        </div>
      ))}
    </div>
  )
}
