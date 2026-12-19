import { useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArchiveFooter } from './ArchiveFooter'
import { SITE, RESUME_URL } from '../../data/rift'
import '../../styles/rift.css'
import '../../styles/folder.css'

const FONTS =
  'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&display=swap'

/** Shared chrome for rift homepage + work preview. */
export function RiftShell({ title, children, desk = false }) {
  useEffect(() => {
    document.title = title
    const font = document.createElement('link')
    font.rel = 'stylesheet'
    font.href = FONTS
    document.head.appendChild(font)
    if (desk) document.documentElement.classList.add('fd-root')
    const prev = document.body.style.background
    document.body.style.background = '#000'
    return () => {
      font.remove()
      document.documentElement.classList.remove('fd-root')
      document.body.style.background = prev
    }
  }, [title, desk])

  return (
    <div className="rf-root" id="top">
      <header className="rf-nav">
        <Link className="rf-nav__brand" to="/preview/rift">
          {SITE.name}
        </Link>
        <nav aria-label="Primary">
          <NavLink to="/preview/rift/work" className={({ isActive }) => (isActive ? 'is-on' : undefined)}>
            Work
          </NavLink>
          <Link to="/about">About</Link>
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
        </nav>
      </header>

      {children}

      <ArchiveFooter />
    </div>
  )
}
