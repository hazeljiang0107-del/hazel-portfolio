import { Link } from 'react-router-dom'
import { SELECTED } from '../../data/rift'

const tones = ['bone', 'amber', 'ink']

/** Stacked folder featured work — pattern from wildyriftian.com, Hazel projects only. */
export function FeaturedFolders() {
  return (
    <section className="rf-feat" aria-labelledby="rf-feat-h">
      <h2 id="rf-feat-h" className="rf-sr">
        Featured work
      </h2>

      <div className="rf-folders">
        {SELECTED.map((p, idx) => (
          <article key={p.id} className={`rf-folder rf-folder--${tones[idx % tones.length]}`}>
            <div className="rf-folder__tabs">
              <span className="rf-folder__tab">Featured work {p.n}</span>
              {idx === 0 && (
                <Link className="rf-folder__all" to="/work">
                  See all works <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>

            <div className="rf-folder__head">
              <h3 className="rf-folder__title">
                <Link to={p.to}>{p.title}</Link>
              </h3>
              <div className="rf-folder__side">
                <p className="rf-folder__meta">{p.meta}</p>
                <Link className="rf-folder__view" to={p.to}>
                  View project <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <p className="rf-folder__tags" aria-hidden="true">
              <span>{p.meta}</span>
              <span>{p.meta}</span>
            </p>

            <Link to={p.to} className="rf-folder__media" aria-label={`${p.title}, open case study`}>
              <img src={p.cover.src} alt={p.cover.alt} width={p.cover.w} height={p.cover.h} loading="lazy" decoding="async" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
