/**
 * Image loop: existing project screenshots only, grouped into lanes.
 * Dark and black frames carry the page; the light web screens give it contrast.
 */
const A = '/assets/redesign/'
const to = {
  soc: '/projects/surveys-of-consumers',
  lp: '/projects/luminipet-shopify',
  st: '/projects/stellantis-ivi',
  zg: '/projects/zingerman-deli',
  sh: '/projects/still-here',
  ec: '/projects/echoes-you-can-touch',
}
const c = (file, w, h, key, name, alt) => ({ src: `${A}${file}`, w, h, to: to[key], name, alt })

export const LOOP_LANES = [
  [
    c('st-center.webp', 1366, 1024, 'st', '2030 Alfa Romeo IVI System', 'Alfa Romeo center display home screen.'),
    c('lp-hero.webp', 1500, 844, 'lp', 'LuminiPet', 'luminipet.com homepage hero with a framed custom pet portrait.'),
    c('sh-cover.webp', 1600, 900, 'sh', 'Still Here', 'Still Here: a man walking at dusk with his phone, beside the Co-Pilot route screen and an HRV warning with a breathing suggestion.'),
    c('soc-home.webp', 1600, 1000, 'soc', 'Surveys of Consumers', 'Surveys of Consumers redesigned home page.'),
    c('ec-hero.webp', 1280, 723, 'ec', 'Echoes You Can Touch', 'Echoes You Can Touch: a pink-lit VR carnival.'),
    c('zg-home.webp', 1600, 1008, 'zg', 'Zingerman’s Deli', 'Redesigned Zingerman’s Deli homepage.'),
  ],
  [
    c('soc-search.webp', 1600, 1000, 'soc', 'Surveys of Consumers', 'Surveys of Consumers search results.'),
    c('st-hud.webp', 1366, 512, 'st', '2030 Alfa Romeo IVI System', 'Alfa Romeo head-up display concept.'),
    c('ec-tent.webp', 960, 542, 'ec', 'Echoes You Can Touch', 'A tent scene from Echoes You Can Touch.'),
    c('sh-glove.webp', 1600, 900, 'sh', 'Still Here', 'The Still Here glove.'),
    c('st-nav.webp', 1366, 1024, 'st', '2030 Alfa Romeo IVI System', 'Alfa Romeo navigation screen.'),
    c('ec-portals.webp', 960, 542, 'ec', 'Echoes You Can Touch', 'Portals in Echoes You Can Touch.'),
  ],
  [
    c('st-media.webp', 1366, 1024, 'st', '2030 Alfa Romeo IVI System', 'Alfa Romeo media screen.'),
    c('sh-field.webp', 1600, 900, 'sh', 'Still Here', 'Still Here field view.'),
    c('soc-report.webp', 1600, 1000, 'soc', 'Surveys of Consumers', 'A Surveys of Consumers report page.'),
    c('ec-bedroom.webp', 960, 542, 'ec', 'Echoes You Can Touch', 'A bedroom scene from Echoes You Can Touch.'),
    c('st-controls.webp', 1366, 1024, 'st', '2030 Alfa Romeo IVI System', 'Alfa Romeo controls screen.'),
    c('sh-alert.webp', 520, 1127, 'sh', 'Still Here', 'Still Here alert screen.'),
  ],
]
