'use client'

/**
 * EmailCapture — Shared email input + CTA used across Hero, Pricing, and FinalCTA.
 * One component, one endpoint. Never duplicated.
 * Accessible: aria-label, aria-live success, keyboard submit.
 */

import { useState, useId } from 'react'
import { animate } from 'motion'
import { clsx } from 'clsx'

interface EmailCaptureProps {
  /** Label text for the CTA button */
  buttonLabel?: string
  /** Message shown on successful submission */
  successMessage?: string
  /** Called with the email after validation — wire to your backend here */
  onSubmit?: (email: string) => Promise<void> | void
  /** Extra wrapper class */
  className?: string
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export default function EmailCapture({
  buttonLabel = 'Get early access',
  successMessage = "You're on the list. We'll email you when it's ready.",
  onSubmit,
  className,
}: EmailCaptureProps) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const inputId = useId()
  const successId = useId()

  const handleSubmit = async () => {
    if (!isValidEmail(email)) {
      setError(true)
      // Shake animation via Motion One
      const input = document.getElementById(inputId)
      if (input) {
        animate(input, { x: [0, -8, 8, -6, 6, 0] }, { duration: 0.4 })
      }
      setTimeout(() => setError(false), 600)
      return
    }

    setLoading(true)
    try {
      if (onSubmit) {
        await onSubmit(email.trim())
      } else {
        // Default: log to console until backend is wired
        console.log('[Memoris] Email captured:', email.trim())
        await new Promise((r) => setTimeout(r, 400))
      }
      setSubmitted(true)
    } catch {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div
        id={successId}
        role="status"
        aria-live="polite"
        className={clsx(
          'flex items-center gap-2 text-sm font-medium text-signal-orange',
          className
        )}
        style={{ animation: 'fadeInUp 0.4s cubic-bezier(.22,1,.36,1) both' }}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="10" fill="#f73b20" />
          <path d="M6 10.5l2.5 2.5L14 8" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>{successMessage}</span>
        <style>{`@keyframes fadeInUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`}</style>
      </div>
    )
  }

  return (
    <div className={clsx('flex flex-wrap items-center gap-3', className)}>
      <div className="relative">
        {/* Mail icon — left: 16px, input left-padding: 48px per design.md spec */}
        <svg
          className="absolute top-1/2 -translate-y-1/2 pointer-events-none"
          style={{ left: 16 }}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <rect x="1" y="3" width="14" height="10" rx="2" stroke="#ababab" strokeWidth="1.25" />
          <path d="M1 5.5l7 4.5 7-4.5" stroke="#ababab" strokeWidth="1.25" strokeLinecap="round" />
        </svg>

        <input
          id={inputId}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder="you@email.com"
          aria-label="Email address"
          aria-invalid={error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          disabled={loading}
          className={clsx(
            'text-subheading font-medium tracking-subheading rounded-[16px] bg-[rgba(247,59,32,0.05)] text-ink-roast',
            'placeholder:text-ash-grey outline-none border-none w-80 max-sm:w-full',
            'transition-shadow duration-200 focus:shadow-[0_0_0_2px_rgba(247,59,32,0.15)]',
            'disabled:opacity-60',
            error && 'shadow-[0_0_0_2px_rgba(247,59,32,0.4)]'
          )}
          style={{ padding: '17.6px 16px 6.4px 48px' }}
        />
        {error && (
          <span id={`${inputId}-error`} className="sr-only">
            Please enter a valid email address
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        disabled={loading}
        aria-busy={loading}
        className="text-sm font-medium tracking-[0.03em] text-white bg-signal-orange rounded-[12px] border-none cursor-pointer whitespace-nowrap transition-all duration-200 hover:bg-[#f84d35] hover:-translate-y-0.5 hover:shadow-[rgba(247,59,32,0.1)_0px_8px_24px_0px] active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed"
        style={{ padding: '8px 16px' }}
      >
        {loading ? 'Sending…' : buttonLabel}
      </button>
    </div>
  )
}
