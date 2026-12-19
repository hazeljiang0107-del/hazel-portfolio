import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { SELECTED } from '../../data/editorial'

/** Quiet Selected Work list — hierarchy adapted from Nadia Malik's project blocks. */
export function SelectedWork() {
  const root = useRef(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.querySelectorAll('.ed-reveal').forEach((n) => n.classList.add('is-in'))
      return
    }
    const nodes = [...el.querySelectorAll('.ed-reveal')]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.18 },
    )
    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])

  return (
    <section className="ed-work" aria-labelledby="ed-work-label" ref={root}>
      <div className="ed-work__head">
        <h2 id="ed-work-label" className="ed-work__label">
          Selected Work
        </h2>
      </div>

      <ul className="ed-work__list">
        {SELECTED.map((p) => (
          <li key={p.id} className="ed-item ed-reveal">
            <Link to={p.to} className="ed-item__media" aria-label={`${p.title}, open case study`}>
              <img src={p.cover.src} alt={p.cover.alt} width={p.cover.w} height={p.cover.h} loading="lazy" decoding="async" />
            </Link>
            <div className="ed-item__body">
              <span className="ed-item__n">{p.n}</span>
              <h3 className="ed-item__title">
                <Link to={p.to}>{p.title}</Link>
              </h3>
              <p className="ed-item__desc">{p.description}</p>
              <p className="ed-item__meta">{p.meta}</p>
            </div>
          </li>
        ))}
      </ul>

      <p className="ed-work__more">
        <Link to="/work">
          View all work <span aria-hidden="true">↗</span>
        </Link>
      </p>
    </section>
  )
}
