import { config } from "@/config"

import { AnalyzeApp } from "@/components/pages/analyze/analyze-app"
import { Footer } from "@/components/pages/home/footer"
import { Header } from "@/components/pages/home/header"
import { StructuredData } from "@/components/structured-data"

export function Analyze() {
  return (
    <>
      <StructuredData
        type="WebApplication"
        pageUrl={`${config.url}/analyze`}
        pageTitle="JSON Formatter & Analyzer"
        pageDescription="Convert your JSON or text to various formats and see real-time GPT-4 token counts. Analyze, optimize, and understand your prompts or datasets efficiently."
      />
      <div className="min-h-screen">
        <Header />
        <main className="px-4 py-8 sm:px-6 lg:px-8">
          <AnalyzeApp />
        </main>
        <Footer />
      </div>
    </>
  )
}
