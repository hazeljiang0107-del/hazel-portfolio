import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { RiftShell } from '../../components/rift/RiftShell'
import { WORK_INDEX, WORK_CATEGORIES } from '../../data/rift'

const VIEWS = [
  { id: 'all', label: 'All' },
  { id: 'category', label: 'Category' },
  { id: 'archive', label: 'Archive' },
]

function SleeveCard({ item, active, onActivate }) {
  if (!item.cover) return null
  return (
    <li
      className={`rf-sleeve${active ? ' is-on' : ''}`}
      onPointerEnter={onActivate}
      onFocusCapture={onActivate}
    >
      <Link to={item.to} className="rf-sleeve__hit" aria-label={`${item.title}, open case study`}>
        <span className="rf-sleeve__plastic">
          <span className="rf-sleeve__mat">
            <img
              src={item.cover.src}
              alt={item.cover.alt}
              width={item.cover.w}
              height={item.cover.h}
              loading="lazy"
              decoding="async"
            />
          </span>
        </span>
        <span className="rf-sleeve__open" aria-hidden="true">
          Open
        </span>
      </Link>

      <div className="rf-sleeve__meta">
        <p className="rf-sleeve__id">
          <b>{item.n}</b> {item.title}
        </p>
        <p className="rf-sleeve__desc">{item.category}</p>
        <p className="rf-sleeve__type">
          {[item.role, item.when].filter(Boolean).join(' · ')}
        </p>
      </div>
    </li>
  )
}

function SleeveGrid({ items, label }) {
  const [hover, setHover] = useState(items[0]?.id)

  return (
    <ul className="rf-arch__grid rf-works__sleeves" aria-label={label}>
      {items.map((item) => (
        <SleeveCard
          key={item.id}
          item={item}
          active={hover === item.id}
          onActivate={() => setHover(item.id)}
        />
      ))}
    </ul>
  )
}

/**
 * Work index — same rift chrome; All / Category use transparent archive sleeves.
 */
export default function RiftWork() {
  const [view, setView] = useState('all')
  const [filter, setFilter] = useState('All Works')

  const filtered = useMemo(() => {
    if (filter === 'All Works') return WORK_INDEX
    return WORK_INDEX.filter((w) => w.category === filter)
  }, [filter])

  const byCategory = useMemo(() => {
    const map = new Map()
    for (const w of WORK_INDEX) {
      const key = w.category || 'Work'
      if (!map.has(key)) map.set(key, [])
      map.get(key).push(w)
    }
    return [...map.entries()]
  }, [])

  const filterLabel = filter === 'All Works' ? 'All Works' : filter

  return (
    <RiftShell title="Work — Hazel Jiang">
      <main className="rf-works">
        <header className="rf-works__head">
          <nav className="rf-works__views" aria-label="Work views">
            {VIEWS.map((v) => (
              <button
                key={v.id}
                type="button"
                className={`rf-works__view${view === v.id ? ' is-on' : ''}`}
                onClick={() => {
                  setView(v.id)
                  if (v.id === 'all') setFilter('All Works')
                }}
              >
                {v.label}
              </button>
            ))}
          </nav>

          {view !== 'archive' && (
            <div className="rf-works__filter">
              <span>Filter:</span>
              <label className="rf-works__select-wrap">
                <span className="rf-sr">Filter works</span>
                <select
                  value={filter}
                  onChange={(e) => {
                    setFilter(e.target.value)
                    setView(e.target.value === 'All Works' ? 'all' : 'category')
                  }}
                >
                  <option value="All Works">All Works</option>
                  {WORK_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}
        </header>

        {view === 'all' && <SleeveGrid items={filtered} label={filterLabel} />}

        {view === 'category' && (
          <div className="rf-works__cats">
            {(filter === 'All Works' ? byCategory : byCategory.filter(([k]) => k === filter)).map(
              ([cat, items]) => (
                <section key={cat} className="rf-works__cat-block" aria-labelledby={`cat-${cat}`}>
                  <h2 id={`cat-${cat}`} className="rf-works__cat-title">
                    {cat}
                  </h2>
                  <SleeveGrid items={items} label={cat} />
                </section>
              ),
            )}
          </div>
        )}

        {view === 'archive' && (
          <section className="rf-works__archive" aria-label="Archive">
            <ol>
              {WORK_INDEX.map((item) => (
                <li key={item.id}>
                  <Link to={item.to}>
                    <span className="rf-works__arch-n">{item.n}</span>
                    <span className="rf-works__arch-title">{item.title}</span>
                    <span className="rf-works__arch-cat">{item.category}</span>
                    <span className="rf-works__arch-y">{item.year}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        )}
      </main>
    </RiftShell>
  )
}
