import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SELECTED } from '../../data/rift'

/**
 * Selected work as plastic archive sleeves + metadata.
 * Visual language from the editorial archive sleeve grid; meta lines kept readable.
 */
export function ArchiveSelected() {
  const [hover, setHover] = useState(SELECTED[0]?.id)

  return (
    <section className="rf-arch" id="selected" aria-labelledby="rf-arch-h">
      <header className="rf-arch__run">
        <h2 id="rf-arch-h">Archive</h2>
        <p>001 — {String(SELECTED.length).padStart(3, '0')}</p>
      </header>

      <ul className="rf-arch__grid">
        {SELECTED.map((p) => (
          <li
            key={p.id}
            className={`rf-sleeve${hover === p.id ? ' is-on' : ''}`}
            onPointerEnter={() => setHover(p.id)}
            onFocusCapture={() => setHover(p.id)}
          >
            <Link to={p.to} className="rf-sleeve__hit" aria-label={`${p.title}, open case study`}>
              <span className="rf-sleeve__plastic">
                <span className="rf-sleeve__mat">
                  <img src={p.cover.src} alt={p.cover.alt} width={p.cover.w} height={p.cover.h} loading="lazy" decoding="async" />
                </span>
              </span>
              <span className="rf-sleeve__open" aria-hidden="true">
                Open
              </span>
            </Link>

            <div className="rf-sleeve__meta">
              <p className="rf-sleeve__id">
                <b>{p.n}</b> {p.title}
              </p>
              <p className="rf-sleeve__desc">{p.description}</p>
              <p className="rf-sleeve__type">{p.meta}</p>
            </div>
          </li>
        ))}
      </ul>

      <p className="rf-arch__more">
        <Link to="/work">
          View all work <span aria-hidden="true">↗</span>
        </Link>
      </p>
    </section>
  )
}
