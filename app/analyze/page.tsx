import { Metadata } from "next"
import dynamic from "next/dynamic"
import { config } from "@/config"

const Analyze = dynamic(
  () =>
    import("@/components/pages/analyze").then((mod) => ({
      default: mod.Analyze,
    })),
  {
    loading: () => (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-zinc-200 border-t-zinc-600" />
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Loading analyzer...
          </p>
        </div>
      </div>
    ),
    ssr: true,
  }
)

export const metadata: Metadata = {
  title: "JSON Formatter & Analyzer",
  description: config.description,
  openGraph: {
    title: "JSON Formatter & Analyzer",
    description: config.description,
    url: `${config.url}/analyze`,
    images: [config.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "JSON Formatter & Analyzer",
    description: config.description,
    images: [config.ogImage],
  },
  alternates: {
    canonical: `${config.url}/analyze`,
  },
}

export default function Page() {
  return <Analyze />
}
