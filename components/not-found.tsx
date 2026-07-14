import Link from "next/link"
import { ArrowLeft, Braces, MapPinOff } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"

export function NotFound() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center gap-8 px-4 text-center">
      <div className="flex flex-col items-center gap-4">
        <div className="bg-muted rounded-full border p-4">
          <MapPinOff className="text-foreground h-10 w-10" />
        </div>
        <div className="text-muted-foreground inline-flex items-center gap-2 rounded-full border px-4 py-1 text-xs font-medium">
          Lost signal
        </div>
      </div>
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold sm:text-4xl">Page not found</h1>
        <p className="text-muted-foreground text-base">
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
