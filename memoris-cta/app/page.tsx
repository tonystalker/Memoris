/**
 * page.tsx — assembles all sections in the order from the implementation plan.
 * Server Component (no 'use client'). Three.js is lazy-loaded via dynamic().
 */

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import KnowledgeUniverse from '@/components/universe/KnowledgeUniverse'
import BackgroundAmbient from '@/components/layout/BackgroundAmbient'

// We will build these scenes next
import HeroScene from '@/components/scenes/HeroScene'
import CaptureScene from '@/components/scenes/CaptureScene'
import UnderstandScene from '@/components/scenes/UnderstandScene'
import ConnectScene from '@/components/scenes/ConnectScene'
import SearchScene from '@/components/scenes/SearchScene'

import UseCases from '@/components/sections/UseCases'
import Pricing from '@/components/sections/Pricing'
import FAQ from '@/components/sections/FAQ'

export default function Page() {
  return (
    <>
      <BackgroundAmbient />
      <KnowledgeUniverse />

      {/* The main scroll container for the UI layers */}
      <div className="relative z-10 pointer-events-none">
        <Navbar />

        <main id="main-content" className="flex flex-col">
          <HeroScene />
          <CaptureScene />
          <UnderstandScene />
          <ConnectScene />
          <SearchScene />
          
          <div className="bg-paper-white pointer-events-auto">
            <UseCases />
            <Pricing />
            <FAQ />
            <Footer />
          </div>
        </main>
      </div>
    </>
  )
}
