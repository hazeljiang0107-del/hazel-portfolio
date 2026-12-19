import { RiftShell } from '../../components/rift/RiftShell'
import { TypewriterFilm } from '../../components/rift/TypewriterFilm'
import { ArchiveFolders } from '../../components/rift/ArchiveFolders'

/**
 * Homepage preview:
 * Kodak film hero + sticky file-folder selected work.
 */
export default function RiftHome() {
  return (
    <RiftShell title="Archive film preview — Hazel Jiang" desk>
      <main>
        <TypewriterFilm />
        <ArchiveFolders />
      </main>
    </RiftShell>
  )
}
