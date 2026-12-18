import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionLabel from '../components/SectionLabel'
import { useLang } from '../i18n/lang'
import { useContent } from '../i18n/content'

/**
 * "For your situation": the hub that links every landing page (where / concern / approach)
 * from the Coaching page. Same data as the footer column, with a short line per page.
 */
export default function OfferLinks() {
  const { l } = useLang()
  const o = useContent().offers
  return (
    <section className="bg-[#F4F2EC] px-4 sm:px-6 md:px-10 lg:px-14 py-14 sm:py-20">
      <div className="max-w-6xl mx-auto">
        <SectionLabel tone="ink" align="start" className="mb-5 sm:mb-6">{o.heading}</SectionLabel>
        <h2 className="text-3xl md:text-4xl font-normal text-[#1D211E] leading-[1.1]">{o.lead}</h2>
        <p className="mt-4 max-w-2xl text-[#1D211E]/70 text-base leading-[1.6]">{o.text}</p>
        <div className="mt-10 space-y-10">
          {o.groups.map((g) => (
            <div key={g.heading}>
              <p className="text-xs uppercase tracking-[0.22em] text-[#1D211E]/55 mb-4">{g.heading}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {g.items.map((it) => (
                  <li key={it.to}>
                    <Link
                      to={l(it.to)}
                      className="group flex h-full flex-col rounded-2xl border border-[#1D211E]/10 bg-[#FBFAF6] p-5 transition-colors hover:border-[#A74F2B]/40"
                    >
                      <span className="text-lg font-medium text-[#1D211E]">{it.label}</span>
                      <span className="mt-2 text-sm text-[#1D211E]/70 leading-[1.6]">{it.desc}</span>
                      <ArrowRight className="mt-auto pt-3 h-7 w-7 text-[#A74F2B] transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
