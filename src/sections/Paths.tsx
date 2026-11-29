import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SectionLabel from '../components/SectionLabel'
import Reveal from '../components/Reveal'
import { TEXT_COLOR } from '../constants'
import { useLang } from '../i18n/lang'
import { useContent } from '../i18n/content'

export default function Paths() {
  const { l } = useLang()
  const c = useContent()

  const cards = [
    { to: '/coaching', image: '/illustrations/how-01-consultation.webp', accent: '#807e4d', ...c.paths.coaching },
    { to: '/courses', image: '/illustrations/finding-your-purpose.webp', accent: '#e39e25', ...c.paths.courses },
  ]

  return (
    <section className="bg-[#2E3A33] px-4 sm:px-6 md:px-10 lg:px-14 py-14 sm:py-24 md:py-28">
      <div className="max-w-6xl mx-auto">
        <SectionLabel align="start" className="mb-5 sm:mb-6">
          {c.paths.eyebrow}
        </SectionLabel>
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-primary max-w-3xl leading-[1.05] mb-12">
          {c.paths.heading} <span className="font-serif italic">{c.paths.headingItalic}</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {cards.map((p, i) => (
            <Reveal key={p.to} index={i}>
              <Link
                to={l(p.to)}
                className="group h-full rounded-2xl bg-[#324039] flex flex-col overflow-hidden hover:bg-[#37453E] transition-colors"
              >
                <div
                  className="relative aspect-[16/9] overflow-hidden"
                  style={{ backgroundColor: p.accent }}
                >
                  <img
                    src={p.image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 md:p-8 flex flex-col flex-1">
                  <span className="text-primary/60 text-xs uppercase tracking-[0.16em]">
                    {p.label}
                  </span>
                  <h3 className="mt-2 text-2xl sm:text-3xl font-medium" style={{ color: TEXT_COLOR }}>
                    {p.title}
                  </h3>
                  <p className="mt-3 text-primary/70 text-sm sm:text-base leading-[1.6] flex-1">
                    {p.desc}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm text-primary/70 group-hover:text-primary transition-colors">
                    {p.cta}
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Compact teaser for the RELA app */}
        <Reveal index={2} className="mt-4 md:mt-5">
          <Link
            to={l('/rela')}
            className="group rounded-2xl border border-primary/15 hover:bg-[#324039] transition-colors p-6 md:px-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8"
          >
            <span className="text-primary/60 text-xs uppercase tracking-[0.16em] sm:w-48 shrink-0">
              {c.paths.app.label}
            </span>
            <p className="text-primary/70 text-sm sm:text-base leading-[1.6] flex-1">{c.paths.app.text}</p>
            <span className="inline-flex items-center gap-1.5 text-sm text-primary/70 group-hover:text-primary transition-colors shrink-0">
              {c.paths.app.cta}
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
