import { Metadata } from "next"
import { config } from "@/config"

import { Home } from "@/components/pages/home"

export const metadata: Metadata = {
  title: `${config.name} - Snippet Generator`,
  description: "Landing page for the Snippet Generator.",
  alternates: {
    canonical: config.url,
  },
}

export default function Page() {
  return (
    <>
      <Home />
    </>
  )
}
