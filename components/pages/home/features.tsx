import { ClipboardCheck, Download, FileJson, Zap } from "lucide-react"

const FEATURES = [
  {
    icon: FileJson,
    title: "Matches official formats",
    copy: "Exports the exact snippet structure for VS Code, Sublime Text, Atom, and Zed.",
  },
  {
    icon: Zap,
    title: "Live preview & validation",
    copy: "See the final output as you type with debounced updates and safe defaults.",
  },
  {
    icon: ClipboardCheck,
    title: "One-click copy",
    copy: "Copy clean, ready-to-paste snippets with clear filename guidance.",
  },
  {
    icon: Download,
    title: "Download-ready files",
    copy: "Instantly download with the correct extension so you can drop it into your editor.",
  },
]

export function FeaturesSection() {
  return (
    <div id="features" className="py-12 sm:py-20">
      <div className="mb-12 px-4 text-center sm:mb-16">
        <h2 className="mb-3 text-2xl font-bold text-zinc-900 sm:mb-4 sm:text-3xl md:text-4xl dark:text-zinc-100">
          Built for snippet authors
        </h2>
        <p className="mx-auto max-w-2xl text-base text-zinc-600 sm:text-lg dark:text-zinc-400">
          Everything you need to generate editor-perfect snippets without
          touching docs.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
        {FEATURES.map(({ icon: Icon, title, copy }) => (
          <div
            key={title}
            className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-linear-to-br from-white to-zinc-50 p-6 shadow-lg ring-1 ring-black/5 transition-all hover:-translate-y-1 hover:shadow-2xl sm:p-8 dark:border-zinc-800 dark:from-zinc-900 dark:to-zinc-950 dark:ring-white/5"
          >
            <div className="bg-primary/10 text-primary group-hover:bg-primary/20 group-hover:text-primary mb-6 flex h-12 w-12 items-center justify-center rounded-2xl transition-colors">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="mb-3 text-xl font-semibold text-zinc-900 dark:text-zinc-100">
              {title}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{copy}</p>
            <div className="from-primary/10 pointer-events-none absolute inset-x-10 bottom-0 h-20 translate-y-1/2 rounded-full bg-linear-to-r opacity-0 blur-3xl transition group-hover:opacity-60" />
          </div>
        ))}
      </div>
    </div>
  )
}
