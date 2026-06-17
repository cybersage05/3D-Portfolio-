import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import gsap from 'gsap'
import { TOTAL_POIS } from '../journey'
import { worldUniforms } from '../experience/uniforms'

interface JourneyState {
  section: number
  setSection: (i: number) => void
  activePoi: string | null
  openPoi: (id: string) => void
  closePoi: () => void
  visited: Set<string>
  healed: Set<string>
  heal: (id: string) => void
  reducedMotion: boolean
  setScrollEl: (el: HTMLElement) => void
  scrollToOffset: (offset: number) => void
}

const JourneyCtx = createContext<JourneyState | null>(null)

export function useJourney(): JourneyState {
  const ctx = useContext(JourneyCtx)
  if (!ctx) throw new Error('useJourney must be used inside JourneyProvider')
  return ctx
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

export function JourneyProvider({ children, reducedMotion }: { children: ReactNode; reducedMotion: boolean }) {
  const [section, setSection] = useState(0)
  const [activePoi, setActivePoi] = useState<string | null>(null)
  const [visited, setVisited] = useState<Set<string>>(() => new Set())
  const [healed, setHealed] = useState<Set<string>>(() => new Set())
  const scrollElRef = useRef<HTMLElement | null>(null)

  const openPoi = useCallback((id: string) => {
    setActivePoi(id)
    setVisited((prev) => {
      if (prev.has(id)) return prev
      const next = new Set(prev)
      next.add(id)
      return next
    })
  }, [])

  const closePoi = useCallback(() => setActivePoi(null), [])

  const heal = useCallback((id: string) => {
    setHealed((prev) => {
      if (prev.has(id)) return prev
      const next = new Set(prev)
      next.add(id)
      return next
    })
    setActivePoi(null)
  }, [])

  // Discovery raises the world's energy — streams flow faster, machines wake.
  useEffect(() => {
    gsap.to(worldUniforms.uEnergy, {
      value: 0.35 + 0.65 * (visited.size / TOTAL_POIS),
      duration: 1.4,
      ease: 'power2.out',
    })
  }, [visited])

  const setScrollEl = useCallback((el: HTMLElement) => {
    scrollElRef.current = el
  }, [])

  const scrollToOffset = useCallback(
    (offset: number) => {
      const el = scrollElRef.current
      if (!el) return
      el.scrollTo({
        top: (el.scrollHeight - el.clientHeight) * offset,
        behavior: reducedMotion ? 'auto' : 'smooth',
      })
    },
    [reducedMotion],
  )

  const value = useMemo<JourneyState>(
    () => ({
      section,
      setSection,
      activePoi,
      openPoi,
      closePoi,
      visited,
      healed,
      heal,
      reducedMotion,
      setScrollEl,
      scrollToOffset,
    }),
    [section, activePoi, openPoi, closePoi, visited, healed, heal, reducedMotion, setScrollEl, scrollToOffset],
  )

  return <JourneyCtx.Provider value={value}>{children}</JourneyCtx.Provider>
}
