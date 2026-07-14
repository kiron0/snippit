"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { config } from "@/config"
import { Code } from "lucide-react"

import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"

export function Header() {
  const [isAtTop, setIsAtTop] = useState(true)

  useEffect(() => {
    const onScroll = () => {
      setIsAtTop(window.scrollY === 0)
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav
      className={cn(
        "top-0 z-50 w-full transition-colors",
        isAtTop
          ? "absolute left-0 bg-transparent"
          : "fixed left-0 border-b bg-background/65 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 transition-opacity hover:opacity-80"
        >
          <div className="bg-primary text-primary-foreground flex size-8 shrink-0 items-center justify-center rounded-lg">
            <Code className="h-4 w-4" />
          </div>
          <span className="truncate text-base font-semibold tracking-tight sm:text-lg">
            {config.name}
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}
