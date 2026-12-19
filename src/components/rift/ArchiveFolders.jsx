import { Link } from 'react-router-dom'
import { SELECTED, MORE } from '../../data/folder'
import { Featured, ProjectList, Sheet, AllWorkTab } from '../folder/Parts'

const withFolderMeta = (c) => ({
  ...c,
  name: c.title.replace(/ Redesign$| Shopify Theme System$/, ''),
  client: c.role,
  meta: [c.kind].filter(Boolean),
})

/**
 * Sticky file-folder sheets under the Kodak film hero.
 * Reuses the folder portfolio Sheet / Featured pattern.
 */
export function ArchiveFolders() {
  return (
    <section className="rf-folder-zone fd" id="selected" aria-label="Selected work">
      <div className="fd-sheets">
        {SELECTED.map((c, i) => (
          <Featured key={c.id} c={withFolderMeta(c)} i={i} archive />
        ))}
        <Sheet
          id="more"
          tone="stone"
          col={2}
          sticky
          labelledBy="more-t"
          tab={`More work 0${SELECTED.length + 1}`}
          next={<AllWorkTab />}
        >
          <div className="fd-grid fd-feat__head">
            <h2 id="more-t" className="fd-h2">
              {MORE.length} more projects
            </h2>
          </div>
          <ProjectList archive />
        </Sheet>
      </div>

      <p className="rf-folder-zone__foot">
        <Link to="/preview/rift/work">
          View all work <span aria-hidden="true">↗</span>
        </Link>
      </p>
    </section>
  )
}
