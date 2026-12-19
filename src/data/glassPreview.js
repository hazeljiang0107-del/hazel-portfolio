/**
 * Glass redesign preview (/preview/glass). Facts come from src/data/projects.js, the resume and
 * the About copy already on the site; every image is an existing local asset.
 */
import { SITE, RESUME_URL } from './projects'
import { ABOUT as OLD_ABOUT } from './redesignPreview'

export { SITE, RESUME_URL }

export const BASE = '/preview/glass'

export const NAV = [
  { label: 'Work', to: `${BASE}#work` },
  { label: 'About', to: `${BASE}/about` },
  { label: 'Resume', href: RESUME_URL },
]

export const HERO = {
  eyebrow: 'Hazel Jiang · UX / Product Designer',
  title: ['Clear experiences', 'for complex systems.'],
  lede: 'Search, information architecture and ecommerce, from research through to the interface.',
}

export const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'search', label: 'Search & IA' },
  { id: 'ecommerce', label: 'Ecommerce' },
  { id: 'automotive', label: 'Automotive' },
  { id: 'research', label: 'Research' },
  { id: 'xr', label: 'Games & XR' },
]

/** `fit: contain` for images that sit on their own dark background. */
export const PROJECTS = [
  {
    id: 'soc',
    n: '01',
    to: '/projects/surveys-of-consumers',
    title: 'Redesigning Search Across Two Consumer Data Sites',
    kind: 'Client capstone',
    meta: 'Information architecture · 2025–26',
    role: 'UX Designer · team of 4',
    tags: ['search', 'research'],
    featured: true,
    cover: { src: '/assets/redesign/soc-search.webp', w: 1600, h: 1000, alt: 'Redesigned Surveys of Consumers search results with a topic filter column, a result count for “income” and a list of charts and tables.' },
  },
  {
    id: 'luminipet',
    n: '02',
    to: '/projects/luminipet-shopify',
    title: 'Building a Custom Pet Portrait Store from 0 to 1',
    kind: 'Internship',
    meta: 'Shopify ecommerce · 2026',
    role: 'UI/UX Design Intern · Senaura Art',
    tags: ['ecommerce', 'search'],
    featured: true,
    cover: { src: '/assets/home/luminipet.webp', w: 960, h: 600, alt: 'luminipet.com homepage with a hand-painted cat portrait, a Book Yours button and Shop All and Find Your Style in the navigation.' },
  },
  {
    id: 'stellantis',
    n: '03',
    to: '/projects/stellantis-ivi',
    title: '2030 Alfa Romeo IVI System',
    kind: 'Stellantis-sponsored course project',
    meta: 'Automotive HMI · 2025',
    role: 'UX Designer · team of 2',
    tags: ['automotive'],
    cover: { src: '/assets/home/stellantis-800.webp', w: 800, h: 500, alt: 'Head-up display concept over a night highway with a highlighted merge lane.' },
  },
  {
    id: 'zingerman',
    n: '04',
    to: '/projects/zingerman-deli',
    title: 'Zingerman’s Deli Redesign',
    kind: 'Course project',
    meta: 'Responsive ecommerce · 2025',
    role: 'UX Designer · solo',
    tags: ['ecommerce', 'research'],
    cover: { src: '/assets/redesign/zg-home.webp', w: 1600, h: 1008, alt: 'Redesigned Zingerman’s Deli homepage with opening hours and an Order Online button.' },
  },
  {
    id: 'still-here',
    n: '05',
    to: '/projects/still-here',
    title: 'Still Here',
    kind: 'Individual project',
    meta: 'Wearable and app · 2024',
    role: 'UX / HCI Designer · solo',
    tags: ['research'],
    cover: { src: '/assets/redesign/sh-composite.webp', w: 1500, h: 1125, alt: 'Two phones showing the Still Here companion app.', fit: 'contain' },
  },
  {
    id: 'echoes',
    n: '06',
    to: '/projects/echoes-you-can-touch',
    title: 'Echoes You Can Touch',
    kind: 'Game design',
    meta: 'VR · 2024–25',
    role: 'Game Designer & Unity Developer · solo',
    tags: ['xr'],
    cover: { src: '/assets/redesign/ec-portals.webp', w: 960, h: 542, alt: 'In-engine view of a glowing portal in a carnival scene.' },
  },
]

/** About content moved from the homepage, unchanged. */
export const ABOUT = {
  portrait: OLD_ABOUT.portrait,
  portraitAlt: OLD_ABOUT.portraitAlt,
  paras: OLD_ABOUT.paras,
  facts: OLD_ABOUT.facts,
}
