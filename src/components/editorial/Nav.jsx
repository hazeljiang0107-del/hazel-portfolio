import { Link } from 'react-router-dom'
import { NAV, SITE } from '../../data/editorial'

/** Compact primary navigation for the editorial homepage preview. */
export function EdNav({ home = '/preview/editorial' }) {
  return (
    <header className="ed-nav">
      <Link className="ed-nav__brand" to={home}>
        {SITE.name}
      </Link>
      <nav aria-label="Primary">
        <ul className="ed-nav__list">
          {NAV.map((n) => (
            <li key={n.label}>
              {n.to ? (
                <Link to={n.to}>{n.label}</Link>
              ) : (
                <a href={n.href} target="_blank" rel="noopener noreferrer">
                  {n.label}
                  <span className="ed-nav__ext" aria-hidden="true">
                    ↗
                  </span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
