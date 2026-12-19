import { useEffect, useRef } from 'react'
import { LightboxProvider } from '../../components/redesign/ui'
import { Header, Cta } from '../../components/redesign/Chrome'
import { Footer } from '../../components/redesign/Sections'
import { useReveal } from '../../components/redesign/scrollFx'
import { RESUME_URL } from '../../data/projects'
import { ABOUT, CV, SITE } from '../../data/magazine'
import { Hand } from '../../components/magazine/paper'
import { FooterTicker } from '../../components/magazine/Cover'
import { AboutLetter } from '../../components/magazine/AboutLetter'
import { MgCursor } from '../../components/magazine/Cursor'
import '../../styles/redesign-preview.css'
import '../../styles/magazine.css'

const FONTS =
  'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Caveat:wght@500;600&family=Fraunces:ital,opsz,wght@1,9..144,400;1,9..144,600&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@300;400;500;600&display=swap'

const ABOUT_NAV = [
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about', current: true },
  { label: 'Resume', href: RESUME_URL, external: true },
  { label: 'Contact', href: '#contact' },
]

/** About page: the introduction letter that used to sit on the homepage. */
export default function MagazineAbout() {
  const root = useRef(null)
  useReveal(root)

  useEffect(() => {
    document.title = 'About — Hazel Jiang'
    const font = document.createElement('link')
    font.rel = 'stylesheet'
    font.href = FONTS
    document.head.appendChild(font)
    document.documentElement.classList.add('rd-root')
    const id = window.location.hash.slice(1)
    if (!id) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    else requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    return () => {
      font.remove()
      document.documentElement.classList.remove('rd-root')
    }
  }, [])

  return (
    <LightboxProvider>
      <div className="rd mg" id="top" ref={root}>
        <a className="rd-skip" href="#about">
          Skip to content
        </a>
        <Header nav={ABOUT_NAV} brand="/" />
        <main>
          <section id="about" className="mg-aboutpage">
            <div className="mg-aboutpage__grid">
              <figure className="mg-desk__polaroid mg-aboutpage__photo">
                <img src={ABOUT.portrait} alt={ABOUT.portraitAlt} width="1024" height="768" loading="eager" decoding="async" />
                <figcaption>
                  <Hand rot={-4}>{SITE.name}</Hand>
                </figcaption>
              </figure>

              <AboutLetter />

              <div className="mg-aboutpage__lists">
                <section aria-labelledby="mg-edu-t">
                  <h2 id="mg-edu-t">Education</h2>
                  <ul>
                    {CV.education.map((r) => (
                      <li key={r.where}>
                        <span>{r.when}</span>
                        <p>
                          {r.what}
                          <em>{r.where}</em>
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
                <section aria-labelledby="mg-exp-t">
                  <h2 id="mg-exp-t">Experience</h2>
                  <ul>
                    {CV.experience.map((r) => (
                      <li key={r.where}>
                        <span>{r.when}</span>
                        <p>
                          {r.what}
                          <em>{r.where}</em>
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
                <section aria-labelledby="mg-con-t">
                  <h2 id="mg-con-t">Contact</h2>
                  <p className="mg-aboutpage__links">
                    <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                    <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                      LinkedIn <span aria-hidden="true">↗</span>
                    </a>
                    <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                      Resume <span aria-hidden="true">↗</span>
                    </a>
                  </p>
                </section>
              </div>
            </div>
          </section>
        </main>
        <FooterTicker />
        <Footer />
        <Cta />
        <MgCursor />
      </div>
    </LightboxProvider>
  )
}
