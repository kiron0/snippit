import { ClipboardCheck, FileJson, FileText, Zap } from "lucide-react"

import { ScrollReveal } from "@/components/scroll-reveal"

const FEATURES = [
  {
    icon: FileJson,
    title: "Format-Perfect Exports",
    copy: "Outputs schema-accurate snippets for VS Code, Sublime Text, Atom, and Zed.",
  },
  {
    icon: Zap,
    title: "Live Preview & Validation",
    copy: "See the final snippet as you type with sane defaults and guardrails.",
  },
  {
    icon: ClipboardCheck,
    title: "Copy Clean Snippets",
    copy: "One click to copy a clean snippet or hand it off without extra editing.",
  },
  {
    icon: FileText,
    title: "Editor-Correct Filenames",
    copy: "Get the exact filename and extension guidance for each supported editor.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="mb-12 sm:mb-16">
        <ScrollReveal y={12}>
          <p className="text-primary mb-3 text-sm font-medium">
            Everything you need
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.06} y={16}>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Built for snippet authors
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.12} y={16}>
          <p className="text-muted-foreground mt-4 max-w-2xl text-base sm:text-lg">
            Everything you need to generate editor-perfect snippets without
            touching docs.
          </p>
        </ScrollReveal>
      </div>

      <div className="bg-border grid grid-cols-1 gap-px overflow-hidden rounded-2xl border sm:grid-cols-2">
        {FEATURES.map(({ icon: Icon, title, copy }, index) => (
          <ScrollReveal
            key={title}
            delay={index * 0.07}
            y={18}
            className="bg-card"
          >
            <div className="p-6 sm:p-8">
              <div className="bg-primary/10 text-primary mb-6 flex size-10 items-center justify-center rounded-lg">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {copy}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
