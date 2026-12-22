// ────────────────────────────────────────────────────────────────
//  Menu "flipbook" page images, rendered from each outlet's menu PDFs.
//  Keyed by menu slug (/menu/[slug]) and, for outlets without a menu
//  page, by outlet slug (used on /locations/[slug]).
// ────────────────────────────────────────────────────────────────

export interface MenuBookPage {
  src: string
  w: number
  h: number
}

export const MENU_BOOKS: Record<string, MenuBookPage[]> = {
  saket: [
    { src: '/menus/saket/p01.jpg', w: 2200, h: 1556 },
    { src: '/menus/saket/p02.jpg', w: 2200, h: 1556 },
    { src: '/menus/saket/p03.jpg', w: 2200, h: 1556 },
    { src: '/menus/saket/p04.jpg', w: 2200, h: 1556 },
    // Dine-in specials (December 2026 menu PDFs)
    { src: '/menus/saket/seasons-specials-1.jpg', w: 1556, h: 2200 },
    { src: '/menus/saket/seasons-specials-2.jpg', w: 1556, h: 2200 },
    { src: '/menus/saket/chatti-choru.jpg', w: 1556, h: 2200 },
    { src: '/menus/saket/lunch-combos.jpg', w: 1556, h: 2200 },
    { src: '/menus/saket/tea-time.jpg', w: 1556, h: 2200 },
    { src: '/menus/saket/mocktails.jpg', w: 1760, h: 2200 },
    { src: '/menus/saket/ice-creams.jpg', w: 1760, h: 2200 },
  ],
  'canteen-saidulajab': [
    { src: '/menus/canteen-saidulajab/p01.jpg', w: 2200, h: 1556 },
    { src: '/menus/canteen-saidulajab/p02.jpg', w: 2200, h: 1556 },
    { src: '/menus/canteen-saidulajab/p03.jpg', w: 1556, h: 2200 },
    { src: '/menus/canteen-saidulajab/p04.jpg', w: 1556, h: 2200 },
    { src: '/menus/canteen-saidulajab/p05.jpg', w: 1556, h: 2200 },
    { src: '/menus/canteen-saidulajab/p06.jpg', w: 1556, h: 2200 },
  ],
  'canteen-vasant-kunj': [
    { src: '/menus/canteen-vasant-kunj/p01.jpg', w: 3000, h: 697 },
    { src: '/menus/canteen-vasant-kunj/p02.jpg', w: 1424, h: 2200 },
    { src: '/menus/canteen-vasant-kunj/p03.jpg', w: 1556, h: 2200 },
    { src: '/menus/canteen-vasant-kunj/p04.jpg', w: 2200, h: 1556 },
    { src: '/menus/canteen-vasant-kunj/p05.jpg', w: 2200, h: 1556 },
  ],
  // Mahabelly Habibi (/menu/habibi): 2-page menu. PDF: /menus/habibi-menu-latest.pdf
  habibi: [
    { src: '/menus/habibi/habibi-menu-page-1.jpg', w: 1654, h: 2339 },
    { src: '/menus/habibi/habibi-menu-page-2.jpg', w: 1654, h: 2339 },
  ],
  sonipat: [
    { src: '/menus/sonipat/p01.jpg', w: 2200, h: 1556 },
    { src: '/menus/sonipat/p02.jpg', w: 2200, h: 1556 },
  ],
}

export const getMenuBook = (slug: string): MenuBookPage[] | undefined => MENU_BOOKS[slug]
