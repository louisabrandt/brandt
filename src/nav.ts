/** Site-wide primary navigation. Labels come from the content dictionary via `key`;
 *  paths are language-neutral (localized at use). `menu` opens the offers dropdown
 *  ("Paarberatung": process & prices plus one page per situation). RELA and Kontakt
 *  live in the footer; the book button in the header replaces "Kontakt". */
export const NAV = [
  { key: 'coaching', to: '/coaching', menu: true },
  { key: 'courses', to: '/courses' },
  { key: 'guide', to: '/ratgeber' },
  { key: 'about', to: '/about' },
] as const

/** Footer "Navigation" column: everything, including what left the header. */
export const FOOTER_NAV = [
  { key: 'coaching', to: '/coaching' },
  { key: 'courses', to: '/courses' },
  { key: 'guide', to: '/ratgeber' },
  { key: 'rela', to: '/rela' },
  { key: 'about', to: '/about' },
  { key: 'contact', to: '/contact' },
] as const

/** Where every primary "book" call-to-action leads. */
export const BOOK_TO = '/contact'
