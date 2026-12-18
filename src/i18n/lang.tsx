import { createContext, useContext, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { ARTICLES } from './articles'

export type Lang = 'de' | 'en'

interface LangCtx {
  lang: Lang
  /** Localize an internal path for the current language ('/en' prefix for EN). */
  l: (path: string) => string
  /** The same page path in the other language. */
  other: { lang: Lang; path: string }
}

const Ctx = createContext<LangCtx>({ lang: 'de', l: (p) => p, other: { lang: 'en', path: '/en' } })

/**
 * Pages whose English URL differs from the German one (keyword in the URL for each language).
 * Base paths are the German paths; English = '/en' + EN_SLUGS[base] (or '/en' + base if absent).
 */
export const EN_SLUGS: Record<string, string> = {
  '/paartherapie-zypern': '/couples-therapy-paphos',
  '/paartherapie-online': '/online-couples-therapy',
  '/einzelcoaching': '/individual-coaching',
  '/eheberatung-online': '/online-marriage-counselling',
  '/paartherapie-auswanderer': '/couples-therapy-expats',
  '/paartherapie-gottman-methode': '/gottman-method-couples-therapy',
  '/paartherapie-lust-sexualitaet': '/couples-counselling-desire-sex',
  '/ratgeber': '/guide',
  ...Object.fromEntries(ARTICLES.map((a) => [`/ratgeber/${a.slug}`, `/guide/${a.enSlug}`])),
}
const DE_FROM_EN: Record<string, string> = Object.fromEntries(Object.entries(EN_SLUGS).map(([de, en]) => [en, de]))

/** Strip a leading '/en' from a pathname, returning the language-neutral (German) base. */
export function basePath(pathname: string): string {
  if (pathname === '/en') return '/'
  if (pathname.startsWith('/en/')) {
    const rest = pathname.slice(3).replace(/\/$/, '')
    return DE_FROM_EN[rest] ?? rest
  }
  return pathname.replace(/(.)\/$/, '$1')
}

export function langFromPath(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'de'
}

/** Build a localized path: DE stays at the root, EN gets an '/en' prefix. */
export function localize(path: string, lang: Lang): string {
  if (lang === 'de') return path
  if (path === '/') return '/en'
  const [base, hash] = path.split('#')
  return `/en${EN_SLUGS[base] ?? base}${hash ? `#${hash}` : ''}`
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  const base = basePath(pathname)
  const otherLang: Lang = lang === 'de' ? 'en' : 'de'

  const value: LangCtx = {
    lang,
    l: (path) => localize(path, lang),
    other: { lang: otherLang, path: localize(base, otherLang) },
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useLang(): LangCtx {
  return useContext(Ctx)
}
