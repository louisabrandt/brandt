// Build-time prerender: render every page in both languages (German at the
// root, English under /en) to its own static HTML, with per-page and
// per-language title/description/canonical/hreflang and the right <html lang>.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'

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
      title: 'Louisa Brandt | Paartherapie & Beziehungscoaching, online & in Paphos',
      desc: 'Paartherapie und Beziehungscoaching mit Louisa Brandt, M.Sc., auf Deutsch und Englisch. Weltweit online und persönlich in Paphos (Zypern), besonders für deutsch- und englischsprachige Paare und Expats auf Zypern.',
    },
    '/about': {
      title: 'Louisa Brandt: Beziehungscoach & Paarberaterin in Paphos und online',
      desc: 'Louisa Brandt, M.Sc. Psychologie: wer ich bin und wie ich mit Paaren und Einzelnen arbeite. Bindung, Emotionsregulation, Gottman-Methode und Ansätze aus der Sexualtherapie, ohne Fachjargon. Weltweit online, persönlich in Paphos auf Zypern.',
    },
    '/coaching': {
      title: 'Coaching mit Louisa Brandt — Paare & Einzelne',
      desc: '1:1-Beziehungscoaching: Sitzungen, Preise, 5er-Karte und was dich erwartet. Die Gottman-Methode verbunden mit Ansätzen aus der Sexualtherapie. Weltweit online oder persönlich in Paphos auf Zypern.',
    },
    '/courses': {
      title: 'Themenkurse — Beziehungs-Psychoedukation | Brandt',
      desc: 'Fokussierte, evidenzbasierte Kurse zu den Mustern, die Beziehungen prägen. Mach das kurze Quiz und finde deinen Themenkurs. Für Einzelne oder Paare, online.',
    },
    '/rela': {
      title: 'RELA by Brandt — die App für deine Beziehung',
      desc: 'RELA ist die App zu meiner Arbeit: kurze Fragebögen und kleine Übungen, angelehnt an die Gottman-Forschung. Für Einzelne und Paare, kostenlos starten, im Browser oder als App auf dem Handy.',
    },
    '/paartherapie-zypern': {
      title: 'Paartherapie in Paphos, Zypern | auf Deutsch & Englisch | Brandt',
      desc: 'Paartherapie und Paarberatung in Paphos auf Deutsch und Englisch, mit Louisa Brandt, M.Sc. Psychologie. Persönlich in Paphos (Peyia, Coral Bay, Polis), online für ganz Zypern. Preise, Ablauf, kostenloses Kennenlernen.',
    },
    '/paartherapie-online': {
      title: 'Paartherapie online auf Deutsch | per Video, weltweit | Brandt',
      desc: 'Paartherapie online auf Deutsch: Paarberatung per Video für Paare und Einzelne in Deutschland, Österreich, der Schweiz und weltweit. Gottman-Methode und Ansätze aus der Sexualtherapie, ohne Wartezeit. Kostenloses Kennenlernen.',
    },
    '/paartherapie-gottman-methode': {
      title: 'Paartherapie nach der Gottman-Methode | online auf Deutsch & Paphos | Brandt',
      desc: 'Paartherapie und Paarberatung mit der Gottman-Methode, online per Video auf Deutsch (auch abends) und persönlich in Paphos, Zypern. Vier Muster, Reparatur, Dauerthemen: so arbeite ich. Kostenloses Kennenlernen.',
    },
    '/paartherapie-lust-sexualitaet': {
      title: 'Lust & Sexualität in der Beziehung: Paarberatung online | Brandt',
      desc: 'Unterschiedliches Begehren, wenig Lust, Sex als Streitthema? Paarberatung mit Gottman-Methode und Ansätzen aus der Sexualtherapie, online auf Deutsch (auch abends) und in Paphos. Diskret, kostenloses Kennenlernen.',
    },
    '/contact': {
      title: 'Kontakt & Buchung — Paartherapie Zypern | Brandt',
      desc: 'Buche ein Erstgespräch mit Louisa Brandt. Unverbindlich, vertraulich ab der ersten Nachricht. Weltweit online oder persönlich in Paphos (Zypern), auf Deutsch und Englisch.',
    },
    courseSuffix: (title) => `${title} — ein Brandt-Kurs`,
  },
  en: {
    '/': {
      title: 'Louisa Brandt | Couples Therapy & Relationship Coaching, Cyprus & Online',
      desc: 'Couples therapy and relationship coaching with Louisa Brandt, M.Sc., in English and German. Online worldwide and in person in Paphos, Cyprus, especially for English- and German-speaking couples and expats in Cyprus.',
    },
    '/about': {
      title: 'Louisa Brandt: relationship coach & couples counsellor in Paphos and online',
      desc: 'Louisa Brandt, M.Sc. Psychology: who I am and how I work with couples and individuals. Attachment, emotional regulation, the Gottman Method and approaches from sex therapy, without the jargon. Online worldwide, and in person in Paphos, Cyprus.',
    },
    '/coaching': {
      title: 'Coaching with Louisa Brandt — couples & individuals',
      desc: 'One-to-one relationship coaching: sessions, prices, the 5-session card and what to expect. The Gottman Method integrated with approaches from sex therapy. Online worldwide, or in person in Paphos, Cyprus.',
    },
    '/courses': {
      title: 'Themed Courses — relationship psychoeducation | Brandt',
      desc: 'Focused, evidence-based courses on the patterns that shape relationships. Take the short quiz to find your fit. For individuals or couples, online.',
    },
    '/rela': {
      title: 'RELA by Brandt — the app for your relationship',
      desc: 'RELA is the app that goes with my work: short questionnaires and small exercises drawing on the Gottman research. For individuals and couples, free to start, in your browser or as an app on your phone.',
    },
    '/paartherapie-zypern': {
      title: 'Couples Therapy & Relationship Coach in Paphos, Cyprus | English & German | Brandt',
      desc: 'Couples therapy, marriage counselling and relationship coaching in Paphos in English and German. German-speaking relationship coach Louisa Brandt, M.Sc. Psychology. In person in Paphos, online across Cyprus, evenings too. Free intro call.',
    },
    '/paartherapie-online': {
      title: 'Online Couples Therapy in English & German | by video, worldwide | Brandt',
      desc: 'Online couples therapy and counselling by video, in English and German, for couples and individuals worldwide, especially expats and binational couples. Gottman Method and approaches from sex therapy. Free intro call.',
    },
    '/paartherapie-gottman-methode': {
      title: 'Gottman Method Couples Therapy | Online in English & German, Paphos | Brandt',
      desc: 'Couples therapy and counselling with the Gottman Method, online by video in English and German (evenings included) and in person in Paphos, Cyprus. Four Horsemen, repair, perpetual problems: how I work. Free intro call.',
    },
    '/paartherapie-lust-sexualitaet': {
      title: 'Desire & Sex in Relationships: Couples Counselling Online | Brandt',
      desc: 'Desire differences, low desire, sex as a battleground? Couples counselling with the Gottman Method and sex therapy approaches, online in English and German (evenings too) and in Paphos. Free intro call.',
    },
    '/contact': {
      title: 'Contact & booking — Couples Therapy Cyprus | Brandt',
      desc: 'Book a first conversation with Louisa Brandt. No obligation, confidential from the first message. Online worldwide, or in person in Paphos, Cyprus, in English and German.',
    },
    courseSuffix: (title) => `${title} — a Brandt course`,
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

const writePage = (routePath, html) => {
  if (routePath === '/') {
    writeFileSync(indexPath, html)
  } else {
    const dir = new URL(`./dist${routePath}/`, import.meta.url)
    mkdirSync(dir, { recursive: true })
    writeFileSync(new URL('index.html', dir), html)
  }
  console.log(`Prerendered ${routePath}`)
}

const PAGE_BASES = ['/', '/paartherapie-online', '/paartherapie-zypern', '/paartherapie-gottman-methode', '/paartherapie-lust-sexualitaet', '/about', '/coaching', '/courses', '/rela', '/contact']
const LANDING_BASES = ['/paartherapie-online', '/paartherapie-zypern', '/paartherapie-gottman-methode', '/paartherapie-lust-sexualitaet']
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
    urls.push({ loc: canonicalFor(base, lang), priority: base === '/' || LANDING_BASES.includes(base) ? '1.0' : '0.8' })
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
    urls.push({ loc: canonical, priority: '0.7' })
  }
}

// Ratgeber / guide: overview + articles (Article/FAQPage/BreadcrumbList JSON-LD come from the page).
for (const lang of LANGS) {
  const g = GUIDE_INDEX[lang]
  const indexPath = localize('/ratgeber', lang)
  writePage(indexPath, inject(withHead(withoutHomeFaq(template, '/ratgeber'), { base: '/ratgeber', lang, title: g.metaTitle, desc: g.metaDesc }), render(indexPath)))
  urls.push({ loc: canonicalFor('/ratgeber', lang), priority: '0.7' })
  for (const article of ARTICLES) {
    const base = `/ratgeber/${article.slug}`
    const routePath = localize(base, lang)
    const a = article[lang]
    let html = withHead(withoutHomeFaq(template, base), { base, lang, title: a.metaTitle, desc: a.metaDesc })
    html = swap(html, /<meta\s+property="og:type"[^>]*>/, '<meta property="og:type" content="article" />')
    html = html.replace('</head>', `<meta property="article:published_time" content="${article.published}" /><meta property="article:modified_time" content="${article.updated}" /></head>`)
    writePage(routePath, inject(html, render(routePath)))
    urls.push({ loc: canonicalFor(base, lang), priority: '0.8' })
  }
}

// sitemap.xml
const today = new Date().toISOString().slice(0, 10)
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls
    .map(
      (u) =>
        `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`,
    )
    .join('\n') +
  '\n</urlset>\n'
writeFileSync(new URL('./dist/sitemap.xml', import.meta.url), sitemap)
console.log(`Wrote sitemap.xml with ${urls.length} URLs`)

rmSync(new URL('./dist-server', import.meta.url), { recursive: true, force: true })
console.log('Prerender complete.')
