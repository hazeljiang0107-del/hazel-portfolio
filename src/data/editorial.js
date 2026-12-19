/**
 * Editorial-archive homepage preview (/preview/editorial).
 * Titles, roles, types, timelines and destinations come from projects.js / redesignPreview.
 * Selected Work sentences are short verified summaries — no invented metrics or ownership claims.
 */
import { CHAPTERS, COVERS } from './magazine'
import { SITE, RESUME_URL, NAV as BASE_NAV } from './redesignPreview'

export { SITE, RESUME_URL }

export const NAV = BASE_NAV.map((n) =>
  n.label === 'Work' ? { ...n, to: '/work' } : n.label === 'About' ? { ...n, to: '/about' } : n,
)

const byId = Object.fromEntries(CHAPTERS.map((c) => [c.id, c]))

/** Hero tabs: three projects with distinct capabilities. */
export const HERO_TABS = [
  {
    id: 'soc',
    tab: 'SoC',
    title: 'Surveys of Consumers',
    description: 'Redesigning search and navigation across two University of Michigan consumer-data websites.',
    type: 'Client Capstone · UX Research & Information Architecture',
    cover: COVERS.soc,
    to: byId.soc.links[0].to,
  },
  {
    id: 'luminipet',
    tab: 'LuminiPet',
    title: 'LuminiPet',
    description: 'Building a custom pet-art storefront from an incomplete starting point to a connected shopping experience.',
    type: 'Internship · Ecommerce Design & Shopify Development',
    cover: COVERS.luminipet,
    to: byId.luminipet.links[0].to,
  },
  {
    id: 'stellantis',
    tab: 'Alfa Romeo',
    title: '2030 Alfa Romeo IVI System',
    description: byId.stellantis.line,
    type: 'Team Project · In-Vehicle UX',
    cover: COVERS.stellantis,
    to: byId.stellantis.links[0].to,
  },
]

/**
 * Homepage Selected Work — SoC + LuminiPet, plus Alfa as a third distinct capability.
 * Full index lives on /work.
 */
export const SELECTED = [
  {
    id: 'soc',
    n: '01',
    title: 'Surveys of Consumers',
    description: 'Redesigning search and navigation across two University of Michigan consumer-data websites.',
    meta: 'Client Capstone · UX Research & Information Architecture',
    cover: COVERS.soc,
    to: byId.soc.links[0].to,
  },
  {
    id: 'luminipet',
    n: '02',
    title: 'LuminiPet',
    description: 'Building a custom pet-art storefront from an incomplete starting point to a connected shopping experience.',
    meta: 'Internship · Ecommerce Design & Shopify Development',
    cover: COVERS.luminipet,
    to: byId.luminipet.links[0].to,
  },
  {
    id: 'stellantis',
    n: '03',
    title: '2030 Alfa Romeo IVI System',
    description: byId.stellantis.line,
    meta: `${byId.stellantis.kind} · ${byId.stellantis.when}`,
    cover: COVERS.stellantis,
    to: byId.stellantis.links[0].to,
  },
]

/** Two-line intro — verified SITE copy only. */
export const INTRO = {
  name: SITE.name,
  role: SITE.title,
  lines: SITE.tagline.includes(' — ')
    ? SITE.tagline.split(' — ').map((s, i, a) => (i < a.length - 1 ? `${s} —` : s))
    : [SITE.tagline],
}
