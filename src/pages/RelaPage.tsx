import SiteHeader from '../components/SiteHeader'
import { RelaHero, RelaModes, RelaInside, RelaPricing, RelaNotes } from '../sections/Rela'
import Footer from '../sections/Footer'

/** /rela — the RELA by Brandt companion app: what it is, what's inside, pricing. */
export default function RelaPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-[#2E3A33] overflow-x-hidden">
        <RelaHero />
        <RelaModes />
        <RelaInside />
        <RelaPricing />
        <RelaNotes />
        <Footer />
      </main>
    </>
  )
}
