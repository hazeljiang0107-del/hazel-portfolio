import { useEffect, useRef } from 'react'
import { LightboxProvider, HeadCtx } from '../redesign/ui'
import { Header } from '../redesign/Chrome'
import { Footer } from '../redesign/Sections'
import { useReveal } from '../redesign/scrollFx'
import { RESUME_URL } from '../../data/projects'
import { MgHead } from './Head'
import { MgCursor } from './Cursor'
import '../../styles/redesign-preview.css'
import '../../styles/magazine.css'

/** Two typefaces for the whole site shell: Barlow Condensed (display) and Inter (text). */
const FONTS = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Inter:wght@400;500;600&display=swap'

/** Primary navigation, the same three links on every page. */
export const mgNav = (here) => [
  { label: 'Work', to: '/work', current: here === 'work' },
  { label: 'About', to: '/about', current: here === 'about' },
  { label: 'Resume', href: RESUME_URL, external: true },
]

/**
 * Shared shell for the homepage, /work and /about: fonts, header, footer, the labelled
 * cursor and scroll reveals. `brand` is where the name in the header goes (omit it on the
 * homepage, where it scrolls to the top).
 */
export function MgPage({ title, here, brand, skip = '#work', footerId = 'contact', children }) {
  const root = useRef(null)
  useReveal(root)

  useEffect(() => {
    document.title = title
    const font = document.createElement('link')
    font.rel = 'stylesheet'
    font.href = FONTS
    document.head.appendChild(font)
    document.documentElement.classList.add('rd-root')
    const id = window.location.hash.slice(1)
    if (!id) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    else requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    return () => {
      font.remove()
      document.documentElement.classList.remove('rd-root')
    }
  }, [title])

  /* Header state: clear at the top, tucked away while reading down, back on a solid bar when scrolling up. */
  useEffect(() => {
    const el = root.current
    if (!el) return undefined
    let last = window.scrollY
    let raf = 0
    const on = () => {
      raf = 0
      const y = window.scrollY
      if (y < 48) el.dataset.nav = 'top'
      else if (Math.abs(y - last) > 6) el.dataset.nav = y > last ? 'down' : 'up'
      last = y
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(on)
    }
    on()
    window.addEventListener('scroll', kick, { passive: true })
    return () => {
      window.removeEventListener('scroll', kick)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <LightboxProvider>
      <HeadCtx.Provider value={MgHead}>
        <div className="rd mg" id="top" data-nav="top" ref={root}>
          <a className="rd-skip" href={skip}>
            Skip to content
          </a>
          <Header nav={mgNav(here)} brand={brand} />
          <main>{children}</main>
          <Footer id={footerId} />
          <MgCursor />
        </div>
      </HeadCtx.Provider>
    </LightboxProvider>
  )
}
