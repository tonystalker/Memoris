'use client'

/**
 * useLenis — returns the Lenis instance for programmatic scroll.
 * Import from 'lenis/react' — NOT @studio-freight (deprecated).
 */

import { useLenis as useReactLenis } from 'lenis/react'
import type { Lenis } from 'lenis'

export function useLenis() {
  return useReactLenis() as Lenis | undefined
}
