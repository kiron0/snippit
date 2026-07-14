import { Metadata } from "next"
import { config } from "@/config"

import { Generate } from "@/components/pages/generate"

export const metadata: Metadata = {
  title: "Generate snippets",
  description: "Generate snippets for VS Code, Sublime Text, Atom, and Zed.",
  alternates: {
    canonical: `${config.url}/generate`,
  },
}

export default function Page() {
  return <Generate />
}
