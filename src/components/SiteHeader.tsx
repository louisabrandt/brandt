import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowRight, Menu, X } from 'lucide-react'
import { NAV } from '../nav'
import { useLang } from '../i18n/lang'
import { useContent } from '../i18n/content'
import LangSwitch from './LangSwitch'
import BookLink from './BookLink'
import { OffersMenu, OffersMobile } from './OffersMenu'

/** Persistent top navigation for the sub-pages (solid dark bar). */
export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { l } = useLang()
  const c = useContent()

  const label = (key: (typeof NAV)[number]['key']) => c.nav[key]

  return (
    <header className="sticky top-0 z-50 bg-[#2E3A33] shadow-[0_8px_30px_-10px_rgba(0,0,0,0.45)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 lg:px-14 h-14 flex items-center justify-between gap-4">
        <Link
          to={l('/')}
          className="text-primary text-xl font-serif font-medium tracking-[0.01em]"
        >
          Brandt
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-sm whitespace-nowrap">
          {NAV.map((n) =>
            'menu' in n ? (
              <OffersMenu key={n.to} kind={n.menu} label={label(n.key)} triggerClass="py-2 text-primary/70 hover:text-primary transition-colors" />
            ) : (
              <NavLink
                key={n.to}
                to={l(n.to)}
                end
                className={({ isActive }) =>
                  `transition-colors ${
                    isActive ? 'text-primary' : 'text-primary/70 hover:text-primary'
                  }`
                }
              >
                {label(n.key)}
              </NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="hidden sm:block">
            <LangSwitch />
          </div>
          <BookLink className="group inline-flex items-center gap-1.5 hover:gap-2.5 transition-all duration-300 bg-[#A74F2B] hover:bg-[#9E4826] rounded-full pl-4 pr-1 py-1 text-[#F1EFE7] font-medium text-xs sm:text-sm">
            <span>{c.nav.book}</span>
            <span className="flex items-center justify-center bg-[#7C3A1E] rounded-full w-7 h-7 transition-transform duration-300 group-hover:scale-110">
              <ArrowRight className="w-3.5 h-3.5 text-[#F1EFE7]" strokeWidth={1.5} />
            </span>
          </BookLink>

          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden flex items-center justify-center h-9 w-9 rounded-full text-primary/80 hover:text-primary"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-primary/10 bg-[#2E3A33] px-4 sm:px-6 py-3">
          <nav className="flex flex-col">
            {NAV.map((n) =>
              'menu' in n ? (
                <OffersMobile key={n.to} kind={n.menu} to={n.to} label={label(n.key)} onNavigate={() => setOpen(false)} />
              ) : (
                <NavLink
                  key={n.to}
                  to={l(n.to)}
                  end
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `py-3 text-base ${isActive ? 'text-primary' : 'text-primary/80'}`
                  }
                >
                  {label(n.key)}
                </NavLink>
              ),
            )}
            <div className="pt-3 mt-1 border-t border-primary/10">
              <LangSwitch />
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
