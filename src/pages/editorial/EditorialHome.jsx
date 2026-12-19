import { useEffect } from 'react'
import { EdNav } from '../../components/editorial/Nav'
import { HeroArchive } from '../../components/editorial/HeroArchive'
import { SelectedWork } from '../../components/editorial/SelectedWork'
import { EdFooter } from '../../components/editorial/Footer'
import '../../styles/editorial.css'

const FONTS = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'

/**
 * Complete editorial-archive homepage preview.
 * Does not replace the published magazine homepage.
 */
export default function EditorialHome() {
  useEffect(() => {
    document.title = 'Editorial preview — Hazel Jiang'
    const font = document.createElement('link')
    font.rel = 'stylesheet'
    font.href = FONTS
    document.head.appendChild(font)
    const prev = document.body.style.background
    document.body.style.background = '#121212'
    return () => {
      font.remove()
      document.body.style.background = prev
    }
  }, [])

  return (
    <div className="ed-root" id="top">
      <EdNav />
      <main>
        <HeroArchive />
        <SelectedWork />
      </main>
      <EdFooter />
    </div>
  )
}
