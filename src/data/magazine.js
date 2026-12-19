/**
 * Magazine preview (/preview/magazine) — extra content only.
 *
 * Everything here is either an existing asset (reused from redesignPreview.js) or a short
 * handwritten rephrase of a sentence that is already in each project's `mine` line. No new
 * claims, numbers, names or quotes.
 */
import { CHAPTERS, COLLAGE } from './redesignPreview'

export { CHAPTERS, SITE, NAV, FOOTER, ABOUT } from './redesignPreview'

/** The two projects that stay on the homepage. The rest live on /work. */
export const FEATURED = CHAPTERS.slice(0, 2)

const byTo = Object.fromEntries(COLLAGE.map((c) => [c.to, c]))
const portal = CHAPTERS.find((c) => c.id === 'echoes').items.find((i) => i.src.includes('ec-portals'))

/** One existing picture per project: used on the postcard front, the postage stamp and the contents preview. */
export const COVERS = {
  soc: { src: byTo.soc.src, w: byTo.soc.w, h: byTo.soc.h, alt: byTo.soc.alt },
  luminipet: { src: byTo.luminipet.src, w: byTo.luminipet.w, h: byTo.luminipet.h, alt: byTo.luminipet.alt },
  stellantis: { src: byTo.stellantis.src, w: byTo.stellantis.w, h: byTo.stellantis.h, alt: byTo.stellantis.alt },
  zingerman: { src: byTo.zingerman.src, w: byTo.zingerman.w, h: byTo.zingerman.h, alt: byTo.zingerman.alt },
  'still-here': { src: '/assets/redesign/sh-cover.webp', w: 1600, h: 900, alt: 'Still Here: a man walking at dusk with his phone, beside the Co-Pilot route screen and an HRV warning.' },
  echoes: { src: portal.src, w: portal.width, h: portal.height, alt: portal.alt },
}

/** Margin scribbles. Each one restates part of that project's `mine` line. */
export const HAND = {
  soc: 'I led synthesis + IA',
  luminipet: 'I built the IA + the front end',
  stellantis: 'I owned the alert framing',
  zingerman: 'solo, end to end',
  'still-here': 'end to end, glove included',
  echoes: 'solo design + Unity build',
}

/** Masthead ticker: the six project titles, nothing else. */
export const TICKER = CHAPTERS.map((c) => c.title.replace(/ Redesign$| Shopify Theme System$/, ''))

/** About page lists: same entries as the resume. */
export const CV = {
  education: [
    { when: '2026–28', what: 'MA, Technology, Media, and Learning', where: 'Columbia University' },
    { when: '2022–26', what: 'BS, Information and BCN', where: 'University of Michigan' },
  ],
  experience: [
    { when: 'Jun–Aug 2026', what: 'UI/UX Design Intern', where: 'Senaura Art · LuminiPet' },
    { when: 'Oct 2025–Mar 2026', what: 'UX and PM', where: 'Holdless' },
    { when: 'May–Aug 2024', what: 'UI/UX Design Intern', where: 'YiXin Group, Shanghai' },
  ],
}
