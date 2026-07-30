'use client'

import { useRef } from 'react'
import { useChapterTrigger } from '@/hooks/useChapterTrigger'
import EmailCapture from '@/components/ui/EmailCapture'

export default function HeroScene() {
  const sectionRef = useRef<HTMLElement>(null)
  useChapterTrigger(sectionRef, 'HERO')
  
  return (
    <section
      ref={sectionRef}
      id="waitlist"
      className="h-screen w-full flex items-center pointer-events-none relative z-10"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 w-full pointer-events-auto">
        <h1 className="text-display font-medium tracking-display text-ink-roast max-w-4xl leading-display mb-6">
          Unlock collective wisdom.
        </h1>
        <p className="text-subheading font-medium tracking-subheading text-ink-roast max-w-2xl mb-10">
          Everything you save, in one place you can actually search.
        </p>
        <EmailCapture
          source="hero"
          buttonLabel="Get early access"
          successMessage="You're on the list — we'll email you when it's ready."
        />
      </div>
    </section>
  )
}
