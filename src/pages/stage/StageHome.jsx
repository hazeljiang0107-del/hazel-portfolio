import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { CHAPTERS, COVERS } from '../../data/magazine'
import { Dots } from '../../components/stage/Dots'
import { Round, Top, useStage } from '../../components/stage/Shell'

const CLAIM = 'UX / product designer working on search, information architecture, and ecommerce.'

/** Work list: a dark sheet over the stage. Esc, Back or the backdrop close it. */
function WorkSheet({ onClose }) {
  const back = useRef(null)

  useEffect(() => {
    const prev = document.activeElement
    back.current?.focus()
    document.body.style.overflow = 'hidden'
    const key = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('keydown', key)
      document.body.style.overflow = ''
      prev?.focus?.()
    }
  }, [onClose])

  return (
    <div className="st-sheet" role="dialog" aria-modal="true" aria-labelledby="st-work-t">
      <header className="st-sheet__bar">
        <button type="button" className="st-sheet__back" onClick={onClose} ref={back}>
          Back
        </button>
        <h2 id="st-work-t">Work</h2>
        <Round tone="accent" />
      </header>
      <ol className="st-list">
        {CHAPTERS.map((c, i) => {
          const cover = COVERS[c.id]
          return (
            <li key={c.id} style={{ '--i': i }}>
              <Link className="st-card" to={c.links[0].to}>
                <img src={cover.src} width={cover.w} height={cover.h} alt="" loading={i < 3 ? 'eager' : 'lazy'} decoding="async" />
                <span className="st-card__body">
                  <span className="st-card__top">
                    <span className="st-card__t">{c.title}</span>
                    <span className="st-card__when">{c.when.split('·')[0].trim()}</span>
                  </span>
                  <span className="st-card__line">{c.line}</span>
                  <span className="st-card__tags">
                    {c.kind.split(' · ').map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                </span>
              </Link>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

/**
 * Homepage: one full-screen accent colour. Name in the corners, the intro inside a black orb that follows
 * the pointer over a dot grid. WORK opens the project list (the /work route shows the same screen).
 */
export default function StageHome() {
  const { pathname, hash } = useLocation()
  const go = useNavigate()
  const open = pathname === '/work'
  const [pulse, setPulse] = useState(0)
  useStage(open ? 'Work — Hazel Jiang' : 'Hazel Jiang — UX / Product Design Portfolio')

  if (hash === '#about') return <Navigate to="/about" replace />
  if (hash === '#contact') return <Navigate to="/about#contact" replace />

  return (
    <div className="st st-home">
      <a className="st-skip" href="#st-claim">
        Skip to intro
      </a>
      <div inert={open}>
        <Top wordmark={false} here={open ? 'work' : 'home'} />
        <Dots pulse={pulse}>
          <p id="st-claim" className="st-claim">
            {CLAIM}
          </p>
        </Dots>
        <h1 className="st-corners" aria-label="Hazel Jiang">
          <span aria-hidden="true" className="st-c st-c--tl">
            Hazel
          </span>
          <span aria-hidden="true" className="st-c st-c--tr">
            Jiang
          </span>
          <span aria-hidden="true" className="st-c st-c--bl">
            Design
          </span>
          <span aria-hidden="true" className="st-c st-c--br">
            2026
          </span>
        </h1>
        <p className="st-tab" aria-hidden="true">
          <b>H.</b>
          <span>Portfolio</span>
        </p>
        <button type="button" className="st-roundbtn" onClick={() => setPulse((n) => n + 1)} aria-label="Send a ripple through the dots">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 12a8 8 0 1 1-2.6-5.9" />
            <path d="M20 4v5h-5" />
          </svg>
        </button>
        <Link className="st-down" to="/about" aria-label="About, experience and contact">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 4v16M5 13l7 7 7-7" />
          </svg>
        </Link>
      </div>
      {open && <WorkSheet onClose={() => go('/')} />}
    </div>
  )
}
