import { Link } from 'react-router-dom'
import { SITE } from '../../data/editorial'

export function EdFooter() {
  return (
    <footer className="ed-foot">
      <p>
        {SITE.name} · {new Date().getFullYear()}
      </p>
      <nav className="ed-foot__links" aria-label="Footer">
        <Link to="/about">About</Link>
        <Link to="/about#contact">Contact</Link>
      </nav>
    </footer>
  )
}
