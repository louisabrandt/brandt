import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { useLang } from '../i18n/lang'
import { useContent } from '../i18n/content'

/** Menu columns: how I work (process & prices + approach), where, concerns. */
function useColumns() {
  const o = useContent().offers
  const [where, concerns, approach] = o.groups
  return [
    { heading: o.menuHow, items: [o.menuPrices, ...approach.items] },
    where,
    concerns,
  ]
}

/** Desktop dropdown behind the "Paarberatung" nav item. Opens on hover and on click (a click never
 *  toggles it shut, since hover already opened it),
 *  closes on Escape, outside click and navigation. `pill` centres the panel on the
 *  hero navbar (the wrapper is then not the positioning parent). */
export function OffersMenu({ label, triggerClass, pill = false }: { label: string; triggerClass: string; pill?: boolean }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()
  const { l } = useLang()
  const cols = useColumns()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const strip = (p: string) => p.replace(/\/$/, '')
  const active = cols.some((c) => c.items.some((it) => strip(l(it.to)) === strip(pathname)))

  return (
    <div ref={ref} className={pill ? '' : 'relative'} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen(true)}
        className={`inline-flex items-center gap-1 whitespace-nowrap ${triggerClass} ${active ? 'text-primary' : ''}`}
      >
        {label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} strokeWidth={1.75} aria-hidden />
      </button>
      {open && (
        <div className={`absolute top-full z-50 pt-3 ${pill ? 'left-1/2 -translate-x-1/2' : '-left-6'}`}>
          <div className="grid grid-cols-3 gap-8 w-[44rem] max-w-[calc(100vw-2rem)] rounded-2xl border border-primary/10 bg-[#2E3A33] p-7 text-left whitespace-normal shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)]">
            {cols.map((c) => (
              <div key={c.heading}>
                <p className="text-primary/50 text-xs uppercase tracking-[0.2em] mb-3">{c.heading}</p>
                <ul className="space-y-3">
                  {c.items.map((it) => (
                    <li key={it.to}>
                      <Link to={l(it.to)} onClick={() => setOpen(false)} className="group block">
                        <span className="block text-sm text-primary/90 group-hover:text-primary">{it.label}</span>
                        {it.desc && <span className="mt-0.5 block text-xs leading-[1.5] text-primary/55">{it.desc}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/** Mobile menu entry: the label links to the process page, the chevron reveals every offer page. */
export function OffersMobile({ label, onNavigate }: { label: string; onNavigate: () => void }) {
  const [open, setOpen] = useState(false)
  const { l } = useLang()
  const cols = useColumns()
  return (
    <div>
      <div className="flex items-center justify-between">
        <NavLink to={l('/coaching')} end onClick={onNavigate} className={({ isActive }) => `py-3 text-base ${isActive ? 'text-primary' : 'text-primary/80'}`}>
          {label}
        </NavLink>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={label}
          className="flex h-10 w-10 items-center justify-center rounded-full text-primary/70 hover:text-primary"
        >
          <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} strokeWidth={1.5} />
        </button>
      </div>
      {open && (
        <div className="mb-2 ml-3 border-l border-primary/15 pl-4 space-y-4 py-1">
          {cols.map((c) => (
            <div key={c.heading}>
              <p className="text-primary/45 text-xs uppercase tracking-[0.2em] mb-1">{c.heading}</p>
              {c.items.map((it) => (
                <Link key={it.to} to={l(it.to)} onClick={onNavigate} className="block py-1.5 text-sm text-primary/80 hover:text-primary">
                  {it.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
