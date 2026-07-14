"use client"

import Link from "next/link"
import { ArrowRight, Check, Clipboard, Copy, Sparkles } from "lucide-react"
import { motion } from "motion/react"

import { useSmoothScroll } from "@/hooks/use-smooth-scroll"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { ScrollReveal } from "@/components/scroll-reveal"

const HERO_STATS = [
  {
    value: "4",
    label: "Editors Supported",
    icon: Clipboard,
  },
  { value: "Live", label: "Preview & Validation", icon: Check },
  { value: "1-click", label: "Copy Clean Snippets", icon: Copy },
]

export function HeroSection() {
  const handleSmoothScroll = useSmoothScroll()

  return (
    <section className="border-b py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <ScrollReveal y={14}>
            <Badge
              variant="outline"
              className="bg-background text-muted-foreground mb-6 rounded-full px-3 py-1 text-xs font-medium"
            >
              <Sparkles className="mr-2 h-3.5 w-3.5" />
              Built for snippet authors
            </Badge>
          </ScrollReveal>
          <ScrollReveal delay={0.06} y={18}>
            <h1 className="max-w-4xl text-4xl leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-5xl lg:text-6xl">
              Generate editor-perfect snippets
              <span className="text-primary"> without guessing formats</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.12} y={18} className="max-w-2xl">
            <p className="text-muted-foreground mt-6 text-base leading-relaxed sm:text-lg">
              Export schema-accurate snippets for every supported editor, with
              live preview, validation, and filename guidance built in.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.18} y={18} className="w-full sm:w-auto">
            <div className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
              <Link
                href="/generate"
                className={buttonVariants({
                  variant: "default",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                Open generator
                <ArrowRight className="h-4 w-4" />
              </Link>
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSmoothScroll("features")}
                aria-label="Explore features"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                Explore features
              </motion.button>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.24} y={14}>
            <div className="text-muted-foreground mt-6 flex flex-col items-center gap-3 text-sm sm:flex-row">
              <div className="bg-muted flex h-9 items-center rounded-full px-4">
                <div className="mr-2 flex h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                <span className="text-foreground">
                  Live preview + schema validation
                </span>
              </div>
              <span className="text-border hidden sm:inline">•</span>
              <p className="text-muted-foreground text-xs">
                Correct filenames for every editor
              </p>
            </div>
          </ScrollReveal>
          <div className="bg-card mt-14 grid w-full grid-cols-1 overflow-hidden rounded-2xl border sm:grid-cols-3">
            {HERO_STATS.map((stat, index) => {
              const Icon = stat.icon
              return (
                <ScrollReveal
                  key={stat.label}
                  delay={index * 0.07}
                  y={16}
                  className="border-b px-6 py-6 text-center last:border-b-0 sm:border-r sm:border-b-0 sm:last:border-r-0"
                >
                  <div className="text-primary mb-3 flex justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-2xl font-semibold">{stat.value}</p>
                  <p className="text-muted-foreground mt-1 text-xs">
                    {stat.label}
                  </p>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
