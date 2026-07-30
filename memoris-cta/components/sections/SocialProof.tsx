'use client'

/**
 * SocialProof — CSS marquee of user-type pills.
 * Pure CSS animation — no JS needed.
 * "Trusted by researchers, developers, and founders"
 */

const pills = [
  'AI Researchers',
  'Frontend Engineers',
  'Product Designers',
  'Indie Hackers',
  'Technical Writers',
  'Data Scientists',
  'Founders',
  'Power Users',
  'Knowledge Workers',
  'Prompt Engineers',
]

export default function SocialProof() {
  // Duplicate for seamless infinite loop
  const doubled = [...pills, ...pills]

  return (
    <section className="py-12 border-y border-[rgba(54,8,2,0.06)] overflow-hidden" aria-label="Trusted by">
      <div className="max-w-[1200px] mx-auto px-6 mb-6">
        <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#ababab]">
          Trusted by
        </p>
      </div>

      {/* Marquee track */}
      <div
        className="flex gap-3 w-max"
        style={{ animation: 'marquee 24s linear infinite' }}
        aria-hidden="true"
      >
        {doubled.map((pill, i) => (
          <span
            key={`${pill}-${i}`}
            className="whitespace-nowrap text-sm font-medium text-[#360802] px-4 py-2 rounded-[9999px] border border-[rgba(54,8,2,0.1)] bg-[rgba(54,8,2,0.02)]"
          >
            {pill}
          </span>
        ))}
      </div>
    </section>
  )
}
