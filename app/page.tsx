import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { Logos } from "@/components/landing/logos"
import { Features } from "@/components/landing/features"
import { AnalyticsPreview } from "@/components/landing/analytics-preview"
import { SdkPreview } from "@/components/landing/sdk-preview"
import { Pricing } from "@/components/landing/pricing"
import { CTA } from "@/components/landing/cta"
import { Footer } from "@/components/landing/footer"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Logos />
        <Features />
        <AnalyticsPreview />
        <SdkPreview />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
