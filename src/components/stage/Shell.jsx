import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SITE, RESUME_URL } from '../../data/projects'
import '../../styles/stage.css'

const FONTS = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap'

/** Page chrome: font, title, the accent page colour on <html> (or black with `theme="dark"`). */
export function useStage(title, theme = 'accent') {
  useEffect(() => {
    document.title = title
    const font = document.createElement('link')
    font.rel = 'stylesheet'
    font.href = FONTS
    document.head.appendChild(font)
    const cls = theme === 'dark' ? ['st-root', 'st-dark'] : ['st-root']
    document.documentElement.classList.add(...cls)
    return () => {
      font.remove()
      document.documentElement.classList.remove('st-root', 'st-dark')
    }
  }, [title, theme])
}

/** Round email + LinkedIn buttons (and Resume with `resume`), top right. */
export function Round({ tone = 'black', resume = false }) {
  return (
    <p className={`st-round st-round--${tone}`}>
      <a href={`mailto:${SITE.email}`} aria-label="Email Hazel">
        EM
      </a>
      <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Hazel on LinkedIn (opens in a new tab)">
        IN
      </a>
      {resume && (
        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" aria-label="Resume (opens in a new tab)">
          CV
        </a>
      )}
    </p>
  )
}

/** Top bar. Light pages: Work · About · Resume. Dark info page: Home on the left, Work · About in the middle. */
export function Top({ here, wordmark = true, tone = 'accent' }) {
  if (tone === 'dark') {
    return (
      <header className="st-top st-top--dark">
        <Link className="st-top__name" to="/">
          Home
        </Link>
        <nav className="st-top__nav" aria-label="Primary">
          <Link to="/work">Work</Link>
          <Link to="/about" aria-current={here === 'about' ? 'page' : undefined}>
            About
          </Link>
        </nav>
        <Round tone="accent" resume />
      </header>
    )
  }
  return (
    <header className="st-top">
      {wordmark ? (
        <Link className="st-top__name" to="/" aria-label="Hazel Jiang, home">
          Hazel Jiang
        </Link>
      ) : (
        <span />
      )}
      <nav className="st-top__nav" aria-label="Primary">
        <Link to="/work" aria-current={here === 'work' ? 'page' : undefined}>
          Work
        </Link>
        <Link to="/about" aria-current={here === 'about' ? 'page' : undefined}>
          About
        </Link>
        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
          Resume <span aria-hidden="true">↗</span>
          <span className="st-sr"> (opens in a new tab)</span>
        </a>
      </nav>
      <Round />
    </header>
  )
}
