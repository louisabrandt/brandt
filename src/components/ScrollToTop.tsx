import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Scrolls to the top on every route change, or to the #anchor if the link has one
 *  (e.g. /einzelcoaching#trennung from the Einzelcoaching menu). */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const t = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
      return () => window.clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}
