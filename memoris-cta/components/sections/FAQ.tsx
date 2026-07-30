'use client'

/**
 * FAQ — GSAP accordion with measured height animation.
 */

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { sectionEntrance } from '@/animations/sections'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import Accordion, { type AccordionItem } from '@/components/ui/Accordion'

const faqs: AccordionItem[] = [
  {
    id: 'what-is',
    question: 'What exactly does Memoris capture?',
    answer:
      'Memoris captures bookmarks, links, screenshots, and notes from anywhere — X, Reddit, LinkedIn, or any website. You can forward screenshots via a bot, paste URLs, or use our browser extension (coming soon).',
  },
  {
    id: 'how-search',
    question: 'How does the search actually work?',
    answer:
      'We use a combination of OCR (to extract text from screenshots), AI entity extraction, and semantic vector search. When you ask a question in plain language, we retrieve the most semantically similar items from your library — not just keyword matches.',
  },
  {
    id: 'mcp',
    question: 'What is MCP and how does it work with Memoris?',
    answer:
      'MCP (Model Context Protocol) is a standard that lets AI agents like Claude or Cursor query external tools. With Memoris MCP, your AI coding agent or research assistant can search your entire saved library as live context — without you having to copy-paste anything.',
  },
  {
    id: 'privacy',
    question: 'Is my data private?',
    answer:
      'Yes. Your saved content is stored encrypted and associated only with your account. We never use your data to train models. You can export or delete everything at any time.',
  },
  {
    id: 'pricing-q',
    question: 'When will Pro pricing be finalized?',
    answer:
      'The $7/mo price is our current early access estimate. It will be locked in before we launch publicly. Waitlist members will receive a discount on top of whatever the final price is.',
  },
]

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()

  useGSAP(() => {
    if (prefersReduced || !sectionRef.current) return
    const heading = sectionRef.current.querySelector('[data-faq-heading]')
    if (heading) sectionEntrance(heading as HTMLElement, { from: 'up', start: 'top 80%' })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} className="py-[120px] max-sm:py-20 relative z-10 bg-paper-white" aria-labelledby="faq-heading">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <p className="text-xs font-medium uppercase tracking-[0.1em] text-ash-grey mb-4">
          Questions
        </p>

        <h2
          id="faq-heading"
          className="text-heading md:text-heading-lg font-medium tracking-heading-lg text-ink-roast leading-heading-lg mb-16"
        >
          Common questions
        </h2>

        <div className="max-w-2xl">
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  )
}
