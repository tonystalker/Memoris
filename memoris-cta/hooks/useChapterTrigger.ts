import { useUniverseStore, Chapter } from '@/components/universe/UniverseStore'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from '@/lib/gsap'

export function useChapterTrigger(ref: React.RefObject<HTMLElement | null>, chapter: Chapter) {
  const setChapter = useUniverseStore(state => state.setChapter)
  
  useGSAP(() => {
    if (!ref.current) return
    
    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 50%',
      end: 'bottom 50%',
      onEnter: () => setChapter(chapter),
      onEnterBack: () => setChapter(chapter),
    })

    return () => trigger.kill()
  }, { scope: ref })
}
