import { create } from 'zustand'

export type Chapter = 'HERO' | 'CAPTURE' | 'UNDERSTAND' | 'CONNECT' | 'SEARCH' | 'UNIVERSE'

interface UniverseState {
  activeChapter: Chapter
  scrollProgress: number // 0 to 1 progress within the entire page if needed
  setChapter: (chapter: Chapter) => void
  setScrollProgress: (progress: number) => void
}

export const useUniverseStore = create<UniverseState>((set) => ({
  activeChapter: 'HERO',
  scrollProgress: 0,
  setChapter: (chapter) => set({ activeChapter: chapter }),
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
}))
