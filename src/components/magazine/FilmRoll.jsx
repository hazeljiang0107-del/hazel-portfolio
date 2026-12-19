import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'
import { CHAPTERS, COVERS } from '../../data/magazine'

/**
 * Kodak-style vertical film strip for the magazine homepage —
 * same rolling effect as /preview/rift, scoped to .mg.
 */
export function FilmRoll({ className = '', label = 'Issue 01 · frames' }) {
  const reduce = useReducedMotion()
  const [playing, setPlaying] = useState(!reduce)

  const frames = useMemo(
    () =>
      CHAPTERS.map((c) => ({
        id: c.id,
        n: c.n,
        title: c.title.replace(/ Redesign$| Shopify Theme System$/, ''),
        cover: COVERS[c.id],
        to: c.links[0].to,
      })),
    [],
  )

  const loop = useMemo(() => [...frames, ...frames], [frames])

  useEffect(() => {
    if (reduce) setPlaying(false)
  }, [reduce])

  return (
    <div className={`mg-film${className ? ` ${className}` : ''}`} aria-label="Project film roll">
      <div className="mg-film__gate">
        <div className={`mg-film__strip${playing ? ' is-run' : ''}`}>
          {loop.map((f, i) => (
            <article key={`${f.id}-${i}`} className="mg-film__cell">
              <div className="mg-film__sprockets" aria-hidden="true">
                {Array.from({ length: 6 }).map((_, k) => (
                  <i key={k} />
                ))}
              </div>
              <Link className="mg-film__frame" to={f.to} tabIndex={i >= frames.length ? -1 : undefined} aria-hidden={i >= frames.length || undefined}>
                <img
                  src={f.cover.src}
                  alt={i < frames.length ? f.title : ''}
                  width={f.cover.w}
                  height={f.cover.h}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <span className="mg-film__cap">
                  <b>{f.n}</b>
                  <span>{f.title}</span>
                </span>
              </Link>
              <div className="mg-film__sprockets" aria-hidden="true">
                {Array.from({ length: 6 }).map((_, k) => (
                  <i key={k} />
                ))}
              </div>
            </article>
          ))}
        </div>

        {!playing && (
          <button type="button" className="mg-film__play" onClick={() => setPlaying(true)} aria-label="Play film roll">
            <span aria-hidden="true" />
          </button>
        )}
      </div>
      {label && <p className="mg-film__label">{label}</p>}
    </div>
  )
}
