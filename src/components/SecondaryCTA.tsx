import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLang } from '../i18n/lang'

interface SecondaryCTAProps {
  label: string
  to?: string
  /** 'dark' for the black sections, 'paper' for the warm light ones. */
  tone?: 'dark' | 'paper'
  className?: string
  /** External URL (e.g. the RELA app) instead of an internal route. */
  href?: string
}

/**
 * Secondary, lower-emphasis action: a quiet outline button that adapts to the
 * section it sits in. Pairs with the terracotta PrimaryCTA.
 */
export default function SecondaryCTA({
  label,
  to = '/contact',
  tone = 'dark',
  className = '',
  href,
}: SecondaryCTAProps) {
  const { l } = useLang()
  const styles =
    tone === 'paper'
      ? 'border-[#1D211E]/25 text-[#1D211E] hover:bg-[#1D211E]/[0.06]'
      : 'border-primary/25 text-primary hover:bg-primary/[0.08]'
  const cls = `group inline-flex items-center justify-center gap-2 hover:gap-3 transition-all duration-300 rounded-full border px-5 py-[0.65rem] min-h-[2.75rem] font-medium text-sm sm:text-base ${styles} ${className}`
  const inner = (
    <>
      <span>{label}</span>
      <ArrowRight
        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
        strokeWidth={1.5}
      />
    </>
  )
  return href ? (
    <a href={href} rel="noopener" className={cls}>
      {inner}
    </a>
  ) : (
    <Link to={l(to)} className={cls}>
      {inner}
    </Link>
  )
}
