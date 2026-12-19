import { useEffect } from 'react'
import { LightboxProvider } from '../../components/redesign/ui'
import { Header } from '../../components/redesign/Chrome'
import { Footer } from '../../components/redesign/Sections'
import { useReveal } from '../../components/redesign/scrollFx'
import { Loop } from '../../components/loop/Loop'
import { Spread } from '../../components/archive/Spread'
import { MgCursor } from '../../components/magazine/Cursor'
import { NAV, SITE, ABOUT } from '../../data/magazine'
import '../../styles/redesign-preview.css'
import '../../styles/magazine.css'
import '../../styles/loop.css'
import '../../styles/archive.css'
import { useRef } from 'react'

const FONTS =
  'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@300;400;500;600&display=swap'

/** Preview: the homepage as an editorial archive. Not linked from the site. */
export default function ArchivePreview() {
  const root = useRef(null)
  useReveal(root)

  useEffect(() => {
    document.title = 'Archive preview — Hazel Jiang'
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

  const [lead, rest] = SITE.tagline.split(' — ')
  return (
    <LightboxProvider>
      <div className="rd mg" id="top" ref={root}>
        <Header nav={NAV} />
        <main>
          <section className="ar-hero" aria-labelledby="ar-h1">
            <figure className="ar-id">
              <div className="ar-id__mat">
                <img src={ABOUT.portrait} alt={ABOUT.portraitAlt} width="1024" height="768" loading="eager" decoding="async" />
              </div>
              <figcaption>
                {SITE.name}
                <span>UX / Product Designer</span>
              </figcaption>
            </figure>
            <h1 id="ar-h1" className="ar-hero__tag">
              {lead}
              {rest && <span> — {rest}</span>}
            </h1>
          </section>
          <Loop />
          <Spread />
        </main>
        <Footer />
        <MgCursor />
      </div>
    </LightboxProvider>
  )
}
