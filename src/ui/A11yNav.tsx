import { SECTIONS } from '../journey'
import { useJourney } from '../state/JourneyContext'

/**
 * Keyboard-accessible quick navigation. Hidden until it receives focus
 * (Tab from page load), then slides into view.
 */
export function A11yNav() {
  const { scrollToOffset } = useJourney()

  return (
    <nav
      aria-label="Journey quick navigation"
      className="fixed left-4 top-0 z-40 -translate-y-full rounded-b-xl bg-black/85 p-4 backdrop-blur transition-transform focus-within:translate-y-0"
    >
      <p className="mb-2 text-[0.62rem] tracking-[0.3em] uppercase text-white/60">Quick navigation</p>
      <ul className="flex flex-col gap-1">
        {SECTIONS.map((s, i) => (
          <li key={s.id}>
            <button
              onClick={() => scrollToOffset(s.at + (i === 0 ? 0 : 0.035))}
              className="w-full rounded px-2 py-1 text-left text-sm text-white/85 hover:bg-white/10"
            >
              {s.title ?? (s.id === 'hero' ? 'The Overlook' : 'The Summit')}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
