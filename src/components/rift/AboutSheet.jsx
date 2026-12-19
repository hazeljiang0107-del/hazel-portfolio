import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ABOUT_COPY, DISCIPLINES, SITE } from '../../data/rift'

/** Yellow punched about sheet — layout rhythm from wildyriftian.com, Hazel copy only. */
export function AboutSheet() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const d = DISCIPLINES[i]

  const prev = () => setI((n) => (n - 1 + DISCIPLINES.length) % DISCIPLINES.length)
  const next = () => setI((n) => (n + 1) % DISCIPLINES.length)

  return (
    <section className="rf-about" aria-labelledby="rf-about-h">
      <div className="rf-sheet">
        <div className="rf-sheet__holes" aria-hidden="true">
          <i /><i /><i /><i /><i />
        </div>

        <p className="rf-sheet__eyebrow">About</p>

        <div className="rf-sheet__grid">
          <h2 id="rf-about-h" className="rf-sheet__title">
            {SITE.name}
            <span> does</span>
          </h2>

          <div className="rf-sheet__right">
            <div className="rf-sheet__cycle" aria-live="polite">
              <button type="button" className="rf-sheet__arr" onClick={prev} aria-label="Previous discipline">
                &lt;
              </button>
              <div className="rf-sheet__word">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={d.id}
                    initial={reduce ? false : { y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reduce ? undefined : { y: -12, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {d.label}
                  </motion.span>
                </AnimatePresence>
              </div>
              <button type="button" className="rf-sheet__arr" onClick={next} aria-label="Next discipline">
                &gt;
              </button>
            </div>

            <p className="rf-sheet__body">{ABOUT_COPY.body}</p>
          </div>

          <p className="rf-sheet__cta">
            <Link to="/about">
              Read more <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>

        <div className="rf-sheet__meta">
          <span>{ABOUT_COPY.placeLabel}</span>
          <strong>{ABOUT_COPY.place}</strong>
          <em>{ABOUT_COPY.coords}</em>
        </div>
      </div>
    </section>
  )
}
