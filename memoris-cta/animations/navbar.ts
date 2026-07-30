/**
 * animations/navbar.ts — Navbar glass transition and hover animations.
 * Motion One owns micro-interactions (per ownership matrix).
 * Direct DOM manipulation for performance — no React state changes.
 */

import { animate } from 'motion'
import { DURATION } from '@/lib/tokens'

/** Apply glass effect to navbar element */
export function applyGlass(el: HTMLElement) {
  animate(
    el,
    {
      backgroundColor: 'rgba(255, 255, 255, 0.85)',
      backdropFilter: 'blur(12px) saturate(1.5)',
      boxShadow: '0 1px 0 0 rgba(54, 8, 2, 0.06)',
    } as any,
    { duration: DURATION.fast, ease: [0.65, 0, 0.35, 1] }
  )
}

/** Remove glass effect from navbar element */
export function removeGlass(el: HTMLElement) {
  animate(
    el,
    {
      backgroundColor: 'rgba(255, 255, 255, 0)',
      backdropFilter: 'blur(0px)',
      boxShadow: '0 1px 0 0 rgba(54, 8, 2, 0)',
    } as any,
    { duration: DURATION.fast, ease: [0.65, 0, 0.35, 1] }
  )
}

/** Nav link underline hover — Motion One micro-interaction */
export function navLinkHoverIn(underline: HTMLElement) {
  animate(underline, { scaleX: 1, opacity: 1 }, { duration: DURATION.fast, ease: [0.22, 1, 0.36, 1] })
}

export function navLinkHoverOut(underline: HTMLElement) {
  animate(underline, { scaleX: 0, opacity: 0 }, { duration: DURATION.fast, ease: [0.22, 1, 0.36, 1] })
}
