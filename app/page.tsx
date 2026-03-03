import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { BrandStorySection } from "@/components/brand-story-section"
import { MarqueeBand } from "@/components/marquee-band"
import { FeaturedDropSection } from "@/components/featured-drop-section"
import { ShopGridSection } from "@/components/shop-grid-section"
import { SocialProofSection } from "@/components/social-proof-section"
import { PromoBandSection } from "@/components/promo-band-section"
import { TrustSection } from "@/components/trust-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <BrandStorySection />
      <MarqueeBand />
      <FeaturedDropSection />
      <ShopGridSection />
      <SocialProofSection />
      <PromoBandSection />
      <TrustSection />
      <Footer />
    </main>
  )
}
