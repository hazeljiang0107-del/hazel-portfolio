import { SITE, ABOUT } from '../../data/magazine'

/** The About letter: a short introduction. Experience, education and contact sit beside it. */
export function AboutLetter() {
  return (
    <article className="mg-desk__letter" aria-labelledby="rd-about-t">
      <p className="mg-folio">
        <b>About</b>
      </p>
      <h1 id="rd-about-t" className="mg-desk__lt">
        About me
      </h1>
      <p className="mg-desk__from">
        {SITE.name}
        <span>UX / Product Designer</span>
      </p>
      {ABOUT.paras.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </article>
  )
}
