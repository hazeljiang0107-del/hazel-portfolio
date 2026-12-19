import { CHAPTERS } from '../../data/folder'
import { FolderPage } from '../../components/folder/Shell'
import { ProjectList, Sheet } from '../../components/folder/Parts'

/** Every project in one numbered list, same preview column as the homepage. */
export default function FolderWork() {
  return (
    <FolderPage title="Work — Hazel Jiang" skip="#work-t">
      <div className="fd-top fd-grid">
        <h1 id="work-t" className="fd-h1">
          Work
        </h1>
        <p className="fd-mono">{CHAPTERS.length} projects, 2024–2026</p>
      </div>
      <div className="fd-sheets">
        <Sheet id="all" tone="paper" labelledBy="work-t" tab="All work">
          <ProjectList list={CHAPTERS} />
        </Sheet>
      </div>
    </FolderPage>
  )
}
