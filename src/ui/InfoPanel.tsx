import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { POIS, REGION_COLORS, REGION_LABELS } from '../journey'
import { useJourney } from '../state/JourneyContext'
import { ArchDiagram } from './ArchDiagram'
import { STLCDiagram } from './STLCDiagram'

/** Floating glass panel that opens when a landmark is discovered. */
export function InfoPanel() {
  const { activePoi, closePoi, heal, healed, reducedMotion } = useJourney()
  const poi = POIS.find((p) => p.id === activePoi)

  const isSpecial = poi?.kind === 'arch-diagram' || poi?.kind === 'stlc'

  useEffect(() => {
    if (!activePoi) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePoi()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activePoi, closePoi])

  return (
    <AnimatePresence>
      {poi && (
        <motion.aside
          key={poi.id}
          role="dialog"
          aria-modal="true"
          aria-label={poi.title}
          initial={{ opacity: 0, x: reducedMotion ? 0 : 48, scale: reducedMotion ? 1 : 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: reducedMotion ? 0 : 32, scale: reducedMotion ? 1 : 0.98 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`glass fixed right-4 sm:right-10 top-1/2 z-30 -translate-y-1/2 rounded-2xl p-7 ${
            isSpecial
              ? 'w-[min(95vw,30rem)] max-h-[85vh] overflow-y-auto'
              : 'w-[min(92vw,25rem)]'
          }`}
        >
          <p
            className="text-[0.6rem] tracking-[0.4em] uppercase"
            style={{ color: REGION_COLORS[poi.region] }}
          >
            {REGION_LABELS[poi.region]}
          </p>
          <h3 className="font-display mt-3 text-3xl font-semibold leading-tight text-amber-50">{poi.title}</h3>
          <div className="mt-4 space-y-3">
            {poi.lines.map((line, i) => (
              <p key={i} className="text-sm leading-relaxed text-white/80">
                {line}
              </p>
            ))}
          </div>

          {/* Interactive diagrams */}
          {poi.kind === 'arch-diagram' && <ArchDiagram />}
          {poi.kind === 'stlc' && <STLCDiagram />}

          {poi.kind === 'anomaly' && !healed.has(poi.id) && (
            <button
              onClick={() => heal(poi.id)}
              className="mt-6 w-full rounded-full border border-teal-300/50 bg-teal-400/10 py-2.5 text-[0.68rem] tracking-[0.35em] uppercase text-teal-200 transition hover:bg-teal-400/20"
            >
              Mark as Resolved
            </button>
          )}
          {poi.kind === 'anomaly' && healed.has(poi.id) && (
            <p className="mt-6 text-center text-[0.68rem] tracking-[0.35em] uppercase text-teal-300/90">
              ✓ Resolved — the investigation closes
            </p>
          )}

          <button
            onClick={closePoi}
            aria-label="Close panel"
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            ✕
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
