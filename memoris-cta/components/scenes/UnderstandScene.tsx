'use client'

import { useRef } from 'react'
import { useChapterTrigger } from '@/hooks/useChapterTrigger'

export default function UnderstandScene() {
  const sectionRef = useRef<HTMLElement>(null)
  useChapterTrigger(sectionRef, 'UNDERSTAND')
  
  return (
    <section ref={sectionRef} className="h-[150vh] w-full relative z-10 pointer-events-none">
      <div className="sticky top-0 h-screen w-full flex items-center">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 w-full pointer-events-auto">
          <h2 className="text-heading md:text-heading-lg font-medium tracking-heading-lg text-ink-roast max-w-2xl leading-heading-lg">
            AI reads between the lines.
          </h2>
        </div>
      </div>
    </section>
  )
}
