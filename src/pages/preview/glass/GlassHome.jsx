import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Shell } from '../../../components/glass/GlassShell'
import { FILTERS, HERO, PROJECTS, RESUME_URL } from '../../../data/glassPreview'

const STACK = ['soc', 'luminipet', 'stellantis'].map((id) => PROJECTS.find((p) => p.id === id))
const LAYERS = [
  { d: 22, r: -4, x: 0, y: 2, w: 84 },
  { d: 12, r: 3, x: 18, y: 33, w: 80 },
  { d: 34, r: -2, x: 0, y: 66, w: 62 },
]

function Hero() {
  return (
    <section className="gl-hero gl-wrap" aria-labelledby="gl-h1">
      <div className="gl-hero__text">
        <p className="gl-label" data-reveal>
          {HERO.eyebrow}
        </p>
        <h1 id="gl-h1" className="gl-h1" data-reveal>
          {HERO.title.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </h1>
        <p className="gl-lede" data-reveal>
          {HERO.lede}
        </p>
        <p className="gl-cta" data-reveal>
          <a className="gl-btn gl-btn--solid gl-glass" data-glow href="#work">
            View selected work <span aria-hidden="true">↓</span>
          </a>
          <a className="gl-btn gl-glass" data-glow href={RESUME_URL} target="_blank" rel="noopener noreferrer">
            Resume <span aria-hidden="true">↗</span>
          </a>
        </p>
      </div>

      <div className="gl-stage" data-parallax aria-label="Featured projects">
        {STACK.map((p, i) => {
          const l = LAYERS[i]
          return (
            <Link
              key={p.id}
              to={p.to}
              className="gl-sheet"
              style={{ '--d': l.d, '--r': `${l.r}deg`, '--x': `${l.x}%`, '--y': `${l.y}%`, '--w': `${l.w}%`, '--i': i }}
              aria-label={`${p.title}: open case study`}
            >
              <img src={p.cover.src} width={p.cover.w} height={p.cover.h} alt="" loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
              {i === 0 && <span className="gl-tape" aria-hidden="true" />}
              <span className="gl-sheet__chip gl-glass">
                {p.n} · Open case study
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

function Card({ p, eager, reduce }) {
  const { cover } = p
  return (
    <motion.li
      layout={!reduce}
      className="gl-item"
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <article className="gl-card" data-tilt>
        <Link className="gl-card__link" to={p.to} data-cursor="view">
          <figure className={`gl-frame${cover.fit === 'contain' ? ' gl-frame--contain' : ''}`} data-glow>
            <img
              src={cover.src}
              width={cover.w}
              height={cover.h}
              alt={cover.alt}
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
            />
            <span className="gl-chip gl-chip--n gl-glass">{p.n}</span>
            <span className="gl-chip gl-chip--go gl-glass">
              View case study <span aria-hidden="true">→</span>
            </span>
          </figure>
          <h3 className="gl-card__t">{p.title}</h3>
        </Link>
        <p className="gl-card__meta">
          <span>{p.kind}</span>
          <span>{p.meta}</span>
        </p>
        <p className="gl-card__role">{p.role}</p>
      </article>
    </motion.li>
  )
}

function Work() {
  const [filter, setFilter] = useState('all')
  const reduce = useReducedMotion()
  const shown = PROJECTS.filter((p) => filter === 'all' || p.tags.includes(filter))

  return (
    <section id="work" className="gl-work gl-wrap" aria-labelledby="gl-work-t">
      <div className="gl-work__head">
        <h2 id="gl-work-t" className="gl-h2" data-reveal>
          Selected work
        </h2>
        <div className="gl-filters gl-glass" role="group" aria-label="Filter projects" data-reveal>
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className="gl-filter"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {filter === f.id && !reduce && <motion.span layoutId="gl-pill" className="gl-filter__bg" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              {filter === f.id && reduce && <span className="gl-filter__bg" />}
              <span className="gl-filter__t">{f.label}</span>
            </button>
          ))}
        </div>
      </div>
      <p className="gl-count" aria-live="polite">
        {shown.length} {shown.length === 1 ? 'project' : 'projects'}
      </p>
      <ul className="gl-grid">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <Card key={p.id} p={p} eager={i < 2} reduce={reduce} />
          ))}
        </AnimatePresence>
      </ul>
    </section>
  )
}

export default function GlassHome() {
  return (
    <Shell>
      <Hero />
      <Work />
    </Shell>
  )
}
