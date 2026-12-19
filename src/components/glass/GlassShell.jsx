import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { BASE, NAV, SITE } from '../../data/glassPreview'
import '../../styles/glass-preview.css'

const FONTS =
  'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Inter:wght@400;500;600&display=swap'

const fine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * One delegated pointer handler writes CSS variables; all motion is CSS, so nothing re-renders.
 *   [data-glow]     --mx/--my  specular highlight that follows the pointer
 *   [data-tilt]     --rx/--ry  small 3D tilt toward the pointer
 *   [data-parallax] --px/--py  -1..1 across the element, read by its layers
 *   .gl (root)      --ax/--ay  slow ambient light behind the glass
 */
function usePointer(root) {
  useEffect(() => {
    const el = root.current
    if (!el || !fine() || calm()) return undefined
    let raf = 0
    let ev = null

    const apply = () => {
      raf = 0
      if (!ev) return
      const { clientX: x, clientY: y, target } = ev
      el.style.setProperty('--ax', `${((x / window.innerWidth) * 100).toFixed(1)}%`)
      el.style.setProperty('--ay', `${((y / window.innerHeight) * 100).toFixed(1)}%`)

      const glow = target.closest?.('[data-glow]')
      if (glow) {
        const r = glow.getBoundingClientRect()
        glow.style.setProperty('--mx', `${(x - r.left).toFixed(0)}px`)
        glow.style.setProperty('--my', `${(y - r.top).toFixed(0)}px`)
      }
      const tilt = target.closest?.('[data-tilt]')
      if (tilt) {
        const r = tilt.getBoundingClientRect()
        const nx = (x - r.left) / r.width - 0.5
        const ny = (y - r.top) / r.height - 0.5
        tilt.style.setProperty('--rx', `${(-ny * 5).toFixed(2)}deg`)
        tilt.style.setProperty('--ry', `${(nx * 6).toFixed(2)}deg`)
      }
      const par = target.closest?.('[data-parallax]')
      if (par) {
        const r = par.getBoundingClientRect()
        par.style.setProperty('--px', (((x - r.left) / r.width - 0.5) * 2).toFixed(3))
        par.style.setProperty('--py', (((y - r.top) / r.height - 0.5) * 2).toFixed(3))
      }
    }

    const move = (e) => {
      ev = e
      if (!raf) raf = requestAnimationFrame(apply)
    }
    const out = (e) => {
      const t = e.target.closest?.('[data-tilt]')
      if (t && !t.contains(e.relatedTarget)) {
        t.style.setProperty('--rx', '0deg')
        t.style.setProperty('--ry', '0deg')
      }
      const p = e.target.closest?.('[data-parallax]')
      if (p && !p.contains(e.relatedTarget)) {
        p.style.setProperty('--px', '0')
        p.style.setProperty('--py', '0')
      }
    }
    el.addEventListener('pointermove', move, { passive: true })
    el.addEventListener('pointerout', out)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerout', out)
      cancelAnimationFrame(raf)
    }
  }, [root])
}

/** Adds `is-in` to [data-reveal] elements as they scroll into view. Content shows without JS. */
function useReveal(root) {
  useEffect(() => {
    const el = root.current
    if (!el) return undefined
    const items = el.querySelectorAll('[data-reveal]')
    if (calm() || !('IntersectionObserver' in window)) {
      items.forEach((n) => n.classList.add('is-in'))
      return undefined
    }
    el.classList.add('gl-js')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    items.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [root])
}

export function Shell({ title, children }) {
  const root = useRef(null)
  const { pathname, hash } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [inWork, setInWork] = useState(false)
  usePointer(root)
  useReveal(root)

  useEffect(() => {
    const font = document.createElement('link')
    font.rel = 'stylesheet'
    font.href = FONTS
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.append(font, meta)
    document.documentElement.classList.add('gl-root')
    return () => {
      font.remove()
      meta.remove()
      document.documentElement.classList.remove('gl-root')
    }
  }, [])

  useEffect(() => {
    document.title = title ? `${title} — ${SITE.name}` : `${SITE.name} — UX / Product Designer`
  }, [title])

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) requestAnimationFrame(() => target.scrollIntoView())
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const work = document.getElementById('work')
    setInWork(false)
    if (!work || !('IntersectionObserver' in window)) return undefined
    const io = new IntersectionObserver(([e]) => setInWork(e.isIntersecting), { rootMargin: '-45% 0px -45% 0px' })
    io.observe(work)
    return () => io.disconnect()
  }, [pathname])

  return (
    <div className="gl" ref={root}>
      {/* Chromium-only liquid refraction for the nav; other browsers keep the plain blur. */}
      <svg className="gl-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <filter id="gl-refract" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.02" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="18" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div className="gl-ambient" aria-hidden="true" />

      <a className="gl-skip" href="#main">
        Skip to content
      </a>
      <header className={`gl-head${scrolled ? ' is-scrolled' : ''}`}>
        <div className="gl-head__bar gl-glass gl-liquid" data-glow>
          <Link className="gl-head__name" to={BASE}>
            {SITE.name}
          </Link>
          <nav aria-label="Primary">
            <ul className="gl-nav">
              {NAV.map((n) => (
                <li key={n.label}>
                  {n.to?.includes('#') ? (
                    <Link to={n.to} aria-current={inWork ? 'true' : undefined}>
                      {n.label}
                    </Link>
                  ) : n.to ? (
                    <NavLink to={n.to}>{n.label}</NavLink>
                  ) : (
                    <a href={n.href} target="_blank" rel="noopener noreferrer">
                      {n.label}
                      <span aria-hidden="true"> ↗</span>
                      <span className="gl-sr"> (PDF, opens in a new tab)</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        {children}
      </main>

      <footer className="gl-foot" id="contact">
        <div className="gl-wrap">
          <div className="gl-foot__panel gl-glass" data-glow data-reveal>
            <p className="gl-label">Contact</p>
            <a className="gl-foot__mail" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            <ul className="gl-foot__links">
              <li>
                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                  Resume <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <Link to={`${BASE}/about`}>About</Link>
              </li>
            </ul>
          </div>
          <p className="gl-foot__fine">© 2026 {SITE.name}</p>
        </div>
      </footer>
    </div>
  )
}
