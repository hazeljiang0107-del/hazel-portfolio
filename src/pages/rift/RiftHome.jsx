import { RiftShell } from '../../components/rift/RiftShell'
import { TypewriterFilm } from '../../components/rift/TypewriterFilm'
import { ArchiveFolders } from '../../components/rift/ArchiveFolders'

/**
 * Homepage:
 * Kodak film hero + sticky file-folder selected work.
 */
export default function RiftHome() {
  return (
    <RiftShell title="Hazel Jiang — UX / Product Design Portfolio" desk>
      <main>
        <TypewriterFilm />
        <ArchiveFolders />
      </main>
    </RiftShell>
  )
}
