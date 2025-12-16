import Link from "next/link"
import { ArrowLeft, Braces, MapPinOff } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"

export function NotFound() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center gap-8 px-4 text-center">
      <div className="flex flex-col items-center gap-4">
        <div className="rounded-full border border-zinc-200 bg-white/80 p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60">
          <MapPinOff className="h-10 w-10 text-zinc-800 dark:text-zinc-100" />
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 px-4 py-1 text-xs font-semibold tracking-[0.3em] text-zinc-600 uppercase dark:border-zinc-800 dark:text-zinc-400">
          Lost signal
        </div>
      </div>
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold text-zinc-900 sm:text-4xl dark:text-zinc-100">
          Page not found
        </h1>
        <p className="text-base text-zinc-600 dark:text-zinc-400">
          The page you are looking for might have been removed, renamed, or
          never existed.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Link
          href="/"
          className={buttonVariants({ variant: "default", size: "lg" })}
        >
          <ArrowLeft className="h-4 w-4" />
          Go home
        </Link>
        <Link
          href="/generate"
          className={buttonVariants({
            variant: "outline",
            size: "lg",
          })}
        >
          <Braces className="h-4 w-4" />
          Open generator
        </Link>
      </div>
    </main>
  )
}
