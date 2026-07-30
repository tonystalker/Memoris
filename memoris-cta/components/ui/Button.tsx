'use client'

/**
 * Button — Magnetic primary/ghost CTA button.
 * Motion One owns hover micro-interactions.
 * useMagneticButton handles the magnetic pull.
 *
 * Usage:
 *   <Button variant="primary" onClick={...}>Get early access</Button>
 *   <Button variant="ghost" href="#waitlist">Join the waitlist</Button>
 */

import { useRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { animate } from 'motion'
import { useMagneticButton } from '@/hooks/useMagneticButton'
import { clsx } from 'clsx'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style */
  variant?: 'primary' | 'ghost'
  /** Render as anchor scrolling to section id */
  href?: string
  children: ReactNode
  /** Extra class names */
  className?: string
}

export default function Button({
  variant = 'primary',
  href,
  children,
  className,
  onClick,
  ...rest
}: ButtonProps) {
  const magneticRef = useMagneticButton<HTMLButtonElement>({ strength: 0.25, radius: 70 })
  const innerRef = useRef<HTMLSpanElement>(null)

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (href) {
      e.preventDefault()
      const target = document.querySelector(href)
      target?.scrollIntoView({ behavior: 'smooth' })
    }
    onClick?.(e)
  }

  const handleMouseEnter = () => {
    if (!innerRef.current) return
    animate(
      innerRef.current,
      { y: -2 },
      { duration: 0.25, easing: 'cubic-bezier(.22,1,.36,1)' }
    )
  }

  const handleMouseLeave = () => {
    if (!innerRef.current) return
    animate(
      innerRef.current,
      { y: 0 },
      { duration: 0.5, easing: 'cubic-bezier(.34,1.56,.64,1)' }
    )
  }

  const baseStyles = 'relative inline-flex items-center justify-center rounded-[12px] text-sm font-medium tracking-[0.03em] cursor-pointer select-none transition-shadow duration-300 overflow-hidden'

  const variantStyles = {
    primary: 'bg-[#f73b20] text-white border-0 hover:bg-[#f84d35] hover:shadow-[rgba(247,59,32,0.15)_0px_8px_24px_0px]',
    ghost: 'bg-transparent text-[#f73b20] border border-[#f73b20] hover:bg-[rgba(247,59,32,0.05)]',
  }

  return (
    <button
      ref={magneticRef}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={clsx(baseStyles, variantStyles[variant], className)}
      style={{ padding: '8px 16px' }}
      {...rest}
    >
      <span ref={innerRef} className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </button>
  )
}
