/**
 * Swappable media — one warm-cream/black footage family across the whole site.
 *
 * Both clips are AI-generated, self-hosted in /public/videos, and share the
 * same intimate, golden, out-of-focus mood (hands / water at golden hour) so
 * the hero, Features card, and bento read as one world. Drop in Louisa's own
 * footage when ready — keep it to the same warm family.
 */
export const HERO_VIDEO_URL = '/videos/hero.mp4'

/**
 * Lightweight first-frame still for the hero. Painted immediately (it's in the
 * prerendered markup) so the Largest Contentful Paint doesn't wait for the
 * autoplay video to download — and it's what reduced-motion visitors see.
 */
export const HERO_POSTER_URL = '/videos/hero-poster.webp'

export const FEATURE_VIDEO_URL = '/videos/feature.mp4'

/** Primary text color (slightly warmer than the Tailwind `primary` token). */
export const TEXT_COLOR = '#F1EFE7'

/**
 * The single warm accent for primary calls-to-action — a terracotta drawn from
 * the illustration palette. Deep enough for cream text, and legible on both the
 * dark base (#2E3A33) and the warm paper sections (#F4F2EC).
 */
export const ACCENT = '#A74F2B'
export const ACCENT_HOVER = '#9E4826'
export const ACCENT_DEEP = '#8F4021'
/** Warm paper reading-room tokens (matches About + course detail pages). */
export const PAPER = '#F4F2EC'
export const INK = '#1D211E'

/** RELA by Brandt — the companion web app, live on its own subdomain since 30.11.2026. */
export const RELA_APP_URL = 'https://rela.louisabrandt.com'
/** Before the public launch the app shows "coming soon" and the prices stay hidden (4.12.2026). */
export const RELA_LAUNCHED = false

/** Entry points inside the app, per site language (the app is DE/EN too). */
export const RELA_PATHS = {
  de: { register: '/konto?neu', login: '/konto', invite: '/einladung' },
  en: { register: '/en/account?neu', login: '/en/account', invite: '/en/invite' },
} as const

/** Absolute app URL for one entry point in the given language. */
export const relaUrl = (lang: 'de' | 'en', key: keyof (typeof RELA_PATHS)['de']) =>
  `${RELA_APP_URL}${RELA_PATHS[lang][key]}`
