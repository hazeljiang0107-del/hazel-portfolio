import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { HERO_TABS, INTRO, SITE } from '../../data/editorial'

/**
 * Creative landing: open archive binder.
 * Motion adapted from Animation Handbook (MIT © 2026 Matin Monshizadeh):
 * card-deck-swipe (lift), spotlight-hover (sleeve shine), segmented-control (active index).
 * See ./NOTICE.md
 */

function useReducedMotion() {
  const [v, setV] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setV(mq.matches)
    on()
    mq.addEventListener?.('change', on)
    return () => mq.removeEventListener?.('change', on)
  }, [])
  return v
}

function useFinePointer() {
  const [v, setV] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const on = () => setV(mq.matches)
    on()
    mq.addEventListener?.('change', on)
    return () => mq.removeEventListener?.('change', on)
  }, [])
  return v
}

export function BinderLanding() {
  const reduce = useReducedMotion()
  const fine = useFinePointer()
  const [activeId, setActiveId] = useState(HERO_TABS[0].id)
  const binderRef = useRef(null)
  const shineRefs = useRef([])
  const onScreen = useRef(true)
  const raf = useRef(0)
  const lit = useRef(false)

  const active = HERO_TABS.find((t) => t.id === activeId) || HERO_TABS[0]
  const activeIndex = HERO_TABS.findIndex((t) => t.id === activeId)

  const pick = useCallback((id) => setActiveId(id), [])

  const onListKey = (e) => {
    let next = activeIndex
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (activeIndex + 1) % HERO_TABS.length
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (activeIndex - 1 + HERO_TABS.length) % HERO_TABS.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = HERO_TABS.length - 1
    else return
    e.preventDefault()
    pick(HERO_TABS[next].id)
    document.getElementById(`ed-bind-row-${HERO_TABS[next].id}`)?.focus()
  }

  /* Plastic shine — transform-only, fine pointer, pause offscreen (spotlight-hover) */
  useEffect(() => {
    const root = binderRef.current
    if (!root || !fine || reduce) return

    const sleeves = [...root.querySelectorAll('.ed-bind__sleeve')]
    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen.current = entry.isIntersecting
        if (!entry.isIntersecting) {
          lit.current = false
          sleeves.forEach((s) => s.classList.remove('is-lit'))
          if (raf.current) cancelAnimationFrame(raf.current)
          raf.current = 0
        }
      },
      { threshold: 0.08 },
    )
    io.observe(root)

    const onMove = (e) => {
      if (!onScreen.current || e.pointerType !== 'mouse') return
      lit.current = true
      sleeves.forEach((sleeve, i) => {
        const shine = shineRefs.current[i]
        if (!shine) return
        const r = sleeve.getBoundingClientRect()
        const x = ((e.clientX - r.left) / r.width - 0.5) * 28
        const y = ((e.clientY - r.top) / r.height - 0.5) * 18
        const cx = Math.max(-16, Math.min(16, x))
        const cy = Math.max(-12, Math.min(12, y))
        shine.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`
        sleeve.classList.add('is-lit')
      })
    }
    const onLeave = () => {
      lit.current = false
      sleeves.forEach((s) => s.classList.remove('is-lit'))
    }

    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerleave', onLeave)
    return () => {
      io.disconnect()
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [fine, reduce])

  return (
    <section className="ed-land" aria-label="Archive landing">
      <div className="ed-land__grain" aria-hidden="true" />

      <header className="ed-land__mast">
        <div>
          <p className="ed-land__name">
            {INTRO.name}
            <span>{INTRO.role}</span>
          </p>
          <p className="ed-land__intro">
            {INTRO.lines[0]}
            {INTRO.lines[1] ? ` ${INTRO.lines[1]}` : ''}
          </p>
        </div>
        <p className="ed-land__file">
          Archive file
          <span>001 — 003 · Featured</span>
        </p>
      </header>

      <div className="ed-bind" ref={binderRef}>
        {/* Left page — clear sleeves */}
        <div className="ed-bind__pg ed-bind__pg--l">
          <p className="ed-bind__run">
            <span>Sleeves</span>
            <span>Hazel Jiang</span>
          </p>
          <ul className="ed-bind__sleeves">
            {HERO_TABS.map((t, i) => (
              <li key={t.id}>
                <button
                  type="button"
                  className={`ed-bind__sleeve${t.id === activeId ? ' is-on' : ''}`}
                  aria-pressed={t.id === activeId}
                  aria-label={`${t.title}, show details`}
                  onClick={() => pick(t.id)}
                  onPointerEnter={() => fine && pick(t.id)}
                  onFocus={() => pick(t.id)}
                >
                  <span className="ed-bind__shine" ref={(el) => { shineRefs.current[i] = el }} aria-hidden="true" />
                  <span className="ed-bind__mat">
                    <img src={t.cover.src} alt="" width={t.cover.w} height={t.cover.h} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
                  </span>
                  <span className="ed-bind__tag">
                    <b>{String(i + 1).padStart(2, '0')}</b>
                    <span>{t.tab}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="ed-bind__spine" aria-hidden="true">
          <i /><i /><i /><i /><i />
        </div>

        {/* Right page — paper index + detail */}
        <div className="ed-bind__pg ed-bind__pg--r">
          <p className="ed-bind__run">
            <span>Index</span>
            <span>Selected · 03</span>
          </p>

          <ol className="ed-bind__index" role="listbox" aria-label="Featured projects" onKeyDown={onListKey}>
            {HERO_TABS.map((t, i) => (
              <li key={t.id} role="option" aria-selected={t.id === activeId}>
                <button
                  type="button"
                  id={`ed-bind-row-${t.id}`}
                  className={t.id === activeId ? 'is-on' : undefined}
                  tabIndex={t.id === activeId ? 0 : -1}
                  onClick={() => pick(t.id)}
                  onPointerEnter={() => fine && pick(t.id)}
                  onFocus={() => pick(t.id)}
                >
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  <span>{t.title}</span>
                  <em>{t.tab}</em>
                </button>
              </li>
            ))}
          </ol>

          <article className="ed-bind__card" key={active.id} aria-live="polite">
            <div className="ed-bind__card-pic">
              <img src={active.cover.src} alt={active.cover.alt} width={active.cover.w} height={active.cover.h} decoding="async" />
            </div>
            <div className="ed-bind__card-txt">
              <p className="ed-bind__card-lab">Detail card · {String(activeIndex + 1).padStart(2, '0')}</p>
              <h2>{active.title}</h2>
              <p>{active.description}</p>
              <p className="ed-bind__card-type">{active.type}</p>
              <Link to={active.to} className="ed-bind__open">
                Open project <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>

          <p className="ed-bind__stamp">{SITE.name.split(' ')[0].toUpperCase()} ARCHIVE</p>
        </div>

        {/* Side folder tabs */}
        <div className="ed-bind__tabs" aria-hidden="true">
          <span className="is-on">Work</span>
          <span>Bio</span>
          <span>CV</span>
        </div>
      </div>
    </section>
  )
}
