import { useEffect, useRef, useState } from 'react'

/**
 * Fixed "you are here" rail: one tick per section, the current one named.
 * `items` are [{ id, n, label }] and each id must exist on the page.
 */
export function Rail({ items }) {
  const [on, setOn] = useState(items[0].id)
  const bar = useRef(null)

  useEffect(() => {
    const els = items.map((s) => document.getElementById(s.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (seen) setOn(seen.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.01] },
    )
    els.forEach((el) => io.observe(el))

    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        bar.current?.style.setProperty('--p', max > 0 ? (window.scrollY / max).toFixed(4) : 0)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [items])

  return (
    <nav className="mg-rail" aria-label="On this page" ref={bar}>
      <ol>
        {items.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={on === s.id ? 'location' : undefined}>
              <span className="mg-rail__n">{s.n}</span>
              <span className="mg-rail__t">{s.label}</span>
            </a>
          </li>
        ))}
      </ol>
      <span className="mg-rail__track" aria-hidden="true" />
    </nav>
  )
}
