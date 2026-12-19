import { Link } from 'react-router-dom'
import { ABOUT_COPY, DISCIPLINES, SITE, RESUME_URL } from '../../data/rift'

const year = new Date().getFullYear()

/**
 * Closing footer adapted from wildyriftian.com layout patterns:
 * discipline index, contact row, oversized name mark, copyright bar.
 * Hazel content/links only — no copied assets or branding.
 */
export function ArchiveFooter() {
  return (
    <footer className="rf-end" id="contact">
      <div className="rf-end__inner">
        <div className="rf-end__grid">
          <ol className="rf-end__disciplines" aria-label="Focus areas">
            {DISCIPLINES.map((d, i) => (
              <li key={d.id}>
                <span className="rf-end__n">{String(i + 1).padStart(2, '0')}</span>
                <span className="rf-end__label">{d.label}</span>
              </li>
            ))}
          </ol>

          <div className="rf-end__place">
            <p className="rf-end__place-k">{ABOUT_COPY.placeLabel}</p>
            <p className="rf-end__place-v">{ABOUT_COPY.place}</p>
            <p className="rf-end__place-c">{ABOUT_COPY.coords}</p>
          </div>
        </div>

        <nav className="rf-end__links" aria-label="Contact">
          <a href={`mailto:${SITE.email}`}>Email</a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
          <Link to="/preview/rift/work">Work</Link>
        </nav>

        <p className="rf-end__mark" aria-hidden="true">
          HAZELJIANGWORKS
        </p>

        <div className="rf-end__bar">
          <p>
            © {year} {SITE.name.toUpperCase()}
          </p>
          <Link to="/about">About</Link>
        </div>
      </div>
    </footer>
  )
}
