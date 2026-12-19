import { useEffect } from 'react'
import { Header } from '../../components/redesign/Chrome'
import { Footer } from '../../components/redesign/Sections'
import { Loop } from '../../components/loop/Loop'
import { MgCursor } from '../../components/magazine/Cursor'
import { NAV, SITE } from '../../data/magazine'
import '../../styles/redesign-preview.css'
import '../../styles/magazine.css'
import '../../styles/loop.css'

const FONTS =
  'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@300;400;500;600&display=swap'

/** Preview of the image loop as the hero. Not linked from the site. */
export default function LoopPreview() {
  useEffect(() => {
    document.title = 'Loop preview — Hazel Jiang'
    const font = document.createElement('link')
    font.rel = 'stylesheet'
    font.href = FONTS
    document.head.appendChild(font)
    document.documentElement.classList.add('rd-root')
    return () => {
      font.remove()
      document.documentElement.classList.remove('rd-root')
    }
  }, [])
  return (
    <div className="rd mg" id="top">
      <Header nav={NAV} />
      <main>
        <section className="lm-intro">
          <p className="lm-intro__role">
            <span className="rd-sr">{SITE.name}, </span>UX / Product Designer
          </p>
          <h1 className="lm-intro__tag">{SITE.tagline}</h1>
        </section>
        <Loop />
      </main>
      <Footer />
      <MgCursor />
    </div>
  )
}
