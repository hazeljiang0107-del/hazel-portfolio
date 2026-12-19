import { ABOUT, FOCUS, TIMELINE, TOOLS } from '../../data/folder'
import { FolderPage } from '../../components/folder/Shell'
import { Sheet } from '../../components/folder/Parts'

/** About: introduction, education and experience, focus and tools. Contact is the footer. */
export default function FolderAbout() {
  return (
    <FolderPage title="About — Hazel Jiang" skip="#about-t">
      <div className="fd-top fd-grid">
        <h1 id="about-t" className="fd-h1">
          About
        </h1>
        <p className="fd-mono">UX / product designer</p>
      </div>
      <div className="fd-sheets">
        <Sheet id="who" tone="paper" col={0} sticky labelledBy="who-t" tab="Introduction 01">
          <div className="fd-grid fd-feat__head">
            <h2 id="who-t" className="fd-h2">
              Hazel Jiang
            </h2>
          </div>
          <div className="fd-grid fd-feat__main">
            <div className="fd-feat__text">
              {ABOUT.paras.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <figure className="fd-feat__big">
              <img src={ABOUT.portrait} alt={ABOUT.portraitAlt} width="1024" height="768" decoding="async" />
            </figure>
          </div>
        </Sheet>

        <Sheet id="when" tone="kraft" col={1} sticky labelledBy="when-t" tab="Experience 02">
          <div className="fd-grid fd-feat__head">
            <h2 id="when-t" className="fd-h2">
              Education and experience
            </h2>
          </div>
          <ol className="fd-tl">
            {TIMELINE.map((t) => (
              <li key={t.when + t.where} className="fd-grid">
                <span className="fd-mono">{t.when}</span>
                <span className="fd-h3">{t.where}</span>
                <span>{t.role}</span>
              </li>
            ))}
          </ol>
        </Sheet>

        <Sheet id="focus" tone="stone" col={2} sticky labelledBy="focus-t" tab="Focus 03">
          <div className="fd-grid fd-feat__head">
            <h2 id="focus-t" className="fd-h2">
              Focus and tools
            </h2>
          </div>
          <div className="fd-grid fd-two">
            <div>
              <p className="fd-mono">Focused on</p>
              <ul className="fd-plain">
                {FOCUS.map((f) => (
                  <li key={f} className="fd-h3">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="fd-mono">Tools</p>
              <ul className="fd-plain">
                {TOOLS.map((f) => (
                  <li key={f} className="fd-h3">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Sheet>
      </div>
    </FolderPage>
  )
}
