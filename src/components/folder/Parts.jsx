import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CARD, COVERS, FOLDERS, MORE } from '../../data/folder'
import { jump } from './Shell'

/**
 * A full-width sheet in the folder. Its tab sits in column `col` (0–2) of the four-column grid,
 * so when sheets stack, the earlier tabs stay visible side by side. `next` goes in column 4.
 */
export function Sheet({ id, tone = 'paper', tab, col = 0, next, sticky = false, labelledBy, children }) {
  return (
    <section id={id} className={`fd-sheet fd-sheet--${tone}${sticky ? ' is-sticky' : ''}`} aria-labelledby={labelledBy}>
      <div className="fd-tabs fd-grid">
        <span className="fd-tab" style={{ '--col': col + 1 }}>
          {tab}
        </span>
        {next}
      </div>
      <div className="fd-sheet__body">{children}</div>
    </section>
  )
}

export function AllWorkTab() {
  return (
    <Link className="fd-tab fd-tab--r" to="/preview/rift/work">
      See all work <span aria-hidden="true">→</span>
    </Link>
  )
}

function SleeveShot({ src, w, h, alt = '', loading = 'lazy' }) {
  return (
    <span className="rf-feat-sleeve">
      <span className="rf-feat-sleeve__plastic">
        <span className="rf-feat-sleeve__mat">
          <img src={src} width={w} height={h} alt={alt} loading={loading} decoding="async" />
        </span>
      </span>
    </span>
  )
}

/** A selected project, laid out like the reference: text | large image | meta + two small images. */
export function Featured({ c, i, archive = false }) {
  const live = c.ext?.[0]
  const to = c.links[0].to
  const [big, ...small] = c.stills
  return (
    <Sheet id={c.id} tone={i === 0 ? 'paper' : 'kraft'} col={i} sticky labelledBy={`${c.id}-t`} tab={`Featured work ${c.n}`} next={<AllWorkTab />}>
      <div className="fd-grid fd-feat__head">
        <h2 id={`${c.id}-t`} className="fd-h2">
          {c.title}
        </h2>
        <div className="fd-feat__meta fd-mono">
          <p>{c.when.split('·')[0].trim()}</p>
          <p>{c.client}</p>
          <p className="fd-chip">{c.meta.join(', ')}</p>
        </div>
      </div>
      <div className="fd-grid fd-feat__main">
        <div className="fd-feat__text">
          <p>{c.line}</p>
          <p className="fd-feat__mine">
            <span className="fd-mono">My part</span> {c.mine}
          </p>
          <p className="fd-feat__links fd-mono">
            <Link to={to}>
              View case study <span aria-hidden="true">→</span>
            </Link>
            {live && (
              <a href={live.href} target="_blank" rel="noopener noreferrer">
                View live store ↗<span className="fd-sr"> (opens in a new tab)</span>
              </a>
            )}
          </p>
        </div>
        <Link to={to} className={`fd-feat__big${archive ? ' is-archive' : ''}`} aria-label={`Open the ${c.name} case study`}>
          {archive ? (
            <SleeveShot src={big.src} w={big.w} h={big.h} alt={big.alt} loading={i === 0 ? 'eager' : 'lazy'} />
          ) : (
            <img src={big.src} width={big.w} height={big.h} alt={big.alt} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
          )}
        </Link>
        <div className={`fd-feat__small${archive ? ' is-archive' : ''}`} aria-hidden="true">
          {small.map((s) =>
            archive ? (
              <SleeveShot key={s.src} src={s.src} w={s.w} h={s.h} />
            ) : (
              <img key={s.src} src={s.src} width={s.w} height={s.h} alt="" loading="lazy" decoding="async" />
            ),
          )}
        </div>
      </div>
    </Sheet>
  )
}

/**
 * Numbered project list with a preview in the last column: pointing at (or tabbing to) a row
 * swaps the picture. `list` defaults to the projects not featured above.
 */
export function ProjectList({ list = MORE, archive = false }) {
  const [on, setOn] = useState(list[0].id)
  const cur = COVERS[on]
  return (
    <div className="fd-grid fd-list">
      <ol>
        {list.map((c) => (
          <li key={c.id}>
            <Link to={c.links[0].to} onPointerEnter={() => setOn(c.id)} onFocus={() => setOn(c.id)} aria-current={on === c.id ? 'true' : undefined}>
              <span className="fd-mono">{c.n}</span>
              <span className="fd-h3">{c.name}</span>
              <span className="fd-mono fd-list__m">{c.kind}</span>
              <span className="fd-mono fd-list__y">{c.when.split('·')[0].trim()}</span>
            </Link>
          </li>
        ))}
      </ol>
      <figure className={`fd-list__prev${archive ? ' is-archive' : ''}`} aria-hidden="true">
        {archive ? (
          <SleeveShot key={on} src={cur.src} w={cur.w} h={cur.h} />
        ) : (
          <img key={on} src={cur.src} width={cur.w} height={cur.h} alt="" />
        )}
      </figure>
    </div>
  )
}

/** Hero image: three project tags hanging from one ring. Pointing at a tag swings it forward. */
export function Tags() {
  return (
    <div className="fd-tags">
      <svg className="fd-tags__ring" viewBox="0 0 120 150" aria-hidden="true">
        <rect x="34" y="4" width="52" height="84" rx="26" />
        <rect x="26" y="70" width="68" height="26" rx="4" className="fd-tags__clasp" />
        <circle cx="60" cy="122" r="24" />
      </svg>
      <ul aria-label="Project folders">
        {FOLDERS.map((f, i) => (
          <li key={f.id} className={`fd-tag fd-tag--${f.tone}`} style={{ '--i': i }}>
            <a href={`#${f.id}`} onClick={(e) => jump(e, f.id)}>
              <span className="fd-tag__hole" aria-hidden="true" />
              <span className="fd-tag__n">{f.n}</span>
              <img src={f.cover.src} width={f.cover.w} height={f.cover.h} alt="" loading="eager" decoding="async" />
              <span className="fd-tag__label fd-mono">
                {f.label}
                <br />
                {f.name}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * About card: a punched index card ruled into cells. The arrows step through the three focus
 * areas; the left cell shows the project where each one is the main work.
 */
export function AboutCard({ intro, more }) {
  const [k, setK] = useState(0)
  const cur = CARD[k]
  const step = (d) => setK((k + d + CARD.length) % CARD.length)
  return (
    <section id="about" className="fd-card" aria-labelledby="about-t">
      <div className="fd-card__holes" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="fd-card__l">
        <p className="fd-card__bar fd-mono">
          <span>0{k + 1}</span>
          <span>{cur.label}</span>
        </p>
        <a className="fd-card__img" href={`#${cur.to}`} onClick={(e) => jump(e, cur.to)} aria-label={`Go to ${cur.label}`}>
          <img key={cur.word} src={cur.img.src} width={cur.img.w} height={cur.img.h} alt="" />
        </a>
        <p className="fd-card__bar fd-card__bar--b fd-mono">
          <button type="button" onClick={() => step(-1)} aria-label="Previous focus area">
            ■
          </button>
          <span aria-hidden="true">
            0{k + 1} / 0{CARD.length}
          </span>
          <button type="button" onClick={() => step(1)} aria-label="Next focus area">
            ■
          </button>
        </p>
      </div>
      <div className="fd-card__r">
        <p className="fd-card__bar fd-mono">
          <span>About</span>
          <Link to="/about">More about me →</Link>
        </p>
        <h1 id="about-t" className="fd-h1">
          Hazel Jiang
          <br />
          works on
        </h1>
        <p className="fd-card__word">
          <button type="button" onClick={() => step(-1)} aria-label="Previous focus area">
            ‹
          </button>
          <em aria-live="polite">{cur.word}</em>
          <button type="button" onClick={() => step(1)} aria-label="Next focus area">
            ›
          </button>
        </p>
        <div className="fd-card__text">
          <p>{intro}</p>
          <p>{more}</p>
        </div>
        <p className="fd-card__bar fd-card__bar--b fd-mono">
          <span>Currently</span>
          <span>Columbia University, New York</span>
          <span>MA 2026–28</span>
        </p>
      </div>
    </section>
  )
}
