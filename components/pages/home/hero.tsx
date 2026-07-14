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
    <section className="relative overflow-hidden border-b py-20 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,transparent_68%,color-mix(in_oklab,var(--border)_72%,transparent))]" />
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-[65%] rounded-full bg-[color-mix(in_oklab,var(--primary)_18%,transparent)] blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute top-20 left-1/2 h-64 w-64 -translate-x-[5%] rounded-full bg-[color-mix(in_oklab,var(--accent)_24%,transparent)] blur-3xl sm:h-80 sm:w-80" />
        <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--border)_88%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--border)_88%,transparent)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:linear-gradient(to_bottom,white,rgba(255,255,255,0.2))]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <ScrollReveal y={14}>
            <Badge
              variant="outline"
              className="bg-background text-muted-foreground mb-6 rounded-full px-3 py-1 text-xs font-medium"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Built for snippet authors
            </Badge>
          </ScrollReveal>
          <ScrollReveal delay={0.06} y={18}>
            <h1 className="max-w-4xl text-4xl leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-5xl lg:text-6xl">
              Build clean snippets <br />
              <span className="text-primary"> for every editor</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.12} y={18} className="max-w-2xl">
            <p className="text-muted-foreground mt-6 text-base leading-relaxed sm:text-lg">
              Write once. Preview live. Export right format fast.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.18} y={18} className="w-full sm:w-auto">
            <div className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
              <Link
                href="/generate"
                className={buttonVariants({
                  variant: "default",
                  size: "lg",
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
                <span className="text-foreground">Live preview + validation</span>
              </div>
              <span className="text-border hidden sm:inline">•</span>
              <p className="text-muted-foreground text-xs">
                Right filename, every time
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
