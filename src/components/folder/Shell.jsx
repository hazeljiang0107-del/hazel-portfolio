import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { SITE, RESUME_URL } from '../../data/projects'
import '../../styles/folder.css'

/** Light serif for titles, mono for labels, Inter for reading. */
const FONTS =
  'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;1,6..72,300&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500&display=swap'

/** Fonts, document title and the page colour on <html>. */
export function useFolder(title) {
  useEffect(() => {
    document.title = title
    const font = document.createElement('link')
    font.rel = 'stylesheet'
    font.href = FONTS
    document.head.appendChild(font)
    document.documentElement.classList.add('fd-root')
    return () => {
      font.remove()
      document.documentElement.classList.remove('fd-root')
    }
  }, [title])
}

/** Hash links: scroll to the section and move focus there so keyboard users follow along. */
export function jump(e, id) {
  const el = document.getElementById(id)
  if (!el) return
  e?.preventDefault()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
  history.replaceState(null, '', `#${id}`)
}

const ext = { target: '_blank', rel: 'noopener noreferrer' }
const NewTab = () => <span className="fd-sr"> (opens in a new tab)</span>

function Header() {
  return (
    <header className="fd-head">
      <nav aria-label="Primary" className="fd-grid">
        <Link to="/">Hazel Jiang</Link>
        <NavLink to="/work">Work</NavLink>
        <NavLink to="/about">About</NavLink>
        <a href={RESUME_URL} {...ext}>
          Resume ↗<NewTab />
        </a>
      </nav>
    </header>
  )
}

export function CopyEmail() {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email)
      setDone(true)
      setTimeout(() => setDone(false), 1800)
    } catch {
      window.location.href = `mailto:${SITE.email}`
    }
  }
  return (
    <button type="button" onClick={copy}>
      <span aria-live="polite">{done ? 'Copied ✓' : 'Copy email'}</span>
    </button>
  )
}

function Footer() {
  return (
    <footer id="contact" className="fd-foot" aria-labelledby="fd-contact-t">
      <h2 id="fd-contact-t" className="fd-sr">
        Contact
      </h2>
      <ul className="fd-grid fd-foot__links">
        <li>
          <a href={`mailto:${SITE.email}`}>Email</a>
        </li>
        <li>
          <CopyEmail />
        </li>
        <li>
          <a href={SITE.linkedin} {...ext}>
            LinkedIn ↗<NewTab />
          </a>
        </li>
        <li>
          <a href={RESUME_URL} {...ext}>
            Resume ↗<NewTab />
          </a>
        </li>
      </ul>
      <p className="fd-foot__mark" aria-hidden="true">
        HAZELJIANG
      </p>
      <p className="fd-grid fd-foot__small">
        <span>© 2026 Hazel Jiang</span>
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </p>
    </footer>
  )
}

export function FolderPage({ title, skip = '#main', children }) {
  useFolder(title)
  return (
    <div className="fd">
      <a className="fd-skip" href={skip}>
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </div>
  )
}
