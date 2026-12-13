// IndexNow: tells Bing (and through it ChatGPT search / Copilot), Yandex, Seznam and Naver
// that pages changed, so they recrawl within hours instead of weeks.
// Run AFTER a deploy is live:  node scripts/indexnow.mjs            (all sitemap URLs)
//                              node scripts/indexnow.mjs /ratgeber/x/ (only these paths)
// The key file public/42805b248596c6b9f544f3fafbe796a0.txt must be live at https://louisabrandt.com/42805b248596c6b9f544f3fafbe796a0.txt
import { readFileSync } from 'node:fs'

const HOST = 'louisabrandt.com'
const KEY = '42805b248596c6b9f544f3fafbe796a0'
const args = process.argv.slice(2)
const urls = args.length
  ? args.map((p) => (p.startsWith('http') ? p : `https://${HOST}${p}`))
  : [...readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
})
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URL(s)`)
if (res.status >= 400) console.log(await res.text())
