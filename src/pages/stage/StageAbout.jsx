import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ABOUT, SITE } from '../../data/magazine'
import { RESUME_URL } from '../../data/projects'
import { Top, useStage } from '../../components/stage/Shell'

/* Everything below comes from the resume and project data already on the site. */
const TIMELINE = [
  { when: '2026–28', where: 'Columbia University', role: 'MA, Technology, Media, and Learning' },
  { when: 'Jun–Aug 2026', where: 'Senaura Art', role: 'UI/UX Design Intern', note: 'LuminiPet Shopify store' },
  { when: 'Sep 2025–May 2026', where: 'University of Michigan', role: 'UX Designer', note: 'Surveys of Consumers capstone' },
  { when: 'Oct 2025–Mar 2026', where: 'Holdless', role: 'UX and PM' },
  { when: '2022–26', where: 'University of Michigan', role: 'BS, Information and BCN' },
  { when: 'May–Aug 2024', where: 'YiXin Group, Shanghai', role: 'UI/UX Design Intern' },
]
const FOCUS = ['Search and findability', 'Information architecture', 'Ecommerce storefronts', 'User research and usability testing']
const TOOLS = ['Figma', 'Shopify', 'SPSS']
const AREAS = [
  { label: 'Search', shape: 'outline' },
  { label: 'Structure', shape: 'ring' },
  { label: 'Store', shape: 'solid' },
]
const WORDS = ['Search', 'Information architecture', 'Ecommerce', 'Research', 'Prototyping']

function Shape({ kind, size }) {
  return <span className={`st-shape st-shape--${kind}`} style={{ '--s': size }} aria-hidden="true" />
}

/** Fade-and-rise as sections enter the viewport. Without motion they are simply visible. */
function useReveal(root) {
  useEffect(() => {
    const els = [...root.current.querySelectorAll('.rv')]
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((e) => e.classList.add('is-in'))
      return undefined
    }
    const io = new IntersectionObserver(
      (list) =>
        list.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.15 },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [root])
}

/** Horizontal timeline: scrolls with the keyboard, the wheel, touch, or a mouse drag. */
function Timeline() {
  const el = useRef(null)
  const drag = useRef(null)
  const down = (e) => {
    if (e.pointerType !== 'mouse') return
    drag.current = { x: e.clientX, left: el.current.scrollLeft }
    el.current.setPointerCapture(e.pointerId)
    el.current.classList.add('is-drag')
  }
  const move = (e) => {
    if (drag.current) el.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x)
  }
  const up = () => {
    drag.current = null
    el.current?.classList.remove('is-drag')
  }
  return (
    <div
      className="st-tl"
      ref={el}
      tabIndex={0}
      role="region"
      aria-label="Education and experience, scrolls sideways"
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
    >
      <ol>
        {TIMELINE.map((t) => (
          <li key={t.when + t.where}>
            <span className="st-pill">{t.when}</span>
            <p className="st-tl__where">{t.where}</p>
            <p className="st-tl__role">
              {t.role}
              {t.note && (
                <>
                  <br />
                  {t.note}
                </>
              )}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}

function CopyEmail() {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email)
      setDone(true)
      setTimeout(() => setDone(false), 1800)
    } catch {
      window.location.href = `mailto:${SITE.email}`
    }
  }
  return (
    <button type="button" className="st-btn" onClick={copy}>
      <span aria-live="polite">{done ? 'Copied' : 'Copy email'}</span>
    </button>
  )
}

/**
 * The page behind the ↓: a dark dot-grid scroll. Intro with shapes, a word banner, who and when,
 * what I focus on, three areas, and contact. Contact is the end of the page and a fixed side link.
 */
export default function StageAbout() {
  useStage('About — Hazel Jiang', 'dark')
  const root = useRef(null)
  useReveal(root)
  const [lead, ...rest] = ABOUT.paras

  return (
    <div className="st st-info" ref={root}>
      <Top here="about" tone="dark" />
      <p className="st-tab" aria-hidden="true">
        <b>H.</b>
        <span>Portfolio</span>
      </p>
      <a className="st-side" href="#contact">
        Contact
      </a>

      <main id="about">
        <section className="st-intro" aria-labelledby="st-about-t">
          <div className="st-intro__shapes rv" aria-hidden="true">
            <Shape kind="outline" size="clamp(52px,6vw,96px)" />
            <Shape kind="ring" size="clamp(60px,7vw,110px)" />
            <Shape kind="solid" size="clamp(60px,7vw,110px)" />
          </div>
          <div className="st-intro__body rv">
            <h1 id="st-about-t" className="st-title">
              Hazel Jiang
            </h1>
            <p>{lead}</p>
            {rest.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <div className="st-banner" aria-hidden="true">
          <div className="st-banner__run">
            {[0, 1].map((n) => (
              <span key={n}>
                {Array.from({ length: 3 }, () => WORDS)
                  .flat()
                  .map((w, i) => (
                    <b key={`${n}-${i}`}>{w} –</b>
                  ))}
              </span>
            ))}
          </div>
        </div>

        <section className="st-who" aria-labelledby="st-who-t">
          <div className="st-who__head rv">
            <span className="st-who__ph">
              <img src={ABOUT.portrait} alt={ABOUT.portraitAlt} width="1024" height="768" decoding="async" />
            </span>
            <h2 id="st-who-t" className="st-title st-title--m">
              Education
              <br />
              and experience
            </h2>
          </div>
          <Timeline />
        </section>

        <section className="st-lists rv" aria-label="Focus and tools">
          <div>
            <h2 className="st-pill">Focused on</h2>
            <ul>
              {FOCUS.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="st-pill">Tools</h2>
            <ul>
              {TOOLS.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="st-areas rv" aria-label="Three areas of work">
          {AREAS.map((a) => (
            <Link key={a.label} to="/work" className="st-area">
              <Shape kind={a.shape} size="clamp(110px,14vw,230px)" />
              <span>{a.label}</span>
            </Link>
          ))}
        </section>

        <section id="contact" className="st-contact rv" aria-labelledby="st-contact-t">
          <h2 id="st-contact-t" className="st-pill">
            Contact
          </h2>
          <p>
            <a className="st-mail" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          </p>
          <p className="st-contact__btns">
            <CopyEmail />
            <a className="st-btn st-btn--line" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗<span className="st-sr"> (opens in a new tab)</span>
            </a>
            <a className="st-btn st-btn--line" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
              Resume ↗<span className="st-sr"> (opens in a new tab)</span>
            </a>
          </p>
        </section>
      </main>
    </div>
  )
}
