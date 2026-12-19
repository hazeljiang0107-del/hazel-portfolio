import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CHAPTERS, COVERS } from '../../data/magazine'

const short = (t) => t.replace(/ Redesign$| Shopify Theme System$/, '')

/**
 * Binder spread. Left page: every project in a clear sleeve on a grid mat. Right page: the index
 * and a detail card. Hovering or focusing a sleeve or a row makes that project the active one.
 */
export function Spread({ chapters = CHAPTERS }) {
  const [active, setActive] = useState(chapters[0].id)
  const cur = chapters.find((c) => c.id === active) || chapters[0]
  const cover = COVERS[cur.id]
  const total = String(chapters.length).padStart(3, '0')

  const pick = (id) => () => setActive(id)

  return (
    <section id="work" className="ar" aria-labelledby="ar-t">
      <div className="ar-bind">
        {/* left page: sleeves */}
        <div className="ar-pg ar-pg--l">
          <p className="ar-run">
            <span>Archive</span>
            <span>001 — {total}</span>
          </p>
          <ul className="ar-sleeves">
            {chapters.map((c) => {
              const cv = COVERS[c.id]
              return (
                <li key={c.id} className={`ar-sleeve${c.id === active ? ' is-on' : ''}`} onPointerEnter={pick(c.id)}>
                  <Link to={c.links[0].to} tabIndex={-1} data-cursor="open" aria-label={`${c.title}: read case study`}>
                    <span className="ar-mat">
                      <img src={cv.src} width={cv.w} height={cv.h} alt="" loading="lazy" decoding="async" />
                    </span>
                    <span className="ar-tag">
                      <b>{c.n}</b>
                      <span>{short(c.title)}</span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="ar-spine" aria-hidden="true" />

        {/* right page: index + detail card */}
        <div className="ar-pg ar-pg--r">
          <p className="ar-run">
            <span id="ar-t">Selected work</span>
            <span>Index</span>
          </p>
          <ol className="ar-index" onPointerLeave={pick(chapters[0].id)}>
            {chapters.map((c) => (
              <li key={c.id} className={c.id === active ? 'is-on' : undefined}>
                <Link to={c.links[0].to} onPointerEnter={pick(c.id)} onFocus={pick(c.id)} data-cursor="open">
                  <b>{c.n}</b>
                  <span className="ar-index__t">{short(c.title)}</span>
                  <em>{c.when}</em>
                  <i aria-hidden="true">→</i>
                </Link>
              </li>
            ))}
          </ol>

          <article className="ar-card" key={cur.id} aria-live="polite">
            <div className="ar-card__pic">
              <img src={cover.src} width={cover.w} height={cover.h} alt={cover.alt} decoding="async" />
            </div>
            <div className="ar-card__txt">
              <p className="ar-card__lab">Detail card · {cur.n}</p>
              <h3>{short(cur.title)}</h3>
              <p className="ar-card__line">{cur.line}</p>
              <dl>
                <div>
                  <dt>Role</dt>
                  <dd>{cur.role}</dd>
                </div>
                <div>
                  <dt>When</dt>
                  <dd>{cur.when}</dd>
                </div>
                {cur.kind && (
                  <div>
                    <dt>Type</dt>
                    <dd>{cur.kind}</dd>
                  </div>
                )}
              </dl>
              <Link className="ar-card__go" to={cur.links[0].to} data-cursor="open">
                {cur.links[0].label} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
