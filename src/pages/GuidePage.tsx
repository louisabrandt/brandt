import { Link } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader'
import SectionLabel from '../components/SectionLabel'
import Reveal from '../components/Reveal'
import CtaBand from '../sections/CtaBand'
import Footer from '../sections/Footer'
import { useLang } from '../i18n/lang'
import { ARTICLES, GUIDE_INDEX } from '../i18n/articles'

/** Ratgeber / guide overview: /ratgeber · /en/guide. Newest first. */
const PAD = 'px-4 sm:px-6 md:px-10 lg:px-14'

export default function GuidePage() {
  const { lang, l } = useLang()
  const g = GUIDE_INDEX[lang]
  const list = [...ARTICLES].sort((x, y) => y.published.localeCompare(x.published))
  return (
    <>
      <SiteHeader />
      <main className="bg-[#2E3A33] overflow-x-hidden">
        <section className={`bg-[#2E3A33] ${PAD} pt-12 pb-14 sm:pt-20 sm:pb-20`}>
          <div className="max-w-6xl mx-auto">
            <SectionLabel align="start" className="mb-5 sm:mb-6">{g.eyebrow}</SectionLabel>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-normal text-primary leading-[1.05] max-w-4xl">
              {g.title} <span className="font-serif italic">{g.titleItalic}</span>
            </h1>
          </div>
        </section>
        <section className={`bg-[#F4F2EC] ${PAD} py-14 sm:py-20`}>
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
            {list.map((a, i) => {
              const t = a[lang]
              return (
                <Reveal key={a.slug} index={i}>
                  <Link to={l(`/ratgeber/${a.slug}`)} className="group block h-full rounded-2xl bg-[#ECEAE2] border border-[#1D211E]/8 overflow-hidden hover:border-[#1D211E]/20 transition-colors">
                    <div className="aspect-[16/9] overflow-hidden" style={{ backgroundColor: '#78744a' }}>
                      <img src={a.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                    </div>
                    <div className="p-6 md:p-7">
                      <h2 className="text-xl md:text-2xl font-normal text-[#1D211E] leading-[1.2]">{t.title}</h2>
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
        </section>
        <CtaBand tone="dark" secondary="coaching" />
        <Footer />
      </main>
    </>
  )
}
