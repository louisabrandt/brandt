import { Link } from 'react-router-dom'
import { NAV } from '../nav'
import { useLang } from '../i18n/lang'
import { useContent } from '../i18n/content'
import NewsletterSignup from '../components/NewsletterSignup'

export default function Footer() {
  const { lang, l } = useLang()
  const c = useContent()
  return (
    <footer className="bg-[#2E3A33] border-t border-white/10 px-4 sm:px-6 md:px-10 lg:px-14 py-14 sm:py-16">
      <div className="max-w-6xl mx-auto">
        {/* Newsletter / stay in touch (also how people hear about new courses & group formats) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center pb-12 mb-12 border-b border-white/10">
          <div>
            <p className="text-primary text-lg font-medium">{c.newsletter.heading}</p>
            <p className="mt-2 text-primary/60 text-sm leading-[1.6] max-w-md">{c.newsletter.text}</p>
          </div>
          <div className="lg:justify-self-end w-full lg:max-w-sm">
            <NewsletterSignup />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img
              src="/motif-hearts.svg"
              alt=""
              aria-hidden="true"
              className="h-11 w-auto mb-3 opacity-90"
            />
            <div className="flex items-center gap-1">
              <span className="text-2xl font-serif font-medium tracking-[0.01em]" style={{ color: '#F1EFE7' }}>
                Brandt
              </span>
            </div>
            <p className="mt-3 text-primary/60 text-sm leading-[1.6] max-w-xs">{c.footer.tagline}</p>
          </div>

          {/* Navigate */}
          <div>
            <p className="text-primary/60 text-xs uppercase tracking-[0.22em] mb-4">{c.footer.navigate}</p>
            <ul className="space-y-2.5">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={l(n.to)} className="text-primary/75 hover:text-primary transition-colors text-sm">
                    {c.nav[n.key]}
                  </Link>
                </li>
              ))}
              <li>
                <Link to={l('/ratgeber')} className="text-primary/75 hover:text-primary transition-colors text-sm">
                  {lang === 'de' ? 'Ratgeber' : 'Guide'}
                </Link>
              </li>
              <li>
                <Link to={l('/paartherapie-gottman-methode')} className="text-primary/75 hover:text-primary transition-colors text-sm">
                  {lang === 'de' ? 'Gottman-Methode' : 'Gottman Method'}
                </Link>
              </li>
              <li>
                <Link to={l('/paartherapie-lust-sexualitaet')} className="text-primary/75 hover:text-primary transition-colors text-sm">
                  {lang === 'de' ? 'Lust & Sexualität' : 'Desire & sex'}
                </Link>
              </li>
              <li>
                <a href="https://g.page/r/Cd2omF7j2M0DEBM" target="_blank" rel="noopener" className="text-primary/75 hover:text-primary transition-colors text-sm">
                  {lang === 'de' ? 'Google-Bewertungen' : 'Google reviews'}
                </a>
              </li>
            </ul>
          </div>

          {/* Sessions */}
          <div>
            <p className="text-primary/60 text-xs uppercase tracking-[0.22em] mb-4">{c.footer.sessions}</p>
            <ul className="space-y-2.5 text-sm text-primary/75">
              {c.footer.sessionsItems.map((s, i) => {
                // The two acquisition channels: a keyword link to each landing page from every page.
                const to = i === 0 ? '/paartherapie-online' : i === 1 ? '/paartherapie-zypern' : i === 2 ? '/paarberatung-online' : i === 3 ? '/eheberatung-online' : null
                return (
                  <li key={s}>
                    {to ? <Link to={l(to)} className="hover:text-primary transition-colors underline-offset-4 hover:underline">{s}</Link> : s}
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-primary/60 text-xs uppercase tracking-[0.22em] mb-4">{c.footer.contact}</p>
            <a href="mailto:lb@louisabrandt.com" className="block text-primary/75 hover:text-primary transition-colors text-sm">
              lb@louisabrandt.com
            </a>
            <a
              href="https://wa.me/491708809105"
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-2 text-primary/75 hover:text-primary transition-colors text-sm"
            >
              WhatsApp: +49 170 8809105
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-primary/60">
          <p>{c.footer.rights}</p>
          <div className="flex items-center gap-5">
            <a href="/impressum" className="hover:text-primary/70 transition-colors">
              {c.footer.imprint}
            </a>
            <a href="/datenschutz" className="hover:text-primary/70 transition-colors">
              {c.footer.privacy}
            </a>
            <a href="/agb" className="hover:text-primary/70 transition-colors">
              {c.footer.terms}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
