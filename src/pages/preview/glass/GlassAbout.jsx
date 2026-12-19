import { Link } from 'react-router-dom'
import { Shell } from '../../../components/glass/GlassShell'
import { ABOUT, BASE, RESUME_URL, SITE } from '../../../data/glassPreview'

export default function GlassAbout() {
  return (
    <Shell title="About">
      <section className="gl-about gl-wrap" aria-labelledby="gl-about-t">
        <figure className="gl-polaroid" data-reveal>
          <span className="gl-tape" aria-hidden="true" />
          <img src={ABOUT.portrait} alt={ABOUT.portraitAlt} width="1024" height="768" loading="eager" decoding="async" />
          <figcaption>{SITE.name}</figcaption>
        </figure>

        <article className="gl-paper" data-reveal>
          <p className="gl-label gl-label--dark">About</p>
          <h1 id="gl-about-t" className="gl-h2 gl-h2--dark">
            {SITE.name}
          </h1>
          <p className="gl-paper__role">UX / Product Designer</p>
          {ABOUT.paras.map((p) => (
            <p key={p} className="gl-paper__p">
              {p}
            </p>
          ))}
          <dl className="gl-facts">
            {ABOUT.facts.map(([k, v]) => (
              <div key={v}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <ul className="gl-paper__links">
            <li>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                Resume <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </article>
      </section>
      <p className="gl-wrap gl-back">
        <Link className="gl-btn gl-glass" data-glow to={`${BASE}#work`}>
          <span aria-hidden="true">←</span> Back to selected work
        </Link>
      </p>
    </Shell>
  )
}
