// Build-time prerender: render every page in both languages (German at the
// root, English under /en) to its own static HTML, with per-page and
// per-language title/description/canonical/hreflang and the right <html lang>.
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'

const BASE = 'https://louisabrandt.com'
const LANGS = ['de', 'en']

const serverEntry = new URL('./dist-server/entry-server.js', import.meta.url)
const { render, COURSES, EN_SLUGS, ARTICLES, GUIDE_INDEX } = await import(serverEntry.href)

const indexPath = new URL('./dist/index.html', import.meta.url)
const template = readFileSync(indexPath, 'utf8')

if (!template.includes('<div id="root"></div>')) {
  throw new Error('prerender: could not find empty #root in dist/index.html')
}

const inject = (html, app) =>
  html.replace('<div id="root"></div>', () => `<div id="root">${app}</div>`)

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const swap = (html, regex, replacement) => html.replace(regex, () => replacement)

/** Localize a language-neutral base path: DE at root, EN under /en. */
const localize = (base, lang) =>
  lang === 'de' ? base : base === '/' ? '/en' : `/en${EN_SLUGS[base] ?? base}`

/** Canonical URL (with trailing slash, except the root). */
const canonicalFor = (base, lang) => {
  const p = localize(base, lang)
  return p === '/' ? `${BASE}/` : `${BASE}${p}/`
}

// Per-language, per-page <head> text.
const META = {
  de: {
    '/': {
      title: 'Louisa Brandt | Paartherapie online & in Paphos, Zypern',
      desc: 'Paartherapie und Beziehungscoaching mit Louisa Brandt, M.Sc., auf Deutsch und Englisch. Online weltweit und persönlich in Paphos auf Zypern.',
    },
    '/about': {
      title: 'Über Louisa Brandt: Paarberatung & Beziehungscoaching',
      desc: 'Louisa Brandt, M.Sc. Psychologie: wie ich mit Paaren und Einzelnen arbeite, mit Gottman-Methode und Ansätzen aus der Sexualtherapie. Online und in Paphos.',
    },
    '/coaching': {
      title: 'Paarberatung & Einzelcoaching: Preise & Ablauf | Brandt',
      desc: 'Beziehungscoaching für Paare und Einzelne: Paarsitzung 180 €, Einzelsitzung 140 €, 5er-Karte. Online oder in Paphos. Das Kennenlernen ist kostenlos.',
    },
    '/courses': {
      title: 'Themenkurse für Paare & Einzelne | Brandt',
      desc: 'Themenkurse zu Streit, Nähe, Vertrauen und Begehren: 90 Minuten live und online mit Louisa Brandt, für Einzelne (150 €) oder Paare (220 €).',
    },
    '/rela': {
      title: 'RELA by Brandt: die App für deine Beziehung',
      desc: 'RELA ist die App zu meiner Arbeit: kurze Fragebögen und kleine Übungen, angelehnt an die Gottman-Forschung. Für Einzelne und Paare, kostenlos starten.',
    },
    '/paartherapie-zypern': {
      title: 'Paartherapie in Paphos, Zypern, auf Deutsch | Brandt',
      desc: 'Paartherapie und Paarberatung in Paphos auf Deutsch und Englisch mit Louisa Brandt, M.Sc. Psychologie. Persönlich oder online, auch abends.',
    },
    '/einzelcoaching': {
      title: 'Einzelcoaching: Trennung, Selbstwert, Beziehungen | Brandt',
      desc: 'Einzelcoaching mit Louisa Brandt: Beziehungsmuster verstehen, nach einer Trennung neuen Boden finden, Selbstwert und Richtung. Online und in Paphos.',
    },
    '/paartherapie-online': {
      title: 'Paartherapie & Paarberatung online auf Deutsch | Brandt',
      desc: 'Paartherapie und Paarberatung online per Video, auf Deutsch: für Paare und Einzelne in Deutschland, Österreich, der Schweiz und weltweit, auch abends.',
    },
    '/eheberatung-online': {
      title: 'Eheberatung online: wenn die Ehe in der Krise ist | Brandt',
      desc: 'Eheberatung online per Video, auf Deutsch: Wenn eure Ehe in der Krise ist und ihr klären wollt, ob und wie es weitergeht. Kennenlernen kostenlos.',
    },
    '/paartherapie-auswanderer': {
      title: 'Paartherapie für Auswanderer & binationale Paare | Brandt',
      desc: 'Paartherapie auf Deutsch für Auswanderer und binationale Paare: per Video weltweit, auf Deutsch und Englisch, über Zeitzonen hinweg. Kennenlernen gratis.',
    },
    '/paartherapie-gottman-methode': {
      title: 'Paartherapie nach Gottman, online & in Paphos | Brandt',
      desc: 'Paartherapie mit der Gottman-Methode, online auf Deutsch und persönlich in Paphos, Zypern. Auch abends. Kostenloses Kennenlernen, 30 Minuten.',
    },
    '/paartherapie-lust-sexualitaet': {
      title: 'Lust & Sexualität in der Beziehung: Paarberatung | Brandt',
      desc: 'Unterschiedliches Begehren oder wenig Lust? Paarberatung mit Gottman-Methode und Ansätzen aus der Sexualtherapie, online auf Deutsch oder in Paphos.',
    },
    '/contact': {
      title: 'Kontakt & Buchung | Louisa Brandt',
      desc: 'Kostenloses Kennenlernen mit Louisa Brandt buchen: 30 Minuten, unverbindlich und vertraulich. Online auf Deutsch oder Englisch oder in Paphos.',
    },
    courseSuffix: (title) => `${title}: Themenkurs | Brandt`,
  },
  en: {
    '/': {
      title: 'Louisa Brandt | Couples Therapy in Cyprus & Online',
      desc: 'Couples therapy and relationship coaching with Louisa Brandt, M.Sc., in English and German. Online worldwide and in person in Paphos, Cyprus.',
    },
    '/about': {
      title: 'About Louisa Brandt: Couples Counselling & Coaching',
      desc: 'Louisa Brandt, M.Sc. Psychology: how I work with couples and individuals, with the Gottman Method and sex therapy approaches. Online and in Paphos, Cyprus.',
    },
    '/coaching': {
      title: 'Couples & Individual Coaching: Prices & Process | Brandt',
      desc: 'Relationship coaching for couples and individuals: couple session €180, individual €140, 5-session card. Online or in Paphos. The intro call is free.',
    },
    '/courses': {
      title: 'Themed Courses for Couples & Individuals | Brandt',
      desc: 'Themed courses on conflict, closeness, trust and desire: 90 minutes live and online with Louisa Brandt, for individuals (€150) or couples (€220).',
    },
    '/rela': {
      title: 'RELA by Brandt: the app for your relationship',
      desc: 'RELA is the app that goes with my work: short questionnaires and small exercises based on Gottman research. For individuals and couples, free to start.',
    },
    '/paartherapie-zypern': {
      title: 'Couples Therapy in Paphos, Cyprus (English & German)',
      desc: 'Couples therapy and counselling in Paphos in English and German with Louisa Brandt, M.Sc. Psychology. In person or online, evenings too. Free intro call.',
    },
    '/einzelcoaching': {
      title: 'Individual Coaching: Breakups, Self-Worth | Brandt',
      desc: 'Individual coaching with Louisa Brandt: understand your relationship patterns, recover after a breakup, build self-worth and direction. Online and Paphos.',
    },
    '/paartherapie-online': {
      title: 'Online Couples Therapy & Counselling, EN & DE | Brandt',
      desc: 'Online couples therapy and counselling by video in English and German, for couples and individuals worldwide, especially expats. Free intro call.',
    },
    '/eheberatung-online': {
      title: 'Online Marriage Counselling: Marriage in Crisis | Brandt',
      desc: 'Online marriage counselling by video in English or German: when your marriage is in crisis and you need clarity about staying or leaving. Free intro call.',
    },
    '/paartherapie-auswanderer': {
      title: 'Couples Therapy for Expats & Binational Couples | Brandt',
      desc: 'Online couples therapy for expats and binational couples: by video in English or German, across time zones, wherever you live. Free intro call.',
    },
    '/paartherapie-gottman-methode': {
      title: 'Gottman Method Couples Therapy, Online & Paphos | Brandt',
      desc: 'Couples therapy with the Gottman Method, online in English or German and in person in Paphos, Cyprus. Evenings available. Free 30-minute intro call.',
    },
    '/paartherapie-lust-sexualitaet': {
      title: 'Desire & Sex in Relationships: Couples Counselling | Brandt',
      desc: 'Desire differences or low desire? Couples counselling with the Gottman Method and sex therapy approaches, online in English or German, or in Paphos.',
    },
    '/contact': {
      title: 'Contact & Booking | Louisa Brandt',
      desc: 'Book a free 30-minute intro call with Louisa Brandt: no obligation, confidential. Online in English or German, or in person in Paphos, Cyprus.',
    },
    courseSuffix: (title) => `${title}: Themed Course | Brandt`,
  },
}

/** Apply per-page head: lang, title, description, canonical, hreflang, og/twitter. */
const withHead = (html, { base, lang, title, desc }) => {
  const canonical = canonicalFor(base, lang)
  let h = html
  h = swap(h, /<html lang="[^"]*">/, `<html lang="${lang}">`)
  h = swap(h, /<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
  h = swap(h, /<meta\s+name="description"[^>]*>/, `<meta name="description" content="${esc(desc)}" />`)
  h = swap(h, /<link\s+rel="canonical"[^>]*>/, `<link rel="canonical" href="${canonical}" />`)
  h = swap(h, /<meta\s+property="og:url"[^>]*>/, `<meta property="og:url" content="${canonical}" />`)
  h = swap(h, /<meta\s+property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(title)}" />`)
  h = swap(h, /<meta\s+property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(desc)}" />`)
  h = swap(h, /<meta\s+property="og:locale"[^>]*>/, `<meta property="og:locale" content="${lang === 'de' ? 'de_DE' : 'en_US'}" />`)
  h = swap(
    h,
    /<meta\s+property="og:image:alt"[^>]*>/,
    `<meta property="og:image:alt" content="${lang === 'de' ? 'Louisa Brandt, Paartherapie und Beziehungscoaching auf Deutsch und Englisch, online und in Paphos' : 'Louisa Brandt, couples therapy and relationship coaching in English and German, online and in Paphos'}" /><meta property="og:locale:alternate" content="${lang === 'de' ? 'en_US' : 'de_DE'}" />`,
  )
  h = swap(h, /<meta\s+name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(title)}" />`)
  h = swap(h, /<meta\s+name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(desc)}" />`)
  // hreflang alternates (both languages + x-default = German).
  const alts =
    `<link rel="alternate" hreflang="de" href="${canonicalFor(base, 'de')}" />` +
    `<link rel="alternate" hreflang="en" href="${canonicalFor(base, 'en')}" />` +
    `<link rel="alternate" hreflang="x-default" href="${canonicalFor(base, 'de')}" />`
  h = h.replace('</head>', `${alts}</head>`)
  return h
}

/** The home page FAQ (FAQPage in the template's @graph) belongs on the home page only. */
const withoutHomeFaq = (html, base) => {
  if (base === '/') return html
  return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (whole, json) => {
    const data = JSON.parse(json)
    if (!Array.isArray(data['@graph'])) return whole
    data['@graph'] = data['@graph'].filter((n) => n['@type'] !== 'FAQPage')
    return `<script type="application/ld+json">${JSON.stringify(data)}</script>`
  })
}

/** The about page is Louisa's profile page: mark it up as a ProfilePage about the Person. */
const withProfilePage = (html, base, lang) => {
  if (base !== '/about') return html
  return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (whole, json) => {
    const data = JSON.parse(json)
    if (!Array.isArray(data['@graph'])) return whole
    const url = canonicalFor('/about', lang)
    data['@graph'].push({ '@type': 'ProfilePage', '@id': `${url}#profile`, url, inLanguage: lang, isPartOf: { '@id': `${BASE}/#website` }, mainEntity: { '@id': `${BASE}/#louisa` } })
    return `<script type="application/ld+json">${JSON.stringify(data)}</script>`
  })
}

const PAGE_HTML = new Map()
const writePage = (routePath, html) => {
  PAGE_HTML.set(routePath, html)
  if (routePath === '/') {
    writeFileSync(indexPath, html)
  } else {
    const dir = new URL(`./dist${routePath}/`, import.meta.url)
    mkdirSync(dir, { recursive: true })
    writeFileSync(new URL('index.html', dir), html)
  }
  console.log(`Prerendered ${routePath}`)
}

const PAGE_BASES = ['/', '/paartherapie-online', '/einzelcoaching', '/eheberatung-online', '/paartherapie-auswanderer', '/paartherapie-zypern', '/paartherapie-gottman-methode', '/paartherapie-lust-sexualitaet', '/about', '/coaching', '/courses', '/rela', '/contact']
const LANDING_BASES = ['/paartherapie-online', '/einzelcoaching', '/eheberatung-online', '/paartherapie-auswanderer', '/paartherapie-zypern', '/paartherapie-gottman-methode', '/paartherapie-lust-sexualitaet']
const urls = []

for (const lang of LANGS) {
  // Top-level pages.
  for (const base of PAGE_BASES) {
    const routePath = localize(base, lang)
    const meta = META[lang][base]
    let html = inject(withHead(withProfilePage(withoutHomeFaq(template, base), base, lang), { base, lang, title: meta.title, desc: meta.desc }), render(routePath))
    // Only the home page shows the hero: preload its poster so it carries the LCP.
    if (base === '/') {
      html = html.replace(
        '</head>',
        '<link rel="preload" as="image" href="/videos/hero-poster.webp" fetchpriority="high" /></head>',
      )
    }
    writePage(routePath, html)
    urls.push({ base, lang, loc: canonicalFor(base, lang), priority: base === '/' || LANDING_BASES.includes(base) ? '1.0' : '0.8' })
  }

  // Course detail pages.
  for (const course of COURSES) {
    const base = `/courses/${course.slug}`
    const routePath = localize(base, lang)
    const t = course[lang]
    const canonical = canonicalFor(base, lang)
    const title = META[lang].courseSuffix(t.title)
    const jsonld = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: t.title,
      description: t.description,
      about: t.tag,
      url: canonical,
      inLanguage: lang,
      provider: { '@type': 'Person', name: 'Louisa Brandt', url: `${BASE}/` },
      offers: { '@type': 'Offer', category: 'Online course', availability: 'https://schema.org/PreOrder' },
    })
    let html = withHead(template, { base, lang, title, desc: t.description })
    html = swap(html, /<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${jsonld}</script>`)
    html = inject(html, render(routePath))
    writePage(routePath, html)
    urls.push({ base, lang, loc: canonical, priority: '0.7' })
  }
}

// Ratgeber / guide: overview + articles (Article/FAQPage/BreadcrumbList JSON-LD come from the page).
for (const lang of LANGS) {
  const g = GUIDE_INDEX[lang]
  const indexPath = localize('/ratgeber', lang)
  writePage(indexPath, inject(withHead(withoutHomeFaq(template, '/ratgeber'), { base: '/ratgeber', lang, title: g.metaTitle, desc: g.metaDesc }), render(indexPath)))
  urls.push({ base: '/ratgeber', lang, loc: canonicalFor('/ratgeber', lang), priority: '0.7' })
  for (const article of ARTICLES) {
    const base = `/ratgeber/${article.slug}`
    const routePath = localize(base, lang)
    const a = article[lang]
    let html = withHead(withoutHomeFaq(template, base), { base, lang, title: a.metaTitle, desc: a.metaDesc })
    html = swap(html, /<meta\s+property="og:type"[^>]*>/, '<meta property="og:type" content="article" />')
    html = html.replace('</head>', `<meta property="article:published_time" content="${article.published}" /><meta property="article:modified_time" content="${article.updated}" /></head>`)
    writePage(routePath, inject(html, render(routePath)))
    urls.push({ base, lang, loc: canonicalFor(base, lang), priority: '0.8', updated: article.updated })
  }
}

// sitemap.xml: hreflang alternates per URL and a real lastmod per page.
// lastmod only moves when a page's rendered HTML changes (hash stored in sitemap-lastmod.json,
// which is committed, so Netlify builds keep the dates of unchanged pages).
const today = new Date().toISOString().slice(0, 10)
const LASTMOD_FILE = new URL('./sitemap-lastmod.json', import.meta.url)
const lastmodStore = existsSync(LASTMOD_FILE) ? JSON.parse(readFileSync(LASTMOD_FILE, 'utf8')) : {}
const pageHash = (routePath) =>
  createHash('sha1')
    .update((PAGE_HTML.get(routePath) ?? '').replace(/\/assets\/[^"'\s)]+/g, '/assets/x'))
    .digest('hex')
for (const u of urls) {
  const hash = pageHash(localize(u.base, u.lang))
  const prev = lastmodStore[u.loc]
  if (!prev) lastmodStore[u.loc] = { hash, date: u.updated && u.updated <= today ? u.updated : today }
  else if (prev.hash !== hash) lastmodStore[u.loc] = { hash, date: today }
  u.lastmod = lastmodStore[u.loc].date
}
writeFileSync(LASTMOD_FILE, JSON.stringify(Object.fromEntries(Object.entries(lastmodStore).sort()), null, 1) + '\n')
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
  urls
    .map(
      (u) =>
        `  <url>\n    <loc>${u.loc}</loc>\n` +
        `    <xhtml:link rel="alternate" hreflang="de" href="${canonicalFor(u.base, 'de')}" />\n` +
        `    <xhtml:link rel="alternate" hreflang="en" href="${canonicalFor(u.base, 'en')}" />\n` +
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${canonicalFor(u.base, 'de')}" />\n` +
        `    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`,
    )
    .join('\n') +
  '\n</urlset>\n'
writeFileSync(new URL('./dist/sitemap.xml', import.meta.url), sitemap)
console.log(`Wrote sitemap.xml with ${urls.length} URLs`)

rmSync(new URL('./dist-server', import.meta.url), { recursive: true, force: true })
console.log('Prerender complete.')
