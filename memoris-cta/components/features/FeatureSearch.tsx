'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export default function FeatureSearch() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useGSAP(() => {
    if (prefersReduced || !containerRef.current) return
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 })
    
    const cursor = containerRef.current.querySelector('.search-cursor')
    const query = containerRef.current.querySelector('.search-query')
    const results = containerRef.current.querySelectorAll('.search-result')
    const highlights = containerRef.current.querySelectorAll('.search-highlight')
    
    // Split query text into characters for typing effect
    if (query) {
      const text = "papers about transformers"
      query.innerHTML = text.split('').map(char => `<span class="opacity-0">${char}</span>`).join('')
    }
    const chars = containerRef.current.querySelectorAll('.search-query span')

    tl.set(results, { opacity: 0, y: 10 })
      .set(highlights, { backgroundColor: 'transparent' })
      
      // Blinking cursor
      .to(cursor, { opacity: 0, duration: 0.1, repeat: 4, yoyo: true })
      
      // Typing effect
      .to(chars, { opacity: 1, duration: 0.05, stagger: 0.05, ease: 'none' })
      
      // Search results pop in
      .to(results, { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, ease: 'power2.out', delay: 0.2 })
      
      // Highlight semantic matches
      .to(highlights, { backgroundColor: 'rgba(247,59,32,0.15)', duration: 0.3, stagger: 0.1, delay: 0.2 })
      
      // Hold and reset
      .to([results, chars], { opacity: 0, duration: 0.3, delay: 2.5 })
      .set(cursor, { opacity: 1 })

  }, { scope: containerRef })

  return (
    <div ref={containerRef} className="relative w-full h-full rounded-[16px] bg-[#f8f9fa] overflow-hidden flex items-center justify-center p-6 shadow-inner">
      <div className="w-full max-w-[300px]">
        {/* Search Bar */}
        <div className="w-full h-12 bg-white rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.06)] border border-gray-100 flex items-center px-4 gap-3 mb-4 z-20 relative">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f73b20" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <div className="flex-1 flex items-center">
            <span className="search-query text-sm text-ink-roast font-medium" />
            <span className="search-cursor w-[2px] h-4 bg-signal-orange ml-0.5" />
          </div>
        </div>

        {/* Search Results */}
        <div className="space-y-3 relative z-10">
          <div className="search-result bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-medium text-ash-grey uppercase tracking-wide">PDF Bookmark</span>
              <span className="text-[10px] text-ash-grey">2 months ago</span>
            </div>
            <div className="text-sm font-medium text-ink-roast mb-1">Attention is All You Need</div>
            <div className="text-xs text-gray-500 leading-relaxed">
              We propose a new simple network architecture, the <span className="search-highlight transition-colors rounded px-0.5">Transformer</span>, based solely on attention mechanisms...
            </div>
          </div>

          <div className="search-result bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-medium text-ash-grey uppercase tracking-wide">Note</span>
              <span className="text-[10px] text-ash-grey">Last week</span>
            </div>
            <div className="text-sm font-medium text-ink-roast mb-1">LLM Architecture Ideas</div>
            <div className="text-xs text-gray-500 leading-relaxed">
              Need to read more <span className="search-highlight transition-colors rounded px-0.5">papers on multi-head attention</span> to understand how context windows can scale...
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
