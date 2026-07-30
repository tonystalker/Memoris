/**
 * GSAP plugin registration — centralized, called once.
 * Import this file at the top of any component that uses GSAP.
 * Never call gsap.registerPlugin() in individual components.
 */

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

export { gsap, ScrollTrigger, SplitText }
export default gsap
