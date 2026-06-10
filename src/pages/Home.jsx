import HeroSection from '../components/sections/HeroSection'
import MarqueeSection from '../components/sections/MarqueeSection'
import TreatmentsGrid from '../components/sections/TreatmentsGrid'
import AuthoritySection from '../components/sections/AuthoritySection'
import BenefitsSection from '../components/sections/BenefitsSection'
import BeforeAfterSection from '../components/sections/BeforeAfterSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import OfferSection from '../components/sections/OfferSection'
import ScarcitySection from '../components/sections/ScarcitySection'
import FaqSection from '../components/sections/FaqSection'
import CtaFinal from '../components/sections/CtaFinal'

export default function Home() {
  return (
    <main id="main-content">
      <HeroSection />
      <MarqueeSection />
      <TreatmentsGrid />
      <AuthoritySection />
      <BenefitsSection />
      <BeforeAfterSection />
      <TestimonialsSection />
      <OfferSection />
      <ScarcitySection />
      <FaqSection />
      <CtaFinal />
    </main>
  )
}
