import { Link } from 'react-router-dom'
import { LOOP_LANES } from '../../data/loop'

/**
 * Seamless image loop. Each lane is its list twice, translated by exactly half its width, so the
 * last frame meets the first. Lanes alternate direction and speed. Hover pauses the lane and
 * dims the other cards; reduced motion shows the lanes still and scrollable.
 */
export function Loop() {
  return (
    <div className="lm" role="group" aria-label="Selected project screens">
      {LOOP_LANES.map((lane, i) => (
        <div key={i} className="lm-lane" style={{ '--dur': `${[70, 88, 78][i % 3]}s`, '--dir': i % 2 ? 'reverse' : 'normal' }}>
          <ul className="lm-track">
            {[0, 1].map((copy) =>
              lane.map((c) => (
                <li key={`${copy}-${c.src}`} className="lm-card" style={{ '--ar': (c.w / c.h).toFixed(4) }} aria-hidden={copy === 1 || undefined}>
                  <Link to={c.to} data-cursor="view" aria-label={`${c.name}: read case study`} tabIndex={copy === 1 ? -1 : undefined}>
                    <img src={c.src} width={c.w} height={c.h} alt={copy === 1 ? '' : c.alt} loading="lazy" decoding="async" draggable="false" />
                  </Link>
                </li>
              )),
            )}
          </ul>
        </div>
      ))}
    </div>
  )
}
