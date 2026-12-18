import SiteHeader from '../components/SiteHeader'
import Services from '../sections/Services'
import WhatToExpect from '../sections/WhatToExpect'
import OfferLinks from '../sections/OfferLinks'
import HowItWorks from '../sections/HowItWorks'
import WhatChanges from '../sections/WhatChanges'
import FAQ from '../sections/FAQ'
import CtaBand from '../sections/CtaBand'
import Footer from '../sections/Footer'

export default function Coaching() {
  return (
    <>
      <SiteHeader />
      <main className="bg-[#2E3A33] overflow-x-hidden">
        <Services />
        <OfferLinks />
        <WhatToExpect />
        <HowItWorks />
        <WhatChanges />
        <FAQ />
        <CtaBand secondary="courses" />
        <Footer />
      </main>
    </>
  )
}
