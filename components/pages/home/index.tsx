import { config } from "@/config"

import { CtaSection } from "@/components/pages/home/cta"
import { FeaturesSection } from "@/components/pages/home/features"
import { Footer } from "@/components/pages/home/footer"
import { Header } from "@/components/pages/home/header"
import { HeroSection } from "@/components/pages/home/hero"
import { StructuredData } from "@/components/structured-data"

export function Home() {
  return (
    <>
      <StructuredData type="WebSite" pageUrl={config.url} />
      <div className="from-background to-muted/10 min-h-screen bg-linear-to-b">
        <Header />
        <HeroSection />
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-0">
          <FeaturesSection />
          <CtaSection />
        </main>
        <Footer />
      </div>
    </>
  )
}
