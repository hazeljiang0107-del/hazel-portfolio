import { useEffect, useRef } from 'react'

/**
 * Full-screen dot grid with a soft black orb that drifts toward the pointer.
 * Dots swell near the pointer, ring outward on click, and take the accent colour inside the orb.
 * `children` sit inside the orb and move with it. With reduced motion everything is still.
 */
export function Dots({ children, pulse }) {
  const canvas = useRef(null)
  const orb = useRef(null)

  useEffect(() => {
    const cv = canvas.current
    const el = orb.current
    const ctx = cv.getContext('2d')
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#c8f000'
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let gap = 100
    let raf = 0
    const m = { x: -999, y: -999, on: false }
    const o = { x: 0, y: 0 }
    const rings = []

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      cv.width = w * dpr
      cv.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      gap = Math.max(56, Math.round(w / 9))
      o.x = w / 2
      o.y = h / 2
    }

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      const orbR = el.offsetWidth / 2
      const cols = Math.ceil(w / gap) + 1
      const rows = Math.ceil(h / gap) + 1
      const ox = (w - (cols - 1) * gap) / 2
      const oy = (h - (rows - 1) * gap) / 2
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const x = ox + c * gap
          const y = oy + r * gap
          let rad = 2.4
          const d = Math.hypot(x - m.x, y - m.y)
          if (m.on && d < 240) rad += (1 - d / 240) * 6
          for (const ring of rings) {
            const k = Math.abs(Math.hypot(x - ring.x, y - ring.y) - (t - ring.t0) * 0.55)
            if (k < 70) rad += (1 - k / 70) * 7 * Math.max(0, 1 - (t - ring.t0) / 1800)
          }
          const od = Math.hypot(x - o.x, y - o.y)
          if (od < orbR * 0.6) continue // keep the intro text clear
          ctx.fillStyle = od < orbR * 0.95 ? accent : '#000'
          ctx.beginPath()
          ctx.arc(x, y, rad, 0, 6.2832)
          ctx.fill()
        }
      }
    }

    const place = () => {
      el.style.transform = `translate3d(${o.x - w / 2}px, ${o.y - h / 2}px, 0)`
    }

    const tick = (t) => {
      const tx = w / 2 + (m.on ? (m.x - w / 2) * 0.22 : 0)
      const ty = h / 2 + (m.on ? (m.y - h / 2) * 0.22 : 0)
      o.x += (tx - o.x) * 0.07
      o.y += (ty - o.y) * 0.07
      place()
      draw(t)
      while (rings.length && t - rings[0].t0 > 1800) rings.shift()
      raf = requestAnimationFrame(tick)
    }

    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      m.x = e.clientX
      m.y = e.clientY
      m.on = true
    }
    const leave = () => {
      m.on = false
    }
    const click = (e) => {
      if (e.target.closest('a,button')) return
      rings.push({ x: e.clientX, y: e.clientY, t0: performance.now() })
    }
    const ring = () => rings.push({ x: o.x, y: o.y, t0: performance.now() })

    size()
    window.addEventListener('resize', size)
    if (reduce) {
      place()
      draw(0)
    } else {
      raf = requestAnimationFrame(tick)
      window.addEventListener('pointermove', move, { passive: true })
      document.addEventListener('pointerleave', leave)
      window.addEventListener('pointerdown', click)
    }
    cv.__ring = ring
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', size)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointerdown', click)
    }
  }, [])

  useEffect(() => {
    if (pulse) canvas.current?.__ring?.()
  }, [pulse])

  return (
    <>
      <div className="st-orb" ref={orb}>
        <div className="st-orb__in">{children}</div>
      </div>
      <canvas className="st-dots" ref={canvas} aria-hidden="true" />
    </>
  )
}
