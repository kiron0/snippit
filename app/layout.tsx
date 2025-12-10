import { config } from "@/config"

import { cn } from "@/lib/utils"

import "@/styles/globals.css"

import type { Metadata } from "next"
import { Fira_Code, Space_Grotesk } from "next/font/google"
import { Providers } from "@/provider"

const spaceGrotesk = Space_Grotesk({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: true,
})

const firaCode = Fira_Code({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fira-code",
})

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(config.url),
    title: {
      template: `%s | ${config.name}`,
      default: `${config.name} - ${config.slogan}`,
    },
    description: config.description,
    keywords: config.keywords,
    authors: [config.author],
    creator: config.author.name,
    publisher: config.author.name,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: config.url,
      siteName: config.name,
      title: `${config.name} - ${config.slogan}`,
      description: config.description,
      images: [
        {
          url: config.ogImage,
          width: 1200,
          height: 630,
          alt: config.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${config.name} - ${config.slogan}`,
      description: config.description,
      images: [config.ogImage],
      creator: config.author.name,
    },
    icons: {
      icon: [
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon.ico", sizes: "any" },
      ],
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    alternates: {
      canonical: config.url,
    },
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    verification: {},
  }
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#18181b" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(spaceGrotesk.className, firaCode.variable, "antialiased")}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
