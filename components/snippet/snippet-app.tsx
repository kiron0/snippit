"use client"

import { useEffect, useMemo, useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Check, Clipboard, RefreshCw } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import parseAtom from "@/lib/parseAtom"
import parseSublimeText from "@/lib/parseSublimeText"
import parseVSCode from "@/lib/parseVSCode"
import parseZed from "@/lib/parseZed"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

import { Footer } from "../pages/home/footer"
import { Header } from "../pages/home/header"

type FormatKey = "vscode" | "sublime" | "atom" | "zed"

type EditorState = {
  description: string
  tabTrigger: string
  snippet: string
  format: FormatKey
}

const DEFAULT_STATE: EditorState = {
  description: "",
  tabTrigger: "",
  snippet: "",
  format: "vscode",
}

const formatDefinitions: Record<
  FormatKey,
  { label: string; extension: string; build: (state: EditorState) => string }
> = {
  vscode: {
    label: "VS Code",
    extension: "code-snippets",
    build: (state) =>
      wrapWithBraces(
        parseVSCode(state.description, state.tabTrigger, state.snippet)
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
      wrapWithBraces(
        parseZed(state.description, state.tabTrigger, state.snippet)
      ),
  },
}

const STORAGE_KEY = "snippet-generator-state"

const formSchema = z.object({
  description: z.string().min(1, { message: "Description is required." }),
  tabTrigger: z.string().min(1, { message: "Tab trigger is required." }),
  snippet: z.string().min(1, { message: "Snippet cannot be empty." }),
  format: z.enum(["vscode", "sublime", "atom", "zed"]),
})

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

export function SnippetApp() {
  const [editorState, setEditorState] = useState<EditorState>(() => {
    if (typeof window === "undefined") return DEFAULT_STATE
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        const parsed: EditorState = JSON.parse(stored)
        return { ...DEFAULT_STATE, ...parsed }
      } catch {
        return DEFAULT_STATE
      }
    }
    return DEFAULT_STATE
  })
  const output = useMemo(
    () => formatDefinitions[editorState.format].build(editorState),
    [editorState]
  )
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(editorState))
  }, [editorState])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {}
  }

  const handleReset = () => {
    setEditorState(DEFAULT_STATE)
  }

  const form = useForm<EditorState>({
    resolver: zodResolver(formSchema),
    defaultValues: editorState,
    values: editorState,
  })

  const updateField = (field: keyof EditorState, value: string) => {
    setEditorState((prev) => ({ ...prev, [field]: value }))
    form.setValue(field, value, { shouldDirty: true, shouldTouch: true })
  }

  const handleSubmit = (data: EditorState) => {
    setEditorState(data)
  }

  return (
    <>
      <Header />
      <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-0">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardContent className="pb-0">
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(handleSubmit)}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              {...field}
                              onChange={(event) => {
                                field.onChange(event)
                                updateField("description", event.target.value)
                              }}
                              placeholder="Description…"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="tabTrigger"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              {...field}
                              onChange={(event) => {
                                field.onChange(event)
                                updateField("tabTrigger", event.target.value)
                              }}
                              placeholder="Tab trigger…"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="snippet"
                    render={({ field }) => (
                      <FormItem className="relative">
                        <FormControl>
                          <Textarea
                            {...field}
                            onChange={(event) => {
                              field.onChange(event)
                              updateField("snippet", event.target.value)
                            }}
                            rows={14}
                            spellCheck={false}
                            className="h-[350px] resize-none font-mono text-sm"
                            placeholder="Your snippet…"
                          />
                        </FormControl>
                        <FormMessage />
                        {editorState.snippet &&
                          editorState.tabTrigger &&
                          editorState.description && (
                            <div className="absolute right-3 bottom-3">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={handleReset}
                                aria-label="Reset to defaults"
                              >
                                <RefreshCw className="h-4 w-4" />
                                Reset
                              </Button>
                            </div>
                          )}
                      </FormItem>
                    )}
                  />
                  <div className="sr-only">
                    <Button type="submit">Save</Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="space-y-4 pb-0">
              <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                {Object.entries(formatDefinitions).map(([key, value]) => {
                  const active = editorState.format === key
                  return (
                    <Button
                      key={key}
                      type="button"
                      variant={active ? "default" : "outline"}
                      size="sm"
                      onClick={() =>
                        setEditorState((prev) => ({
                          ...prev,
                          format: key as FormatKey,
                        }))
                      }
                      aria-pressed={active}
                      className="w-full"
                    >
                      {value.label}
                    </Button>
                  )
                })}
              </div>
              <div className="border-input relative rounded-lg border">
                <pre className="no-scrollbar dark:bg-input/30 h-[350px] overflow-y-auto rounded-md bg-transparent p-3 text-xs leading-relaxed">
                  <code>{output}</code>
                </pre>
                <div className="absolute right-2 bottom-2">
                  <Button
                    variant="outline"
                    onClick={handleCopy}
                    aria-live="polite"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Clipboard className="h-4 w-4" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  )
}
