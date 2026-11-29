import { Check, ShieldCheck } from 'lucide-react'
import SectionLabel from '../components/SectionLabel'
import Reveal from '../components/Reveal'
import PrimaryCTA from '../components/PrimaryCTA'
import SecondaryCTA from '../components/SecondaryCTA'
import { BOOK_TO } from '../nav'
import { TEXT_COLOR, relaUrl } from '../constants'
import { useLang } from '../i18n/lang'
import { useContent } from '../i18n/content'

/** The RELA app page sections. All copy lives in content.ts (`rela`). */

const PAD = 'px-4 sm:px-6 md:px-10 lg:px-14'

export function RelaHero() {
  const { lang } = useLang()
  const r = useContent().rela
  return (
    <section className={`bg-[#2E3A33] ${PAD} pt-12 pb-14 sm:pt-20 sm:pb-24 md:pt-24 md:pb-28`}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1.15fr_1fr] gap-10 md:gap-14 items-center">
        <div>
          <SectionLabel align="start" className="mb-5 sm:mb-6">
            {r.eyebrow}
          </SectionLabel>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-normal text-primary leading-[1.05]">
            {r.heading} <span className="font-serif italic">{r.headingItalic}</span>
          </h1>
          <p className="mt-6 max-w-xl text-primary/70 text-sm md:text-base leading-[1.7]">{r.sub}</p>
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <PrimaryCTA label={r.register} href={relaUrl(lang, 'register')} className="self-start" />
            <SecondaryCTA label={r.login} href={relaUrl(lang, 'login')} className="self-start" />
          </div>
          <p className="mt-4 text-primary/60 text-xs">{r.note}</p>
        </div>
        <div
          className="relative aspect-square md:aspect-[4/5] rounded-2xl overflow-hidden"
          style={{ backgroundColor: '#78744a' }}
        >
          <img
            src="/illustrations/into-their-world.webp"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}

export function RelaModes() {
  const r = useContent().rela.modes
  const cards = [r.alone, r.together]
  return (
    <section className={`bg-[#F4F2EC] ${PAD} py-14 sm:py-24 md:py-28`}>
      <div className="max-w-6xl mx-auto">
        <SectionLabel tone="ink" align="start" className="mb-5 sm:mb-6">
          {r.eyebrow}
        </SectionLabel>
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-[#1D211E] max-w-3xl leading-[1.05] mb-12">
          {r.heading} <span className="font-serif italic">{r.headingItalic}</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {cards.map((card, i) => (
            <Reveal
              key={card.title}
              index={i}
              className="rounded-2xl bg-[#ECEAE2] border border-[#1D211E]/8 p-6 md:p-8"
            >
              <h3 className="text-lg font-medium text-[#1D211E]">{card.title}</h3>
              <p className="mt-3 text-[#1D211E]/75 text-sm md:text-base leading-[1.6]">{card.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function RelaInside() {
  const r = useContent().rela.inside
  return (
    <section className={`bg-[#2E3A33] ${PAD} py-14 sm:py-24 md:py-28`}>
      <div className="max-w-6xl mx-auto">
        <SectionLabel align="start" className="mb-5 sm:mb-6">
          {r.eyebrow}
        </SectionLabel>
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-primary max-w-3xl leading-[1.05] mb-12">
          {r.heading} <span className="font-serif italic">{r.headingItalic}</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {r.items.map((item, i) => (
            <Reveal
              key={item.title}
              index={i}
              className={`rounded-2xl p-6 flex flex-col ${
                item.louisa ? 'bg-[#3C4B43] ring-1 ring-[#A74F2B]/40' : 'bg-[#324039]'
              }`}
            >
              <div className="h-6 flex items-center justify-between gap-3">
                <span className="text-primary/60 text-xs tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {item.louisa && (
                  <span className="text-xs uppercase tracking-[0.18em] text-[#F1EFE7] bg-[#A74F2B] rounded-full px-2.5 py-0.5">
                    {r.withLouisa}
                  </span>
                )}
              </div>
              <h3 className="mt-4 text-lg font-medium leading-snug" style={{ color: TEXT_COLOR }}>
                {item.title}
              </h3>
              <p className="mt-3 text-primary/70 text-sm leading-[1.6]">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Ticks({ items, tone }: { items: readonly string[]; tone: 'paper' | 'dark' }) {
  const text = tone === 'paper' ? 'text-[#1D211E]/80' : 'text-primary/80'
  const tick = tone === 'paper' ? 'text-[#5e6b4a]' : 'text-primary/70'
  return (
    <ul className="mt-6 flex flex-col gap-2.5 flex-1">
      {items.map((item) => (
        <li key={item} className={`flex items-start gap-2 text-sm leading-[1.5] ${text}`}>
          <Check className={`mt-0.5 h-4 w-4 shrink-0 ${tick}`} strokeWidth={2} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function RelaPricing() {
  const { lang } = useLang()
  const r = useContent().rela.pricing
  return (
    <section className={`bg-[#F4F2EC] ${PAD} py-14 sm:py-24 md:py-28`}>
      <div className="max-w-6xl mx-auto">
        <SectionLabel tone="ink" align="start" className="mb-5 sm:mb-6">
          {r.eyebrow}
        </SectionLabel>
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-[#1D211E] max-w-3xl leading-[1.05] mb-12">
          {r.heading} <span className="font-serif italic">{r.headingItalic}</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {r.tiers.map((tier, i) => (
            <Reveal
              key={tier.name}
              index={i}
              className="rounded-2xl bg-[#ECEAE2] border border-[#1D211E]/8 p-6 md:p-8 flex flex-col"
            >
              <h3 className="text-lg font-medium text-[#1D211E]">{tier.name}</h3>
              <p className="mt-2 text-2xl font-medium text-[#1D211E] tabular-nums">{tier.price}</p>
              <p className="mt-2 text-[#1D211E]/65 text-sm leading-[1.5]">{tier.tagline}</p>
              <Ticks items={tier.items} tone="paper" />
              <div className="mt-8 flex flex-col gap-2">
                <PrimaryCTA label={tier.cta} href={relaUrl(lang, 'register')} className="self-start" />
                <span className="h-4 text-[#1D211E]/65 text-xs">{tier.note}</span>
              </div>
            </Reveal>
          ))}

          {/* Working with Louisa — the featured dark accent card */}
          <Reveal
            index={2}
            className="noise-overlay relative overflow-hidden rounded-2xl bg-[#3C4B43] ring-1 ring-[#A74F2B]/40 p-6 md:p-8 flex flex-col md:col-span-2 lg:col-span-1"
          >
            <h3 className="text-lg font-medium" style={{ color: TEXT_COLOR }}>
              {r.louisa.name}
            </h3>
            <p className="mt-2 text-2xl font-medium text-primary tabular-nums">{r.louisa.price}</p>
            <p className="mt-2 text-primary/70 text-sm leading-[1.5]">{r.louisa.tagline}</p>
            <Ticks items={r.louisa.items} tone="dark" />
            <p className="mt-6 text-primary/70 text-xs leading-[1.5]">{r.louisa.access}</p>
            <div className="mt-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <PrimaryCTA label={r.louisa.cta} href={relaUrl(lang, 'invite')} className="self-start whitespace-nowrap" />
              <SecondaryCTA label={r.louisa.secondary} to={BOOK_TO} className="self-start whitespace-nowrap" />
            </div>
          </Reveal>
        </div>

        <p className="mt-6 text-[#1D211E]/65 text-xs">{r.vat}</p>
      </div>
    </section>
  )
}

export function RelaNotes() {
  const r = useContent().rela
  return (
    <section className={`bg-[#2E3A33] ${PAD} py-12 sm:py-16`}>
      <div className="max-w-3xl mx-auto flex flex-col gap-4 text-center">
        <p className="inline-flex items-start sm:items-center justify-center gap-2 text-primary/70 text-sm leading-[1.6]">
          <ShieldCheck className="mt-0.5 sm:mt-0 h-4 w-4 shrink-0 text-primary/60" strokeWidth={1.5} />
          <span>{r.privacy}</span>
        </p>
        <p className="text-primary/60 text-xs leading-[1.6]">{r.disclaimer}</p>
      </div>
    </section>
  )
}
