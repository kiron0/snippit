import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

import { parseAtom } from "@/lib/parse-atom"
import { parseJupyter } from "@/lib/parse-jupyter"
import { parseSublimeText } from "@/lib/parse-sublime-text"
import { parseVSCode } from "@/lib/parse-vs-code"
import { parseZed } from "@/lib/parse-zed"

import { EditorState, FormatKey } from "./types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

function wrapWithBraces(content: string) {
  const trimmed = content.trim()
  return `{\n${trimmed}\n}`
}

function wrapWithScope(content: string) {
  const scoped = content
    .trim()
    .split("\n")
    .map((line) => `  ${line}`)
    .join("\n")
  return `.source.js:\n${scoped}\n`
}

function formatJsonString(content: string) {
  try {
    const parsed = JSON.parse(content)
    return JSON.stringify(parsed, null, 2)
  } catch {
    return content
  }
}

export const formatDefinitions: Record<
  FormatKey,
  { label: string; extension: string; build: (state: EditorState) => string }
> = {
  vscode: {
    label: "VS Code",
    extension: "code-snippets",
    build: (state) =>
      formatJsonString(
        wrapWithBraces(
          parseVSCode(state.description, state.tabTrigger, state.snippet)
        )
      ),
  },
  sublime: {
    label: "Sublime Text",
    extension: "sublime-snippet",
    build: (state) =>
      parseSublimeText(state.description, state.tabTrigger, state.snippet),
  },
  atom: {
    label: "Atom",
    extension: "cson",
    build: (state) =>
      wrapWithScope(
        parseAtom(state.description, state.tabTrigger, state.snippet)
      ),
  },
  zed: {
    label: "Zed",
    extension: "json",
    build: (state) =>
      formatJsonString(
        wrapWithBraces(
          parseZed(state.description, state.tabTrigger, state.snippet)
        )
      ),
  },
  jupyter: {
    label: "Jupyter",
    extension: "json",
    build: (state) =>
      parseJupyter(state.description, state.tabTrigger, state.snippet),
  },
}
