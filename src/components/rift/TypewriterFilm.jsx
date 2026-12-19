import { useEffect, useMemo, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { SELECTED, SITE } from '../../data/rift'
import { COVERS, CHAPTERS } from '../../data/magazine'

/**
 * Landing: film roll + intro copy.
 */
export function TypewriterFilm() {
  const reduce = useReducedMotion()
  const [playing, setPlaying] = useState(!reduce)

  const frames = useMemo(() => {
    const featured = SELECTED.map((p) => ({
      id: p.id,
      n: p.n,
      title: p.title,
      cover: p.cover,
      to: p.to,
    }))
    const extras = CHAPTERS.filter((c) => !SELECTED.some((s) => s.id === c.id))
      .slice(0, 3)
      .map((c, i) => ({
        id: c.id,
        n: String(featured.length + i + 1).padStart(2, '0'),
        title: c.title.replace(/ Redesign$| Shopify Theme System$/, ''),
        cover: COVERS[c.id],
        to: c.links[0].to,
      }))
    return [...featured, ...extras]
  }, [])

  const loop = useMemo(() => [...frames, ...frames], [frames])

  useEffect(() => {
    if (reduce) setPlaying(false)
  }, [reduce])

  return (
    <section className="rf-tw" aria-label="Landing">
      <div className="rf-tw__stage">
        <div className="rf-roll">
          <div className="rf-roll__gate">
            <div className={`rf-roll__strip${playing ? ' is-run' : ''}`}>
              {loop.map((f, i) => (
                <article key={`${f.id}-${i}`} className="rf-film">
                  <div className="rf-film__sprockets" aria-hidden="true">
                    {Array.from({ length: 6 }).map((_, k) => (
                      <i key={k} />
                    ))}
                  </div>
                  <div className="rf-film__frame">
                    <img
                      src={f.cover.src}
                      alt=""
                      width={f.cover.w}
                      height={f.cover.h}
                      loading={i < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                    <span className="rf-film__cap">
                      <b>{f.n}</b>
                      <span>{f.title}</span>
                    </span>
                  </div>
                  <div className="rf-film__sprockets" aria-hidden="true">
                    {Array.from({ length: 6 }).map((_, k) => (
                      <i key={k} />
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {!playing && (
              <button
                type="button"
                className="rf-roll__play"
                onClick={() => setPlaying(true)}
                aria-label="Play film roll"
              >
                <span aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="rf-tw__copy">
          <p className="rf-tw__kicker">{SITE.title}</p>
          <h1 className="rf-tw__line">{SITE.name}</h1>
          <p className="rf-tw__sub">{SITE.tagline}</p>
          <a className="rf-tw__enter" href="#selected">
            Enter archive <span aria-hidden="true">→</span>
          </a>

          <figure className="rf-tw__polaroid">
            <img
              src={SITE.portrait}
              alt=""
              width="1024"
              height="768"
              loading="eager"
              decoding="async"
            />
          </figure>
        </div>
      </div>
    </section>
  )
}
