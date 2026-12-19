import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { TAGS } from '../../data/rift'

function Charm({ tag, index, total, sx, sy, reduce }) {
  const depth = (index + 1) / total
  const baseRot = (index - 2) * 4.2
  const rotMul = 7 + depth * 11
  const xMul = 8 + depth * 16
  const yMul = 5 + depth * 12

  const rotate = useTransform(sx, (v) => (reduce ? baseRot : baseRot + v * rotMul))
  const x = useTransform(sx, (v) => (reduce ? 0 : v * xMul))
  const y = useTransform(sy, (v) => (reduce ? 0 : v * yMul))

  return (
    <motion.div
      className={`rf-tag rf-tag--${tag.tone} rf-tag--${tag.shape}`}
      style={{ zIndex: total - index, rotate, x, y }}
    >
      <span className="rf-tag__n">{tag.n}</span>
      <span className="rf-tag__l">{tag.label}</span>
    </motion.div>
  )
}

/**
 * Dangling keychain hero — pointer-driven rotation/offset like wildyriftian.com's Framer charm stack.
 * Tag artwork is original CSS (no copied assets).
 */
export function Keychain() {
  const reduce = useReducedMotion()
  const root = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 140, damping: 20, mass: 0.55 })
  const sy = useSpring(my, { stiffness: 140, damping: 20, mass: 0.55 })

  useEffect(() => {
    if (reduce) return undefined
    const el = root.current
    if (!el) return undefined

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2
      mx.set(Math.max(-1, Math.min(1, nx)))
      my.set(Math.max(-1, Math.min(1, ny)))
    }
    const onLeave = () => {
      mx.set(0)
      my.set(0)
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [mx, my, reduce])

  return (
    <div className="rf-key" ref={root} aria-hidden="true">
      <div className="rf-key__hook" />
      <div className="rf-key__ring" />
      {TAGS.map((tag, i) => (
        <Charm key={tag.id} tag={tag} index={i} total={TAGS.length} sx={sx} sy={sy} reduce={reduce} />
      ))}
    </div>
  )
}
