import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { HERO_TABS, INTRO } from '../../data/editorial'

/**
 * Interactive archive hero.
 *
 * Motion logic adapted from Animation Handbook (MIT © 2026 Matin Monshizadeh):
 * - card-deck-swipe → layered rear sheets + lift (no swipe/stamps)
 * - spotlight-hover → sleeve reflection via transforms
 * - segmented-control → moving tab indicator + keyboard
 * - clip-path-reveal → rectangular paper swap
 * See ./NOTICE.md and ./LICENSE.animation-handbook.txt
 */

const SWAP_MS = 400
const EASE_FRAME = 1000 / 60

function useReducedMotion() {
  const [reduce, setReduce] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduce(mq.matches)
    on()
    mq.addEventListener?.('change', on)
    return () => mq.removeEventListener?.('change', on)
  }, [])
  return reduce
}

function useFinePointer() {
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const on = () => setFine(mq.matches)
    on()
    mq.addEventListener?.('change', on)
    return () => mq.removeEventListener?.('change', on)
  }, [])
  return fine
}

export function HeroArchive() {
  const reduce = useReducedMotion()
  const fine = useFinePointer()
  const [activeId, setActiveId] = useState(HERO_TABS[0].id)
  const [shownId, setShownId] = useState(HERO_TABS[0].id)
  const [swap, setSwap] = useState(null) // { from, to, phase: 'out'|'in' } | null
  const [lift, setLift] = useState(false)
  const token = useRef(0)
  const tabRefs = useRef([])
  const indRef = useRef(null)
  const trackRef = useRef(null)
  const sleeveRef = useRef(null)
  const shineRef = useRef(null)
  const archRef = useRef(null)
  const onScreen = useRef(true)
  const raf = useRef(0)
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const lit = useRef(false)

  const active = HERO_TABS.find((t) => t.id === activeId) || HERO_TABS[0]
  const shown = HERO_TABS.find((t) => t.id === shownId) || HERO_TABS[0]
  const activeIndex = HERO_TABS.findIndex((t) => t.id === activeId)

  const measureIndicator = useCallback(() => {
    const track = trackRef.current
    const ind = indRef.current
    const btn = tabRefs.current[activeIndex]
    if (!track || !ind || !btn) return
    const base = track.getBoundingClientRect()
    const g = btn.getBoundingClientRect()
    const x = g.left - base.left
    const sx = g.width / Math.max(ind.offsetWidth || 40, 1)
    ind.style.setProperty('--ed-ind-x', `${x}px`)
    ind.style.setProperty('--ed-ind-sx', String(sx))
  }, [activeIndex])

  useLayoutEffect(() => {
    measureIndicator()
    const on = () => measureIndicator()
    window.addEventListener('resize', on)
    document.fonts?.ready?.then(on)
    return () => window.removeEventListener('resize', on)
  }, [measureIndicator, activeId])

  const select = useCallback(
    (id) => {
      if (id === activeId && !swap) return
      setActiveId(id)
      if (reduce) {
        token.current += 1
        setShownId(id)
        setSwap(null)
        return
      }
      const t = ++token.current
      const from = shownId
      setSwap({ from, to: id, phase: 'out' })
      window.setTimeout(() => {
        if (token.current !== t) return
        setShownId(id)
        setSwap({ from, to: id, phase: 'in' })
        // force reflow then show
        requestAnimationFrame(() => {
          if (token.current !== t) return
          setSwap({ from, to: id, phase: 'show' })
          window.setTimeout(() => {
            if (token.current !== t) return
            setSwap(null)
          }, SWAP_MS)
        })
      }, SWAP_MS * 0.55)
    },
    [activeId, shownId, swap, reduce],
  )

  const onTabKey = (e) => {
    let next = activeIndex
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (activeIndex + 1) % HERO_TABS.length
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (activeIndex - 1 + HERO_TABS.length) % HERO_TABS.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = HERO_TABS.length - 1
    else return
    e.preventDefault()
    select(HERO_TABS[next].id)
    tabRefs.current[next]?.focus()
  }

  /* Sleeve reflection — transform-only, fine pointer only, paused offscreen/idle */
  useEffect(() => {
    const sleeve = sleeveRef.current
    const shine = shineRef.current
    const arch = archRef.current
    if (!sleeve || !shine || !arch) return

    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen.current = entry.isIntersecting
        if (!entry.isIntersecting) {
          lit.current = false
          sleeve.classList.remove('is-lit')
          if (raf.current) {
            cancelAnimationFrame(raf.current)
            raf.current = 0
          }
        }
      },
      { threshold: 0.05 },
    )
    io.observe(arch)

    const tick = (ts) => {
      if (!lit.current || !onScreen.current) {
        raf.current = 0
        return
      }
      const last = tick._t || ts
      const dt = Math.min(48, ts - last)
      tick._t = ts
      const a = 1 - Math.pow(1 - 0.28, dt / EASE_FRAME)
      current.current.x += (target.current.x - current.current.x) * a
      current.current.y += (target.current.y - current.current.y) * a
      // Clamp travel ~10–20px from resting
      const x = Math.max(-18, Math.min(18, current.current.x))
      const y = Math.max(-12, Math.min(12, current.current.y))
      shine.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
      raf.current = requestAnimationFrame(tick)
    }

    const kick = () => {
      if (!raf.current) raf.current = requestAnimationFrame(tick)
    }

    const onMove = (e) => {
      if (!fine || reduce || !onScreen.current) return
      if (e.pointerType && e.pointerType !== 'mouse') return
      const r = sleeve.getBoundingClientRect()
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 36
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 24
      target.current = { x: nx, y: ny }
      lit.current = true
      sleeve.classList.add('is-lit')
      kick()
    }

    const onLeave = () => {
      lit.current = false
      sleeve.classList.remove('is-lit')
      target.current = { x: 0, y: 0 }
    }

    if (fine && !reduce) {
      sleeve.addEventListener('pointermove', onMove)
      sleeve.addEventListener('pointerleave', onLeave)
    } else if (reduce) {
      sleeve.classList.add('is-static')
    }

    return () => {
      io.disconnect()
      sleeve.removeEventListener('pointermove', onMove)
      sleeve.removeEventListener('pointerleave', onLeave)
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [fine, reduce])

  const matClass = () => {
    if (!swap) return ''
    if (swap.phase === 'out') return 'is-out'
    if (swap.phase === 'in') return 'is-in'
    if (swap.phase === 'show') return 'is-in is-show'
    return ''
  }

  return (
    <section className="ed-hero" aria-labelledby="ed-intro">
      <div className="ed-grain" aria-hidden="true" />
      <div className="ed-hero__copy">
        <p className="ed-hero__name">
          {INTRO.name}
          <span style={{ display: 'block', marginTop: 4, fontWeight: 500, letterSpacing: '0.04em', textTransform: 'none', color: 'var(--ed-ink-quiet)' }}>
            {INTRO.role}
          </span>
        </p>
        <h1 id="ed-intro" className="ed-hero__intro">
          {INTRO.lines[0]}
          {INTRO.lines[1] && <span>{INTRO.lines[1]}</span>}
        </h1>
      </div>

      <div className="ed-hero__stage">
        <div
          className={`ed-arch${lift && !reduce ? ' is-lift' : ''}`}
          ref={archRef}
          onPointerEnter={() => fine && setLift(true)}
          onPointerLeave={() => setLift(false)}
          onFocusCapture={() => setLift(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setLift(false)
          }}
        >
          <div className="ed-arch__bind" aria-hidden="true">
            <span className="ed-arch__hole" />
            <span className="ed-arch__hole" />
            <span className="ed-arch__hole" />
            <span className="ed-arch__hole" />
          </div>

          <div className="ed-arch__sleeve-wrap">
            <div className="ed-sleeve" ref={sleeveRef}>
              <div className="ed-sleeve__seam" aria-hidden="true" />
              <div className="ed-sleeve__edge" aria-hidden="true" />
              <div className="ed-sleeve__shine" ref={shineRef} aria-hidden="true" />

              <div className="ed-papers">
                <div className="ed-paper ed-paper--rear ed-paper--rear-2" aria-hidden="true" />
                <div className="ed-paper ed-paper--rear ed-paper--rear-1" aria-hidden="true" />
                <div className="ed-paper ed-paper--active">
                  <div className={`ed-paper__mat ${matClass()}`}>
                    <img
                      key={shown.id}
                      src={shown.cover.src}
                      alt={shown.cover.alt}
                      width={shown.cover.w}
                      height={shown.cover.h}
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                  <div className="ed-paper__grain" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>

          <div
            className="ed-tabs"
            ref={trackRef}
            role="tablist"
            aria-label="Featured projects"
            onKeyDown={onTabKey}
          >
            <span className="ed-tabs__ind" ref={indRef} aria-hidden="true" />
            {HERO_TABS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`ed-tab-${t.id}`}
                className="ed-tabs__btn"
                aria-selected={t.id === activeId}
                aria-controls="ed-tab-panel"
                tabIndex={t.id === activeId ? 0 : -1}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                onClick={() => select(t.id)}
              >
                {t.tab}
              </button>
            ))}
          </div>

          <div
            className="ed-caption"
            id="ed-tab-panel"
            role="tabpanel"
            aria-labelledby={`ed-tab-${active.id}`}
          >
            <h2 className="ed-caption__title">{active.title}</h2>
            <p className="ed-caption__desc">{active.description}</p>
            <p className="ed-caption__type">{active.type}</p>
            <Link className="ed-caption__open" to={active.to}>
              Open project <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
