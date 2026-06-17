import { AnimatePresence, motion } from 'framer-motion'
import { SECTIONS, CONTACT, TOTAL_POIS, CANYON_POIS } from '../journey'
import { useJourney } from '../state/JourneyContext'

const fade = (reduced: boolean) => ({
  initial: { opacity: 0, y: reduced ? 0 : 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: reduced ? 0 : -16 },
  transition: { duration: reduced ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] as const },
})

export function Overlay() {
  const { section, visited, healed, reducedMotion, scrollToOffset } = useJourney()
  const current = SECTIONS[section]
  const anim = fade(reducedMotion)

  return (
    <div className="pointer-events-none fixed inset-0 z-10 select-none">
      {/* ───────────── Hero ───────────── */}
      <AnimatePresence>
        {section === 0 && (
          <motion.div
            key="hero"
            {...anim}
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reducedMotion ? 0 : 0.4, duration: reducedMotion ? 0 : 1.6 }}
              className="mb-6 text-[0.68rem] tracking-[0.5em] uppercase text-amber-100/70"
            >
              A journey through the hidden world of software quality
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: reducedMotion ? 0 : 0.9, duration: reducedMotion ? 0 : 1.8, ease: 'easeOut' }}
              className="font-display text-[clamp(2.8rem,9vw,7rem)] leading-none font-semibold tracking-wide text-amber-50 drop-shadow-[0_4px_30px_rgba(0,0,0,0.55)]"
            >
              REEVAN D&rsquo;SOUZA
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reducedMotion ? 0 : 1.8, duration: reducedMotion ? 0 : 1.4 }}
              className="mt-4 text-base sm:text-lg font-light tracking-[0.3em] uppercase text-sky-100/90"
            >
              Software QA &amp; Test Engineer
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reducedMotion ? 0 : 2.6, duration: reducedMotion ? 0 : 1.4 }}
              className="font-display mt-8 text-xl sm:text-2xl italic text-amber-100/85"
            >
              Building quality into every release.
            </motion.p>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reducedMotion ? 0 : 3.4, duration: reducedMotion ? 0 : 1.2 }}
              onClick={() => scrollToOffset(SECTIONS[1].at + 0.035)}
              className="pointer-events-auto mt-12 rounded-full border border-amber-200/40 bg-black/20 px-8 py-3 text-[0.7rem] tracking-[0.4em] uppercase text-amber-100 backdrop-blur-md transition hover:bg-amber-200/15 hover:border-amber-200/70"
            >
              Begin the Journey
            </motion.button>
            <motion.div
              animate={reducedMotion ? {} : { y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
              className="absolute bottom-8 text-[0.62rem] tracking-[0.45em] uppercase text-white/45"
            >
              Scroll to travel
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ───────────── Section label ───────────── */}
      <AnimatePresence mode="wait">
        {current?.eyebrow && (
          <motion.div
            key={current.id}
            {...anim}
            className="absolute bottom-[12vh] left-6 sm:left-14"
          >
            <p className="text-[0.62rem] tracking-[0.45em] uppercase text-amber-200/65">{current.eyebrow}</p>
            {current.id === 'canyon' && (
              <p className="mt-1.5 text-[0.58rem] tracking-[0.25em] uppercase text-teal-200/60">
                Resolved · {healed.size} / {CANYON_POIS.length}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ───────────── Final scene ───────────── */}
      <AnimatePresence>
        {SECTIONS[section]?.id === 'summit' && (
          <motion.div
            key="summit"
            {...anim}
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
          >
            {/* Scrim so the finale stays readable against the rising sun */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_60%_at_50%_50%,rgba(10,18,26,0.62),rgba(10,18,26,0)_75%)]" />
            <h2 className="font-display text-[clamp(2rem,6vw,4.5rem)] font-semibold leading-tight text-amber-50 drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)]">
              {CONTACT.tagline}
            </h2>
            <p className="font-display mt-8 text-2xl sm:text-3xl text-amber-100">{CONTACT.name}</p>
            <p className="mt-2 text-sm tracking-[0.3em] uppercase text-sky-100/85">{CONTACT.role}</p>
            <p className="mt-1 text-xs tracking-[0.3em] uppercase text-white/55">{CONTACT.location}</p>
            <div className="pointer-events-auto mt-8 flex flex-col items-center gap-2 text-sm">
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noreferrer"
                className="text-sky-200/90 underline-offset-4 hover:underline"
              >
                {CONTACT.githubLabel}
              </a>
              <a href={`mailto:${CONTACT.email}`} className="text-sky-200/90 underline-offset-4 hover:underline">
                {CONTACT.email}
              </a>
            </div>
            <a
              href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Let's build something great")}`}
              className="pointer-events-auto mt-10 rounded-full border border-amber-200/50 bg-amber-200/10 px-9 py-3.5 text-[0.7rem] tracking-[0.4em] uppercase text-amber-100 backdrop-blur-md transition hover:bg-amber-200/25"
            >
              Let&rsquo;s Build Something Great
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ───────────── Progress rail ───────────── */}
      <div className="pointer-events-auto absolute right-4 sm:right-7 top-1/2 -translate-y-1/2 flex flex-col items-center gap-3">
        {SECTIONS.map((s, i) => (
          <button
            key={s.id}
            title={s.title ?? (s.id === 'hero' ? 'The Overlook' : 'The Summit')}
            aria-label={`Travel to ${s.title ?? s.id}`}
            onClick={() => scrollToOffset(s.at + (i === 0 ? 0 : 0.035))}
            className={`h-2.5 w-2.5 rounded-full border transition-all duration-500 ${
              i === section
                ? 'scale-125 border-amber-200 bg-amber-200 shadow-[0_0_12px_rgba(232,179,75,0.8)]'
                : 'border-white/40 bg-white/10 hover:bg-white/40'
            }`}
          />
        ))}
      </div>

      {/* ───────────── Discovery counter ───────────── */}
      <AnimatePresence>
        {section > 0 && SECTIONS[section]?.id !== 'summit' && (
          <motion.div
            key="discoveries"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.8 }}
            className="absolute bottom-6 right-6 sm:right-14 text-[0.62rem] tracking-[0.35em] uppercase text-white/50"
          >
            {visited.size} / {TOTAL_POIS} discoveries
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
