import { config } from "@/config"
import { Code } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-muted from-background to-background/60 text-muted-foreground border-t bg-linear-to-b py-16 text-sm dark:border-white/5">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 text-center sm:px-6 lg:px-0">
        <div className="bg-primary text-primary-foreground mx-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-bold">
          <Code className="h-5 w-5" />
        </div>
        <p className="dark:text-foreground text-2xl font-semibold text-zinc-900">
          {config.name}
        </p>
        <p className="text-muted-foreground text-sm">{config.description}</p>
        <p className="text-muted-foreground text-xs tracking-[0.2em] uppercase">
          &copy; {new Date().getFullYear()}{" "}
          <span className="text-primary font-bold">{config.name}</span>. All
          rights reserved.
        </p>
      </div>
    </footer>
  )
}
