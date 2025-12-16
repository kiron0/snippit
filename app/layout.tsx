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
    authors: [
      {
        name: config.author.name,
        url: config.author.url,
      },
    ],
    creator: config.author.name,
    openGraph: {
      type: "website",
      locale: "en_US",
      url: config.url,
      title: config.name,
      description: config.description,
      siteName: config.name,
      images: [
        {
          url: new URL(config.ogImage, config.url),
          width: 1200,
          height: 630,
          alt: config.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: config.name,
      description: config.description,
      images: [new URL(config.ogImage, config.url)],
      creator: config.author.twitter,
    },
    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon-16x16.png",
      apple: "/apple-touch-icon.png",
    },
    manifest: `${config.url}/site.webmanifest`,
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
