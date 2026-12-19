import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useReduced } from '../redesign/scrollFx'
import { Arrow } from '../redesign/ui'
import { SITE, CHAPTERS, COVERS, TICKER, ABOUT } from '../../data/magazine'
import { FilmRoll } from './FilmRoll'
import { RESUME_URL } from '../../data/projects'
import { Hand, Marquee, useInView, useTorn } from './paper'

/* ───────────── cover: left film + collage name + side copy ───────────── */
export function Cover() {
  const root = useRef(null)
  const reduce = useReduced()

  useEffect(() => {
    const el = root.current
    if (!el || reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined
    let raf = 0
    const on = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--mx', ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3))
        el.style.setProperty('--my', ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3))
      })
    }
    window.addEventListener('pointermove', on, { passive: true })
    return () => {
      window.removeEventListener('pointermove', on)
      cancelAnimationFrame(raf)
    }
  }, [reduce])

  return (
    <section className="rd-hero mg-hero mg-hero--cut" ref={root} aria-labelledby="rd-h1">
      <div className="mg-mast" aria-hidden="true">
        <span>Portfolio</span>
        <span>Issue 01</span>
        <span>Ann Arbor</span>
      </div>

      <div className="mg-hero__stage">
        <FilmRoll className="mg-hero__film" label="" />

        <div className="mg-hero__side">
          <h1 id="rd-h1" className="mg-h1 mg-h1--hero">
            <span>Hazel</span>
            <span>Jiang</span>
          </h1>
          <p className="mg-hero__role">UX / Product Designer</p>
          <p className="rd-hero__tag mg-hero__tag">{SITE.tagline}</p>
          <p className="rd-hero__status">
            <span className="rd-dot" aria-hidden="true" />
            {SITE.status} · Ann Arbor
          </p>
          <p className="rd-hero__links mg-hero__links">
            <Link className="rd-link" to="/about">
              About me <Arrow />
            </Link>
            <a className="rd-link" href="#work">
              Selected work <span aria-hidden="true">↓</span>
            </a>
            <Link className="rd-link" to="/work">
              All work <Arrow />
            </Link>
            <a className="rd-link" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
              Resume <Arrow />
            </a>
          </p>

          <figure className="mg-desk__polaroid mg-hero__polaroid">
            <img src={ABOUT.portrait} alt={ABOUT.portraitAlt} width="1024" height="768" loading="eager" decoding="async" />
            <figcaption>
              <Hand rot={-4}>{SITE.name}</Hand>
            </figcaption>
          </figure>
        </div>
      </div>

      <Marquee items={TICKER} label="Projects in this issue" className="mg-hero__ticker" />
    </section>
  )
}

/* ───────────── contents (a ripped notebook page) ───────────── */
export function Contents({ chapters = CHAPTERS, id }) {
  const page = useRef(null)
  const peek = useRef(null)
  const reduce = useReduced()
  const [on, setOn] = useState(null)
  const seen = useInView(page, { threshold: 0.15 })
  const clip = useTorn(7, { top: true, bottom: true, amp: 12 })
  const fine = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

  useEffect(() => {
    if (on === null || reduce || !fine) return undefined
    let x = 0
    let y = 0
    let tx = 0
    let ty = 0
    let raf = 0
    const el = peek.current
    const loop = () => {
      x += (tx - x) * 0.18
      y += (ty - y) * 0.18
      if (el) el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(-4deg)`
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.4 ? requestAnimationFrame(loop) : 0
    }
    const move = (e) => {
      tx = e.clientX + 28
      ty = e.clientY - 70
      if (!x && !y) {
        x = tx
        y = ty
      }
      if (!raf) raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move)
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(raf)
    }
  }, [on, reduce, fine])

  return (
    <section id={id} className="mg-toc" aria-labelledby="mg-toc-t">
      <div className={`mg-toc__sheet${seen ? ' is-in' : ''}`} ref={page}>
        <div className="mg-toc__page" style={{ clipPath: clip }}>
          <header className="mg-toc__head">
            <p className="mg-folio">
              <b>In this issue</b>
            </p>
            <h2 id="mg-toc-t" className="mg-toc__t">
              Contents
            </h2>
            <Hand className="mg-toc__hand" rot={-5} underline>
              start anywhere
            </Hand>
          </header>
          <ol className="mg-toc__list" onPointerLeave={() => setOn(null)}>
            {chapters.map((c, i) => (
              <li key={c.id} style={{ '--i': i }}>
                <a href={`#${c.id}`} onPointerEnter={() => setOn(c.id)} onFocus={() => setOn(c.id)} onBlur={() => setOn(null)} data-cursor="go">
                  <b>{c.n}</b>
                  <span className="mg-toc__name">{c.title.replace(/ Redesign$| Shopify Theme System$/, '')}</span>
                  <em>
                    {c.role} · {c.when}
                  </em>
                  <i aria-hidden="true">→</i>
                </a>
              </li>
            ))}
            {chapters.length < CHAPTERS.length && (
              <li style={{ '--i': chapters.length }}>
                <Link to="/work" data-cursor="go">
                  <b>→</b>
                  <span className="mg-toc__name">All work</span>
                  <em>{CHAPTERS.length - chapters.length} more projects</em>
                  <i aria-hidden="true">→</i>
                </Link>
              </li>
            )}
          </ol>
        </div>
      </div>
      {on && fine && !reduce && (
        <img key={on} ref={peek} className="mg-toc__peek" src={COVERS[on].src} width={COVERS[on].w} height={COVERS[on].h} alt="" aria-hidden="true" />
      )}
    </section>
  )
}

/* ───────────── footer ticker ───────────── */
export function FooterTicker() {
  return <Marquee items={[SITE.status, SITE.email, 'Ann Arbor']} tone="paper" speed={46} className="mg-foot-ticker" label="Contact" />
}
