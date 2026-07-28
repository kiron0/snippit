import type { Metadata } from "next"
import { config } from "@/config"

import { SnippetsPage } from "@/components/pages/snippets"

export const metadata: Metadata = {
  title: "Pre-built snippet library",
  description:
    "Customize ready-made snippets for competitive programming, web, app, database, and test development.",
  alternates: {
    canonical: `${config.url}/snippets`,
  },
}

export default function Page() {
  return <SnippetsPage />
}
