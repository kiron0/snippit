import { Metadata } from "next"
import { config } from "@/config"

import { SnippetApp } from "@/components/snippet/snippet-app"

export const metadata: Metadata = {
  title: `${config.name} - Generate snippets`,
  description: "Generate snippets for VS Code, Sublime Text, Atom, and Zed.",
  alternates: {
    canonical: `${config.url}/generate`,
  },
}

export default function GeneratePage() {
  return <SnippetApp />
}
