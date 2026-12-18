import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BOOKING, hasUrl } from '../booking'
import { useLang } from '../i18n/lang'
import WordsPullUpMultiStyle, { type Segment } from '../components/WordsPullUpMultiStyle'
import SectionLabel from '../components/SectionLabel'
import Reveal from '../components/Reveal'
import PrimaryCTA from '../components/PrimaryCTA'
import { TEXT_COLOR } from '../constants'
import { useContent } from '../i18n/content'

interface Offering {
  number: string
  title: string
  tagline: string
  description: string
  meta: string
  price: string
}

function OfferingBody({ offering, tone }: { offering: Offering; tone: 'dark' | 'paper' }) {
  const title = tone === 'paper' ? 'text-[#1D211E]' : ''
  const tagline = tone === 'paper' ? 'text-[#1D211E]/65' : 'text-primary/60'
  const desc = tone === 'paper' ? 'text-[#1D211E]/75' : 'text-primary/70'
  const meta = tone === 'paper' ? 'text-[#1D211E]/65' : 'text-primary/60'
  const price = tone === 'paper' ? 'text-[#1D211E]' : 'text-primary'
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3
            className={`text-lg font-medium ${title}`}
            style={tone === 'dark' ? { color: TEXT_COLOR } : undefined}
          >
            {offering.title}
          </h3>
          <p className={`mt-1 text-xs sm:text-sm font-serif italic ${tagline}`}>{offering.tagline}</p>
        </div>
        <span className={`shrink-0 text-sm font-medium tabular-nums ${price}`}>{offering.price}</span>
      </div>
      <p className={`mt-3 text-xs sm:text-sm leading-[1.6] flex-1 ${desc}`}>{offering.description}</p>
      <p className={`mt-4 text-xs tracking-wide ${meta}`}>{offering.meta}</p>
    </>
  )
}

export default function Services() {
  const c = useContent()
  const { l } = useLang()
  const header: Segment[] = [
    { text: c.services.head1, className: 'text-[#1D211E]' },
    { text: c.services.head2, className: 'text-[#1D211E]/65' },
  ]

  return (
    <section
      id="services"
      className="bg-[#F4F2EC] px-4 sm:px-6 md:px-10 lg:px-14 py-14 sm:py-24 md:py-28"
    >
      <div className="max-w-6xl mx-auto">
        <SectionLabel tone="ink" align="start" className="mb-5 sm:mb-6">
          {c.services.eyebrow}
        </SectionLabel>

        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal max-w-3xl mb-12">
          <WordsPullUpMultiStyle segments={header} className="!justify-start text-left" />
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {/* Free intro call — featured dark accent card */}
          <Reveal
            index={0}
            className="noise-overlay relative overflow-hidden rounded-2xl bg-[#3C4B43] ring-1 ring-[#A74F2B]/40 p-6 md:p-8 flex flex-col md:col-span-2 min-h-[260px]"
          >
            <span className="self-start text-xs uppercase tracking-[0.18em] text-[#F1EFE7] bg-[#A74F2B] rounded-full px-2.5 py-1">
              {c.services.featured.price}
            </span>
            <h3 className="mt-5 text-xl font-medium" style={{ color: TEXT_COLOR }}>
              {c.services.featured.title}
            </h3>
            <p className="mt-1 text-primary/60 text-xs sm:text-sm font-serif italic">
              {c.services.featured.tagline}
            </p>
            <p className="mt-3 text-primary/70 text-xs sm:text-sm leading-[1.6] flex-1">
              {c.services.featured.description}
            </p>

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {c.services.included.map((item) => (
                <li key={item} className="flex items-center gap-1.5 text-primary/75 text-xs">
                  <Check className="h-3.5 w-3.5 text-[#5e6b4a]" strokeWidth={2} />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-2">
              <PrimaryCTA label={c.services.cta} />
              <span className="text-primary/60 text-xs">{c.services.trust}</span>
            </div>
          </Reveal>

          {/* Sessions & formats — light surface cards */}
          {c.services.offerings.map((o, i) => (
            <Reveal
              key={o.number}
              index={i + 1}
              className="rounded-2xl bg-[#ECEAE2] border border-[#1D211E]/8 p-6 flex flex-col min-h-[240px]"
            >
              <span className="text-[#1D211E]/65 text-xs tabular-nums">{o.number}</span>
              <div className="mt-3 flex flex-col flex-1">
                <OfferingBody offering={o} tone="paper" />
              </div>
            </Reveal>
          ))}
        </div>

        {/* Price reference + VAT note */}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[#1D211E]/65 text-xs uppercase tracking-[0.18em]">
              {c.services.priceLabel}
            </span>
            {c.services.pricing.map((p) => (
              <span
                key={p}
                className="rounded-full border border-[#1D211E]/15 bg-[#ECEAE2] px-4 py-2 text-xs text-[#1D211E]/85 tabular-nums"
              >
                {p}
              </span>
            ))}
          </div>
          <p className="text-[#1D211E]/65 text-xs">{c.services.pricingNote}</p>
        </div>

        {/* What every package includes: why the price is worth it */}
        <div className="mt-8 rounded-2xl bg-[#ECEAE2] border border-[#1D211E]/8 p-6 md:p-8 max-w-3xl">
          <h2 className="text-lg md:text-xl font-medium text-[#1D211E]">{c.services.value.heading}</h2>
          <ul className="mt-4 space-y-2.5">
            {c.services.value.items.map((v) => (
              <li key={v} className="flex gap-3 text-[#1D211E]/80 text-sm md:text-base leading-[1.6]">
                <Check className="mt-1 h-4 w-4 shrink-0 text-[#5e6b4a]" strokeWidth={2} /> {v}
              </li>
            ))}
          </ul>
        </div>

        {/* Rhythm (deliberately non-binding) + "Which fits us?" */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-8 lg:gap-12">
          <div>
            <h3 className="text-xl md:text-2xl font-normal text-[#1D211E]">{c.services.rhythm.heading}</h3>
            <p className="mt-4 text-[#1D211E]/75 text-sm md:text-base leading-[1.7]">{c.services.rhythm.text}</p>
          </div>
          <div className="rounded-2xl border border-[#1D211E]/10 bg-[#ECEAE2] p-6 md:p-8">
            <h3 className="text-xl md:text-2xl font-normal text-[#1D211E]">{c.services.fit.heading}</h3>
            <ul className="mt-5 divide-y divide-[#1D211E]/10">
              {c.services.fit.items.map((item) => {
                const label = (
                  <>
                    {item.a}
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </>
                )
                const cls = 'group mt-1.5 inline-flex items-center gap-2 text-sm md:text-base font-medium text-[#A74F2B] hover:text-[#7C3A1E]'
                return (
                  <li key={item.q} className="py-4 first:pt-0 last:pb-0">
                    <p className="text-[#1D211E]/80 text-base md:text-lg leading-[1.5] font-serif italic">{item.q}</p>
                    {item.to === 'courses' || !hasUrl(BOOKING.intro) ? (
                      <Link to={l(item.to === 'courses' ? '/courses' : '/contact')} className={cls}>{label}</Link>
                    ) : (
                      <a href={BOOKING.intro} target="_blank" rel="noopener noreferrer" className={cls}>{label}</a>
                    )}
                  </li>
                )
              })}
            </ul>
            <p className="mt-5 text-[#1D211E]/65 text-xs leading-[1.6]">{c.services.fit.giftNote}</p>
          </div>
        </div>

        <p className="mt-10 text-[#1D211E]/65 text-sm italic font-serif">{c.services.availability}</p>
      </div>
    </section>
  )
}
