import type { Metadata } from "next"
import { config } from "@/config"

import { GuidesPage } from "@/components/pages/guides"

export const metadata: Metadata = {
  title: "IDE snippet setup guides",
  description:
    "Set up custom snippets in VS Code, Sublime Text, Zed, Atom, and Jupyter.",
  alternates: {
    canonical: `${config.url}/guides`,
  },
}

export default function Page() {
  return <GuidesPage />
}
