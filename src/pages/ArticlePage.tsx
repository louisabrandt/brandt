import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, Plus } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import SectionLabel from '../components/SectionLabel'
import PrimaryCTA from '../components/PrimaryCTA'
import CtaBand from '../sections/CtaBand'
import Footer from '../sections/Footer'
import { useLang } from '../i18n/lang'
import { ARTICLE_UI, GUIDE_INDEX, articleBySlug } from '../i18n/articles'

/**
 * A Ratgeber / guide article: /ratgeber/<slug> · /en/guide/<enSlug>.
 * Direct answer first (lead), then sections, author box, FAQ and a link to the matching landing page.
 * Article + FAQPage + BreadcrumbList JSON-LD are rendered into the prerendered HTML.
 */
const PAD = 'px-4 sm:px-6 md:px-10 lg:px-14'
const SITE = 'https://louisabrandt.com'

const fmtDate = (iso: string, lang: 'de' | 'en') =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export default function ArticlePage() {
  const { slug = '' } = useParams()
  const { lang, l } = useLang()
  const article = articleBySlug(slug, lang)
  if (!article) return <Navigate to={l('/ratgeber')} replace />
  const a = article[lang]
  const ui = ARTICLE_UI[lang]
  const url = `${SITE}${l(`/ratgeber/${article.slug}`)}/`
  const indexUrl = `${SITE}${l('/ratgeber')}/`

  const articleLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.metaDesc,
    inLanguage: lang,
    datePublished: article.published,
    dateModified: article.updated,
    image: `${SITE}${article.image}`,
    mainEntityOfPage: url,
    author: { '@type': 'Person', '@id': `${SITE}/#louisa`, name: 'Louisa Brandt', url: `${SITE}${l('/about')}/` },
    publisher: { '@id': `${SITE}/#practice` },
  })
  const faqLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: a.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  })
  const crumbsLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Brandt', item: `${SITE}${lang === 'de' ? '/' : '/en/'}` },
      { '@type': 'ListItem', position: 2, name: GUIDE_INDEX[lang].eyebrow, item: indexUrl },
      { '@type': 'ListItem', position: 3, name: a.title, item: url },
    ],
  })

  return (
    <>
      <SiteHeader />
      <main className="bg-[#2E3A33] overflow-x-hidden">
        {/* Title + direct answer */}
        <section className={`bg-[#2E3A33] ${PAD} pt-10 pb-12 sm:pt-16 sm:pb-16`}>
          <div className="max-w-3xl mx-auto">
            <Link to={l('/ratgeber')} className="inline-flex items-center gap-2 text-primary/60 hover:text-primary text-xs uppercase tracking-[0.22em] transition-colors">
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} /> {GUIDE_INDEX[lang].eyebrow}
            </Link>
            <h1 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-normal text-primary leading-[1.1]">{a.title}</h1>
            <p className="mt-6 text-primary/60 text-xs">
              {ui.by} · {a.readMin} {ui.minutes} · {ui.updated} {fmtDate(article.updated, lang)}
            </p>
          </div>
        </section>

        <article className={`bg-[#FBFAF6] ${PAD} py-12 sm:py-16`}>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg md:text-xl text-[#1D211E] leading-[1.6] border-l-2 border-[#A74F2B] pl-5">{a.lead}</p>

            {a.sections.map((s) => (
              <section key={s.h} className="mt-12">
                <h2 className="text-2xl md:text-3xl font-normal text-[#1D211E] leading-[1.15]">{s.h}</h2>
                {s.p?.map((p) => (
                  <p key={p.slice(0, 40)} className="mt-4 text-[#1D211E]/80 text-base leading-[1.75]">{p}</p>
                ))}
                {s.list && (
                  <ol className="mt-6 space-y-6">
                    {s.list.map((item, i) => (
                      <li key={item.t} className="flex gap-4">
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ECEAE2] text-sm font-medium text-[#1D211E]">{i + 1}</span>
                        <div>
                          <h3 className="text-lg font-medium text-[#1D211E]">{item.t}</h3>
                          <p className="mt-2 text-[#1D211E]/80 text-base leading-[1.75]">{item.d}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
                {s.after?.map((p) => (
                  <p key={p.slice(0, 40)} className="mt-6 text-[#1D211E]/80 text-base leading-[1.75]">{p}</p>
                ))}
                {s.link && (
                  <Link to={l(s.link.to)} className="mt-4 inline-block text-base font-medium text-[#A74F2B] underline underline-offset-4 hover:text-[#7C3A1E]">
                    {s.link.label} →
                  </Link>
                )}
              </section>
            ))}

            {/* Next step: the matching landing page */}
            <aside className="mt-14 rounded-2xl bg-[#2E3A33] p-6 sm:p-8">
              <p className="text-primary text-xl md:text-2xl font-normal leading-[1.2]">{a.cta.heading}</p>
              <p className="mt-3 text-primary/70 text-sm md:text-base leading-[1.6]">{a.cta.text}</p>
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
                <PrimaryCTA className="self-start" />
                <Link to={l(a.cta.to)} className="self-start text-sm md:text-base text-primary underline underline-offset-4 hover:text-primary/80">
                  {a.cta.label} →
                </Link>
              </div>
            </aside>

            {/* Author (E-E-A-T) */}
            <aside className="mt-10 rounded-2xl bg-[#ECEAE2] border border-[#1D211E]/8 p-6 sm:p-8 flex flex-col sm:flex-row gap-5">
              <img src="/louisa.webp" alt="Louisa Brandt" className="h-20 w-20 shrink-0 rounded-full object-cover object-top" loading="lazy" />
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#1D211E]/60">{ui.authorHeading}</p>
                <p className="mt-2 text-[#1D211E]/80 text-sm md:text-base leading-[1.7]">{ui.author}</p>
                <Link to={l('/about')} className="mt-3 inline-block text-sm font-medium text-[#A74F2B] underline underline-offset-4 hover:text-[#7C3A1E]">{ui.authorLink} →</Link>
              </div>
            </aside>
          </div>
        </article>

        {/* FAQ */}
        <section className={`bg-[#F4F2EC] ${PAD} py-14 sm:py-20`}>
          <div className="max-w-3xl mx-auto">
            <SectionLabel tone="ink" align="start" className="mb-5 sm:mb-6">{ui.faqHeading}</SectionLabel>
            <div className="divide-y divide-[#1D211E]/10 border-y border-[#1D211E]/10">
              {a.faq.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[#1D211E] text-base md:text-lg font-medium">
                    {f.q}
                    <Plus className="mt-1 h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-45" strokeWidth={1.5} />
                  </summary>
                  <p className="mt-3 text-[#1D211E]/75 text-sm md:text-base leading-[1.7]">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-8 text-[#1D211E]/60 text-xs leading-[1.6]">{ui.disclaimer}</p>
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleLd }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqLd }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: crumbsLd }} />
        </section>

        <CtaBand tone="dark" secondary="coaching" />
        <Footer />
      </main>
    </>
  )
}
