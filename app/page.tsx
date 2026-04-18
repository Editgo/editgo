import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ScrollingBanner } from "@/components/scrolling-banner"
import { ServicesSection } from "@/components/services-section"
import { BeforeAfterSection } from "@/components/before-after-section"
import { PricingSection } from "@/components/pricing-section"
import { ProcessSection } from "@/components/process-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CTASection } from "@/components/cta-section"
import { FAQSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ScrollingBanner />
      <ServicesSection />
      <BeforeAfterSection />
      <PricingSection />
      <ProcessSection />
      <TestimonialsSection />
      <CTASection />
      <FAQSection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
