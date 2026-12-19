/**
 * Archive-film homepage + work index preview (/preview/rift).
 */
import { SELECTED, SITE, RESUME_URL, NAV, INTRO } from './editorial'
import { ABOUT, CHAPTERS } from './redesignPreview'
import { COVERS } from './magazine'

export { SELECTED, SITE, RESUME_URL, NAV, INTRO }

const yearOf = (when) => {
  const m = String(when || '').match(/20\d{2}/g)
  return m ? m[m.length - 1] : ''
}

const shortTitle = (t) => t.replace(/ Redesign$| Shopify Theme System$/, '')

/** Work index cards — covers + verified chapter meta only. */
export const WORK_INDEX = CHAPTERS.map((c) => ({
  id: c.id,
  n: c.n,
  title: shortTitle(c.title),
  kind: c.kind,
  role: c.role,
  when: c.when,
  year: yearOf(c.when),
  category: (c.kind || c.role || 'Work').split(/[·|]/)[0].trim(),
  cover: COVERS[c.id],
  to: c.links[0].to,
}))

export const WORK_CATEGORIES = [
  ...new Set(WORK_INDEX.map((w) => w.category).filter(Boolean)),
]

export const DISCIPLINES = [
  { id: 'ux', label: 'ux research', short: 'research' },
  { id: 'ix', label: 'interaction', short: 'interact' },
  { id: 'ia', label: 'info arch', short: 'systems' },
  { id: 'ecom', label: 'ecommerce', short: 'commerce' },
  { id: 'prod', label: 'product design', short: 'product' },
]

export const TAGS = [
  { id: 'research', label: 'research', n: '01', tone: 'amber', shape: 'tri' },
  { id: 'product', label: 'product', n: '02', tone: 'bone', shape: 'oval' },
  { id: 'systems', label: 'systems', n: '03', tone: 'clear', shape: 'rect' },
  { id: 'shop', label: 'storefront', n: '04', tone: 'emboss', shape: 'bar' },
  { id: 'motion', label: 'prototype', n: '05', tone: 'amber-round', shape: 'disc' },
]

export const ABOUT_COPY = {
  lead: `${SITE.name} does`,
  body: ABOUT.paras[0],
  placeLabel: 'Based in',
  place: 'Ann Arbor, MI',
  coords: '42.2808° N, 83.7430° W',
}
