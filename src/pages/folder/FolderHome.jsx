import { INTRO, SELECTED, MORE } from '../../data/folder'
import { FolderPage, jump } from '../../components/folder/Shell'
import { AboutCard, AllWorkTab, Featured, ProjectList, Sheet, Tags } from '../../components/folder/Parts'

/**
 * Homepage, top to bottom: hero image (project tags), the About card with a short intro,
 * two featured projects and the rest of the work as stacked folder sheets, then contact.
 */
export default function FolderHome() {
  return (
    <FolderPage title="Hazel Jiang — UX / Product Design Portfolio" skip="#about">
      <section className="fd-hero" aria-label="Introduction">
        <p className="fd-hero__side fd-mono">A collection of UX work</p>
        <Tags />
        <p className="fd-hero__side fd-hero__side--r fd-mono">Hazel Jiang, 2026</p>
        <a className="fd-hero__down fd-mono" href="#about" onClick={(e) => jump(e, 'about')}>
          Scroll down
          <br />↓
        </a>
      </section>

      <div className="fd-cardwrap">
        <AboutCard intro={INTRO.lead} more={INTRO.more} />
      </div>

      <div className="fd-sheets">
        {SELECTED.map((c, i) => (
          <Featured key={c.id} c={c} i={i} />
        ))}
        <Sheet id="more" tone="stone" col={2} sticky labelledBy="more-t" tab={`More work 0${SELECTED.length + 1}`} next={<AllWorkTab />}>
          <div className="fd-grid fd-feat__head">
            <h2 id="more-t" className="fd-h2">
              {MORE.length} more projects
            </h2>
          </div>
          <ProjectList />
        </Sheet>
      </div>
    </FolderPage>
  )
}
