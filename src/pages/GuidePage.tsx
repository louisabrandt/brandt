import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import SectionLabel from '../components/SectionLabel'
import Reveal from '../components/Reveal'
import CtaBand from '../sections/CtaBand'
import Footer from '../sections/Footer'
import { useLang } from '../i18n/lang'
import { useContent } from '../i18n/content'
import { ARTICLES, GUIDE_INDEX } from '../i18n/articles'

/**
 * Ratgeber / guide overview: /ratgeber · /en/guide.
 * Intro text, articles grouped by topic (GUIDE_INDEX.groups; any article not in a group lands in
 * a last group so nothing gets lost), links to the landing pages, and CollectionPage/ItemList +
 * BreadcrumbList JSON-LD rendered into the prerendered HTML.
 */
const PAD = 'px-4 sm:px-6 md:px-10 lg:px-14'

const SITE = 'https://louisabrandt.com'

export default function GuidePage() {
  const { lang, l } = useLang()
  const offers = useContent().offers
  const g = GUIDE_INDEX[lang]
  const bySlug = new Map(ARTICLES.map((a) => [a.slug, a]))
  const grouped = new Set(g.groups.flatMap((x) => x.slugs))
  const rest = [...ARTICLES].filter((a) => !grouped.has(a.slug)).sort((x, y) => y.published.localeCompare(x.published))
  const groups = [
    ...g.groups.map((x) => ({ ...x, items: x.slugs.map((s) => bySlug.get(s)).filter((a): a is (typeof ARTICLES)[number] => !!a) })),
    ...(rest.length ? [{ title: lang === 'de' ? 'Weitere Artikel' : 'More articles', text: '', slugs: [], items: rest }] : []),
  ]
  const pageUrl = `${SITE}${l('/ratgeber')}/`
  const collectionLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${pageUrl}#collection`,
    url: pageUrl,
    name: g.metaTitle,
    description: g.metaDesc,
    inLanguage: lang,
    isPartOf: { '@id': `${SITE}/#website` },
    author: { '@id': `${SITE}/#louisa` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: groups.flatMap((x) => x.items).map((a, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${SITE}${l(`/ratgeber/${a.slug}`)}/`,
        name: a[lang].title,
      })),
    },
  })
  const crumbsLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Louisa Brandt', item: `${SITE}${l('/')}`.replace(/\/?$/, '/') },
      { '@type': 'ListItem', position: 2, name: g.eyebrow, item: pageUrl },
    ],
  })
  let n = 0
  return (
    <>
      <SiteHeader />
      <main className="bg-[#2E3A33] overflow-x-hidden">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: collectionLd }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: crumbsLd }} />
        <section className={`bg-[#2E3A33] ${PAD} pt-12 pb-14 sm:pt-20 sm:pb-20`}>
          <div className="max-w-6xl mx-auto">
            <SectionLabel align="start" className="mb-5 sm:mb-6">{g.eyebrow}</SectionLabel>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-normal text-primary leading-[1.05] max-w-4xl">
              {g.title} <span className="font-serif italic">{g.titleItalic}</span>
            </h1>
            <div className="mt-6 max-w-2xl space-y-4">
              {g.intro.map((p) => (
                <p key={p.slice(0, 24)} className="text-primary/70 text-sm md:text-base leading-[1.7]">{p}</p>
              ))}
            </div>
            <nav aria-label={lang === 'de' ? 'Themen' : 'Topics'} className="mt-8 flex flex-wrap gap-2">
              {groups.map((x, i) => (
                <a key={x.title} href={`#thema-${i + 1}`} className="rounded-full border border-primary/20 px-4 py-2 text-sm text-primary/80 hover:border-primary/50 hover:text-primary transition-colors">
                  {x.title}
                </a>
              ))}
            </nav>
          </div>
        </section>
        <section className={`bg-[#F4F2EC] ${PAD} py-14 sm:py-20`}>
          <div className="max-w-6xl mx-auto space-y-16 sm:space-y-20">
            {groups.map((x, gi) => (
              <div key={x.title} id={`thema-${gi + 1}`} className="scroll-mt-24">
                <h2 className="text-2xl md:text-3xl font-normal text-[#1D211E] leading-[1.15]">{x.title}</h2>
                {x.text && <p className="mt-3 max-w-2xl text-[#1D211E]/70 text-sm md:text-base leading-[1.6]">{x.text}</p>}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
                  {x.items.map((a) => {
                    const t = a[lang]
                    return (
                      <Reveal key={a.slug} index={n++ % 4}>
                        <Link to={l(`/ratgeber/${a.slug}`)} className="group block h-full rounded-2xl bg-[#ECEAE2] border border-[#1D211E]/8 overflow-hidden hover:border-[#1D211E]/20 transition-colors">
                          <div className="aspect-[16/9] overflow-hidden" style={{ backgroundColor: '#78744a' }}>
                            <img src={a.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                          </div>
                          <div className="p-6 md:p-7">
                            <h3 className="text-xl md:text-2xl font-normal text-[#1D211E] leading-[1.2]">{t.title}</h3>
                            <p className="mt-3 text-[#1D211E]/75 text-sm md:text-base leading-[1.6] line-clamp-3">{t.lead}</p>
                            <p className="mt-4 text-sm font-medium text-[#A74F2B] group-hover:text-[#7C3A1E]">
                              {g.read} · {t.readMin} {g.minutes} →
                            </p>
                          </div>
                        </Link>
                      </Reveal>
                    )
                  })}
                </div>
              </div>
            ))}
            <div className="rounded-2xl border border-[#1D211E]/10 bg-[#ECEAE2] p-6 md:p-10">
              <h2 className="text-2xl md:text-3xl font-normal text-[#1D211E] leading-[1.15]">{g.moreHeading}</h2>
              <p className="mt-3 max-w-2xl text-[#1D211E]/70 text-sm md:text-base leading-[1.6]">{g.moreText}</p>
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {offers.groups.flatMap((og) => og.items).map((m) => (
                  <li key={m.to}>
                    <Link to={l(m.to)} className="group inline-flex items-center gap-2 text-base font-medium text-[#A74F2B] hover:text-[#7C3A1E]">
                      {m.label}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <CtaBand tone="dark" secondary="coaching" />
        <Footer />
      </main>
    </>
  )
}
