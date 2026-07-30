'use client'

/**
 * Accordion — FAQ accordion with GSAP height animation.
 * Never uses CSS height:auto — measures and animates to actual height.
 * Accessible: aria-expanded, aria-controls, keyboard navigation.
 */

import { useRef, useState } from 'react'
import { openAccordion, closeAccordion } from '@/animations/faq'
import { clsx } from 'clsx'

export interface AccordionItem {
  id: string
  question: string
  answer: string
}

interface AccordionProps {
  items: AccordionItem[]
  className?: string
}

export default function Accordion({ items, className }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null)
  const contentRefs = useRef<Map<string, HTMLDivElement>>(new Map())

  const toggle = (id: string) => {
    const prevId = openId
    const nextId = prevId === id ? null : id

    // Close previous
    if (prevId) {
      const prevContent = contentRefs.current.get(prevId)
      if (prevContent) closeAccordion(prevContent)
    }

    // Open next
    if (nextId) {
      const nextContent = contentRefs.current.get(nextId)
      if (nextContent) openAccordion(nextContent)
    }

    setOpenId(nextId)
  }

  return (
    <div className={clsx('divide-y divide-[rgba(54,8,2,0.08)]', className)} role="list">
      {items.map((item) => {
        const isOpen = openId === item.id
        const contentId = `accordion-content-${item.id}`
        const triggerId = `accordion-trigger-${item.id}`

        return (
          <div key={item.id} role="listitem">
            <button
              id={triggerId}
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              aria-controls={contentId}
              className="w-full flex items-center justify-between py-5 text-left group"
            >
              <span className="text-base font-medium text-ink-roast pr-8 leading-snug group-hover:text-signal-orange transition-colors duration-200">
                {item.question}
              </span>
              {/* Chevron rotates on open */}
              <span
                className="shrink-0 transition-transform duration-300"
                style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                aria-hidden="true"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 3v10M3 8h10" stroke="#f73b20" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
            </button>

            <div
              id={contentId}
              role="region"
              aria-labelledby={triggerId}
              ref={(el) => {
                if (el) contentRefs.current.set(item.id, el)
              }}
              style={{ height: 0, overflow: 'hidden', opacity: 0 }}
            >
              <p className="text-sm leading-relaxed text-ink-roast opacity-70 pb-5 max-w-2xl">
                {item.answer}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
