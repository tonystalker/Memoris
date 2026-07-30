'use client'

import { useRef } from 'react'
import { useChapterTrigger } from '@/hooks/useChapterTrigger'

export default function HeroScene() {
  const sectionRef = useRef<HTMLElement>(null)
  useChapterTrigger(sectionRef, 'HERO')
  
  return (
    <section ref={sectionRef} className="h-screen w-full flex items-center pointer-events-none relative z-10">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 w-full pointer-events-auto">
        <h1 className="text-display font-medium tracking-display text-ink-roast max-w-4xl leading-display mb-6">
          Unlock collective wisdom.
        </h1>
        <p className="text-subheading font-medium tracking-subheading text-ink-roast max-w-2xl mb-8">
          Everything you save, in one place you can actually search.
        </p>
        <a 
          href="#waitlist" 
          className="inline-flex items-center text-signal-orange text-body font-medium rounded-lg p-2 hover:bg-[rgba(247,59,32,0.05)] transition-colors"
        >
          Get Started
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="ml-2">
            <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  )
}
