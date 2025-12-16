import { config } from "@/config"

interface StructuredDataProps {
  type?: "WebSite" | "WebApplication"
  pageUrl?: string
  pageTitle?: string
  pageDescription?: string
}

export function StructuredData({
  type = "WebSite",
  pageUrl,
  pageTitle,
  pageDescription,
}: StructuredDataProps) {
  const baseStructuredData = {
    "@context": "https://schema.org",
    "@type": type,
    name: config.name,
    description: config.description,
    url: config.url,
    author: {
      "@type": "Person",
      name: config.author.name,
      email: config.author.email,
      url: config.author.url,
    },
    publisher: {
      "@type": "Organization",
      name: config.name,
      url: config.url,
    },
  }

  if (type === "WebApplication") {
    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            ...baseStructuredData,
            "@type": "WebApplication",
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Web",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "JSON to YAML conversion",
              "JSON to TOML conversion",
              "JSON to CSV conversion",
              "JSON to Toon conversion",
              "GPT-4 token counting",
              "Real-time token visualization",
              "Format comparison",
            ],
            ...(pageUrl && { url: pageUrl }),
            ...(pageTitle && { name: pageTitle }),
            ...(pageDescription && { description: pageDescription }),
          }),
        }}
      />
    )
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          ...baseStructuredData,
          potentialAction: {
            "@type": "SearchAction",
            target: {
              "@type": "EntryPoint",
              urlTemplate: `${config.url}/generate?q={search_term_string}`,
            },
            "query-input": "required name=search_term_string",
          },
        }),
      }}
    />
  )
}
