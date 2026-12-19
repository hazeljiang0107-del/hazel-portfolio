/**
 * Folder homepage content. Everything is an existing asset or an existing line from
 * projects.js / redesignPreview.js; nothing new is claimed here.
 */
import { CHAPTERS as BASE, COVERS, ABOUT, SITE } from './magazine'

export { COVERS, ABOUT, SITE }

/**
 * The LuminiPet start month differs between projects.js (Jul) and the resume (Jun), so cards show
 * the year only until that is settled.
 */
export const CHAPTERS = BASE.map((c) => (c.id === 'luminipet' ? { ...c, when: '2026' } : c))

const byId = Object.fromEntries(CHAPTERS.map((c) => [c.id, c]))

/** The existing still (or video poster) of a chapter whose file name contains `key`. */
const still = (id, key) => {
  const it = byId[id].items.find((i) => (i.poster || i.src).includes(key))
  return { src: it.poster || it.src, w: it.width, h: it.height, alt: it.alt, cap: it.cap }
}

/** The two selected projects: three stills each (one large, two small). */
export const SELECTED = [
  {
    ...byId.soc,
    stills: [still('soc', 'soc-search'), still('soc', 'soc-reports'), still('soc', 'sitemap-trifold')],
    stamp: { text: 'CLIENT CAPSTONE · 2026 · ', sub: 'IA' },
  },
  {
    ...byId.luminipet,
    stills: [still('luminipet', 'lp-hero'), still('luminipet', 'rec-menu'), still('luminipet', 'rec-quiz')],
    stamp: { text: 'LIVE ON SHOPIFY · 2026 · ', sub: '0→1' },
  },
]

/** Everything else. */
export const MORE = CHAPTERS.filter((c) => !SELECTED.some((s) => s.id === c.id))

/** Hero folders: the two selected projects and one for the rest. */
export const FOLDERS = [
  { id: 'soc', n: '01', label: 'Search', name: 'Surveys of Consumers', cover: COVERS.soc, to: '#soc', tone: 'paper' },
  { id: 'luminipet', n: '02', label: 'Store', name: 'LuminiPet', cover: COVERS.luminipet, to: '#luminipet', tone: 'kraft' },
  { id: 'more', n: '03', label: 'More', name: `${MORE.length} more projects`, cover: COVERS.stellantis, to: '#more', tone: 'red' },
]

/** "Show me" switcher: each focus area lifts the folders where it is the main work. */
export const TOPICS = [
  { id: 'search', label: 'search', hits: ['soc'], names: ['Surveys of Consumers'] },
  { id: 'structure', label: 'information architecture', hits: ['soc', 'luminipet'], names: ['Surveys of Consumers', 'LuminiPet'] },
  { id: 'stores', label: 'ecommerce', hits: ['luminipet', 'more'], names: ['LuminiPet', 'Zingerman’s Deli'] },
]

export const INTRO = {
  lead: 'UX and product designer working on search, information architecture, and ecommerce.',
  more: 'Currently in the MA in Technology, Media, and Learning at Columbia. Recent work: a search redesign for U-M’s Surveys of Consumers and a Shopify store built from 0 to 1.',
  facts: [
    ['Now', 'MA, Columbia University, 2026–28'],
    ['Before', 'BS, University of Michigan, 2022–26'],
    ['Internship', 'Senaura Art, LuminiPet, Jun–Aug 2026'],
  ],
}

export const TIMELINE = [
  { when: '2026–28', where: 'Columbia University', role: 'MA, Technology, Media, and Learning' },
  { when: 'Jun–Aug 2026', where: 'Senaura Art', role: 'UI/UX Design Intern, LuminiPet Shopify store' },
  { when: 'Sep 2025–May 2026', where: 'University of Michigan', role: 'UX Designer, Surveys of Consumers capstone' },
  { when: 'Oct 2025–Mar 2026', where: 'Holdless', role: 'UX and PM' },
  { when: '2022–26', where: 'University of Michigan', role: 'BS, Information and BCN' },
  { when: 'May–Aug 2024', where: 'YiXin Group, Shanghai', role: 'UI/UX Design Intern' },
]

export const FOCUS = ['Search and findability', 'Information architecture', 'Ecommerce storefronts', 'User research and usability testing']
export const TOOLS = ['Figma', 'Shopify', 'SPSS']

/** About card: arrows step through the three focus areas; the left cell shows where each one shows up. */
export const CARD = [
  { word: 'search', img: COVERS.soc, label: 'Surveys of Consumers', to: 'soc' },
  { word: 'information architecture', img: SELECTED[0].stills[2], label: 'Surveys of Consumers', to: 'soc' },
  { word: 'ecommerce', img: COVERS.luminipet, label: 'LuminiPet', to: 'luminipet' },
]
