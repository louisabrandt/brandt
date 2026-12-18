import { Link } from 'react-router-dom'
import { ArrowRight, Check, MapPin, MessageCircle, Plus } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import SectionLabel from '../components/SectionLabel'
import PrimaryCTA from '../components/PrimaryCTA'
import Reveal from '../components/Reveal'
import CtaBand from '../sections/CtaBand'
import Footer from '../sections/Footer'
import { useLang } from '../i18n/lang'
import { useContent } from '../i18n/content'
import { LANDINGS, LANDING_RELATED, LANDING_SHARED, type LandingKey } from '../i18n/landings'
import { ARTICLES } from '../i18n/articles'
import { courseBySlug, courseText } from '../courses'

/**
 * Landing pages for the two acquisition channels (see src/i18n/landings.ts):
 *   zypern  -> /paartherapie-zypern · /en/couples-therapy-paphos (in person, Paphos)
 *   online  -> /paartherapie-online · /en/online-couples-therapy (online, worldwide)
 * Search + AI answers: clear facts, prices, a FAQ with its own FAQPage JSON-LD and a Service
 * JSON-LD (both rendered into the prerendered HTML).
 */
const PAD = 'px-4 sm:px-6 md:px-10 lg:px-14'
const WA = '491708809105'

export default function LandingPage({ which }: { which: LandingKey }) {
  const { lang, l } = useLang()
  const c = LANDINGS[which][lang]
  const sh = LANDING_SHARED[lang]
  const value = useContent().services.value
  const rel = LANDING_RELATED[which]
  const relArticles = rel.articles.map((slug) => ARTICLES.find((a) => a.slug === slug)).filter((a) => a !== undefined)
  const relCourse = courseBySlug(rel.course)
  const faqLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: c.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  })
  const serviceLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: c.service.name,
    serviceType: c.service.serviceType,
    description: c.service.description,
    inLanguage: lang,
    availableLanguage: ['de', 'en'],
    areaServed: c.service.areaServed.map((name) => ({ '@type': 'Place', name })),
    provider: { '@id': 'https://louisabrandt.com/#practice' },
    offers: c.prices.map((p) => ({ '@type': 'Offer', name: p.label, price: p.amount, priceCurrency: 'EUR' })),
  })
  return (
    <>
      <SiteHeader />
      <main className="bg-[#2E3A33] overflow-x-hidden">
        {/* Hero */}
        <section className={`bg-[#2E3A33] ${PAD} pt-12 pb-14 sm:pt-20 sm:pb-24 md:pt-24 md:pb-28`}>
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1.15fr_1fr] gap-10 md:gap-14 items-center">
            <div>
              <SectionLabel align="start" className="mb-5 sm:mb-6">{c.eyebrow}</SectionLabel>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-normal text-primary leading-[1.05]">
                {c.heading} <span className="font-serif italic">{c.headingItalic}</span>
              </h1>
              <p className="mt-6 max-w-xl text-primary/70 text-sm md:text-base leading-[1.7]">{c.sub}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <PrimaryCTA className="whitespace-nowrap" />
                <a
                  href={`https://wa.me/${WA}?text=${encodeURIComponent(c.whatsappPrefill)}`}
                  rel="noopener"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-primary/30 px-5 py-3 text-sm sm:text-base text-primary hover:bg-primary/10 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} /> {c.whatsapp}
                </a>
              </div>
              <p className="mt-4 text-primary/60 text-xs">{c.ctaNote}</p>
              <Link to={l('/about')} className="group mt-6 flex items-center gap-3 max-w-md">
                <img src="/louisa.webp" alt="Louisa Brandt" width={56} height={56} className="h-14 w-14 shrink-0 rounded-full object-cover ring-1 ring-primary/20" />
                <span className="text-sm leading-[1.45]">
                  <span className="block text-primary">Louisa Brandt · <span className="text-primary/70">{sh.authorRole}</span></span>
                  <span className="block text-primary/60">{sh.authorText} <span className="underline underline-offset-2 group-hover:text-primary">{sh.authorLink}</span></span>
                </span>
              </Link>
              <p className="mt-6 flex items-start gap-2 text-primary/70 text-sm leading-[1.6]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} /> {c.places}
              </p>
            </div>
            <div className="relative aspect-square md:aspect-[4/5] rounded-2xl overflow-hidden" style={{ backgroundColor: '#78744a' }}>
              <img src={c.image} alt={`Illustration: ${c.heading}`} className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
        </section>

        {/* Topics */}
        <section className={`bg-[#F4F2EC] ${PAD} py-14 sm:py-24 md:py-28`}>
          <div className="max-w-6xl mx-auto">
            <SectionLabel tone="ink" align="start" className="mb-5 sm:mb-6">{c.topicsEyebrow}</SectionLabel>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-[#1D211E] max-w-3xl leading-[1.05] mb-12">{c.topicsHeading}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {c.topics.map((t, i) => (
                <div key={t.title} id={t.id} className="scroll-mt-24">
                  <Reveal index={i} className="h-full rounded-2xl bg-[#ECEAE2] border border-[#1D211E]/8 p-6 md:p-7">
                    <h3 className="text-lg font-medium text-[#1D211E]">{t.title}</h3>
                    <p className="mt-3 text-[#1D211E]/75 text-sm md:text-base leading-[1.6]">{t.text}</p>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The hesitant partner: one of the most common reasons couples never start (see docs/research/best-practices-web.md) */}
        {rel.partner !== false && (
        <section className={`bg-[#ECEAE2] ${PAD} py-14 sm:py-20`}>
          <div className="max-w-3xl mx-auto">
            <SectionLabel tone="ink" align="start" className="mb-5 sm:mb-6">{sh.partnerEyebrow}</SectionLabel>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-[#1D211E] leading-[1.1]">{sh.partnerHeading}</h2>
            {sh.partnerText.map((p) => (
              <p key={p} className="mt-5 text-[#1D211E]/80 text-sm md:text-base leading-[1.7]">{p}</p>
            ))}
            <Link to={l('/ratgeber/paartherapie-allein')} className="mt-6 inline-block text-sm md:text-base font-medium text-[#A74F2B] underline underline-offset-4 hover:text-[#7C3A1E]">{sh.partnerLink} →</Link>
          </div>
        </section>
        )}

        {/* How I work */}
        <section className={`bg-[#FBFAF6] ${PAD} py-14 sm:py-24`}>
          <div className="max-w-3xl mx-auto">
            <SectionLabel tone="ink" align="start" className="mb-5 sm:mb-6">{c.howEyebrow}</SectionLabel>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-[#1D211E] leading-[1.1]">{c.howHeading}</h2>
            <ul className="mt-8 space-y-4">
              {c.how.map((h) => (
                <li key={h} className="flex gap-3 text-[#1D211E]/80 text-sm md:text-base leading-[1.7]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#5e6b4a]" strokeWidth={2} /> {h}
                </li>
              ))}
            </ul>
            {/* Prices: qualifies enquiries and answers the most common search question directly. */}
            <h3 className="mt-12 text-lg md:text-xl font-medium text-[#1D211E]">{c.pricesHeading}</h3>
            <dl className="mt-4 divide-y divide-[#1D211E]/10 border-y border-[#1D211E]/10">
              {c.prices.map((p) => (
                <div key={p.label} className="flex items-baseline justify-between gap-4 py-3 text-sm md:text-base">
                  <dt className="text-[#1D211E]/80">{p.label}</dt>
                  <dd className="text-[#1D211E] font-medium whitespace-nowrap">{p.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[#1D211E]/60 text-xs leading-[1.6]">{c.pricesNote}</p>
            {/* What the price includes: answers "why is it worth it" right next to the number */}
            <div className="mt-8 rounded-2xl bg-[#F4F2EC] border border-[#1D211E]/8 p-6">
              <h3 className="text-base md:text-lg font-medium text-[#1D211E]">{value.heading}</h3>
              <ul className="mt-4 space-y-2.5">
                {value.items.map((v) => (
                  <li key={v} className="flex gap-3 text-[#1D211E]/80 text-sm md:text-base leading-[1.6]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#5e6b4a]" strokeWidth={2} /> {v}
                  </li>
                ))}
              </ul>
            </div>
            <Link to={l('/coaching')} className="mt-8 inline-block text-sm md:text-base font-medium text-[#A74F2B] underline underline-offset-4 hover:text-[#7C3A1E]">{c.howLink} →</Link>
          </div>
        </section>

        {/* FAQ */}
        <section className={`bg-[#F4F2EC] ${PAD} py-14 sm:py-24`}>
          <div className="max-w-3xl mx-auto">
            <SectionLabel tone="ink" align="start" className="mb-5 sm:mb-6">{c.faqEyebrow}</SectionLabel>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-[#1D211E] leading-[1.1] mb-8">{c.faqHeading}</h2>
            <div className="divide-y divide-[#1D211E]/10 border-y border-[#1D211E]/10">
              {c.faq.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[#1D211E] text-base md:text-lg font-medium">
                    {f.q}
                    <Plus className="mt-1 h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-45" strokeWidth={1.5} />
                  </summary>
                  <p className="mt-3 text-[#1D211E]/75 text-sm md:text-base leading-[1.7]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqLd }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serviceLd }} />
        </section>

        {/* Further reading: matching guide articles and one course (offer pages link to knowledge) */}
        <section className={`bg-[#FBFAF6] ${PAD} py-14 sm:py-20`}>
          <div className="max-w-6xl mx-auto">
            <SectionLabel tone="ink" align="start" className="mb-5 sm:mb-6">{sh.relatedEyebrow}</SectionLabel>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-[#1D211E] leading-[1.1] mb-10">{sh.relatedHeading}</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relArticles.map((a) => (
                <li key={a.slug}>
                  <Link to={l(`/ratgeber/${a.slug}`)} className="group flex h-full flex-col rounded-2xl border border-[#1D211E]/10 bg-[#F4F2EC] p-5 transition-colors hover:border-[#A74F2B]/40">
                    <span className="text-xs uppercase tracking-[0.16em] text-[#1D211E]/55">{lang === 'de' ? 'Ratgeber' : 'Guide'} · {a[lang].readMin} {lang === 'de' ? 'Min.' : 'min'}</span>
                    <span className="mt-3 text-base font-medium text-[#1D211E] leading-[1.35]">{a[lang].title}</span>
                    <ArrowRight className="mt-auto pt-3 h-7 w-7 text-[#A74F2B] transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </li>
              ))}
              {relCourse && (
                <li>
                  <Link to={l(`/courses/${relCourse.slug}`)} className="group flex h-full flex-col rounded-2xl bg-[#324039] p-5 transition-colors hover:bg-[#37453E]">
                    <span className="text-xs uppercase tracking-[0.16em] text-primary/60">{sh.courseTag}</span>
                    <span className="mt-3 text-base font-medium text-primary leading-[1.35]">{courseText(relCourse, lang).title}</span>
                    <span className="mt-2 text-sm text-primary/70 leading-[1.55]">{courseText(relCourse, lang).description}</span>
                    <ArrowRight className="mt-auto pt-3 h-7 w-7 text-primary/80 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </section>

        <CtaBand tone="dark" secondary="coaching" />
        <Footer />
      </main>
    </>
  )
}
