"use client"

import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { motion } from "motion/react"

import { useSmoothScroll } from "@/hooks/use-smooth-scroll"
import { buttonVariants } from "@/components/ui/button"

export function CtaSection() {
  const handleSmoothScroll = useSmoothScroll()

  return (
    <section className="py-16">
      <div className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-linear-to-br from-white to-zinc-50 px-8 py-12 text-zinc-900 shadow-lg ring-1 ring-black/5 transition-all hover:-translate-y-1 hover:shadow-2xl sm:px-12 dark:border-zinc-800 dark:from-zinc-900 dark:to-zinc-950 dark:text-zinc-100 dark:ring-white/5">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-4">
            <div className="bg-muted text-muted-foreground inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-1 text-center text-xs font-semibold tracking-[0.3em] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Built with the features
            </div>
            <div className="space-y-3">
              <h2 className="text-3xl leading-tight font-semibold sm:text-4xl">
                Ship production-ready snippets faster
              </h2>
              <p className="text-lg">
                Generate with live preview, validation, and filename guidance so
                your team never has to guess formats again.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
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
              whileHover={{ y: -2, opacity: 0.95 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSmoothScroll("features")}
              aria-label="View features"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
              })}
            >
              View features
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}
