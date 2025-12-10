"use client"

import { Suspense, useEffect, useMemo, useRef, useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { Check, Clipboard, Loader2, RefreshCw } from "lucide-react"
import { useForm, useWatch, type ControllerRenderProps } from "react-hook-form"

import { formSchema } from "@/lib/schema"
import { DEFAULT_STATE, EditorState, FormatKey } from "@/lib/types"
import { formatDefinitions } from "@/lib/utils"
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

import { Footer } from "../home/footer"
import { Header } from "../home/header"

function SnippetAppSuspense() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const stateFromQuery = useMemo<EditorState>(() => {
    const params = searchParams
    if (!params) return DEFAULT_STATE

    const formatParam = params.get("format")
    const descriptionParam = params.get("description")
    const tabTriggerParam = params.get("tabTrigger")
    const snippetParam = params.get("snippet")

    const next: EditorState = { ...DEFAULT_STATE }
    if (
      formatParam === "vscode" ||
      formatParam === "sublime" ||
      formatParam === "atom" ||
      formatParam === "zed"
    ) {
      next.format = formatParam
    }
    if (descriptionParam !== null) next.description = descriptionParam
    if (tabTriggerParam !== null) next.tabTrigger = tabTriggerParam
    if (snippetParam !== null) next.snippet = snippetParam
    return next
  }, [searchParams])

  const form = useForm<EditorState>({
    resolver: zodResolver(formSchema),
    defaultValues: stateFromQuery,
  })

  const description = useWatch({ control: form.control, name: "description" })
  const tabTrigger = useWatch({ control: form.control, name: "tabTrigger" })
  const snippet = useWatch({ control: form.control, name: "snippet" })
  const format = useWatch({ control: form.control, name: "format" })

  const currentState = useMemo<EditorState>(
    () => ({
      description: description ?? "",
      tabTrigger: tabTrigger ?? "",
      snippet: snippet ?? "",
      format: format ?? "vscode",
    }),
    [description, tabTrigger, snippet, format]
  )

  const output = useMemo(
    () => formatDefinitions[currentState.format].build(currentState),
    [currentState]
  )

  const codeRef = useRef<HTMLElement>(null)
  const [outputSelected, setOutputSelected] = useState(false)
  const [copied, setCopied] = useState(false)
  const lastSyncedQuery = useRef<string | null>(null)

  const serializeState = (state: EditorState) => {
    const params = new URLSearchParams()
    if (state.description) params.set("description", state.description)
    if (state.tabTrigger) params.set("tabTrigger", state.tabTrigger)
    if (state.snippet) params.set("snippet", state.snippet)
    params.set("format", state.format)
    return params.toString()
  }

  useEffect(() => {
    const queryString = serializeState(currentState)
    if (lastSyncedQuery.current === queryString) return
    lastSyncedQuery.current = queryString
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    })
  }, [currentState, pathname, router])

  useEffect(() => {
    const queryString = serializeState(stateFromQuery)
    if (lastSyncedQuery.current === queryString) return
    form.reset(stateFromQuery)
    lastSyncedQuery.current = queryString
  }, [stateFromQuery, form])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {}
  }

  const handleToggleSelectOutput = () => {
    if (typeof window === "undefined" || !codeRef.current) return
    const selection = window.getSelection()
    if (!selection) return

    if (outputSelected) {
      selection.removeAllRanges()
      setOutputSelected(false)
      return
    }
    const range = document.createRange()
    range.selectNodeContents(codeRef.current)
    selection.removeAllRanges()
    selection.addRange(range)
    setOutputSelected(true)
  }

  const handleReset = () => {
    form.reset(DEFAULT_STATE)
  }

  const updateField = (field: keyof EditorState, value: string) => {
    form.setValue(field, value, { shouldDirty: true, shouldTouch: true })
  }

  const handleSubmit = (data: EditorState) => {
    form.reset(data)
  }

  return (
    <div className="min-h-screen transition-colors">
      <Header />
      <main className="container mx-auto min-h-screen w-full px-4 py-8 sm:px-6 lg:px-0">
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
                      render={({
                        field,
                      }: {
                        field: ControllerRenderProps<EditorState, "description">
                      }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              {...field}
                              onChange={(event) => {
                                field.onChange(event)
                                updateField("description", event.target.value)
                              }}
                              placeholder="Description…"
                              className="lg:h-12"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="tabTrigger"
                      render={({
                        field,
                      }: {
                        field: ControllerRenderProps<EditorState, "tabTrigger">
                      }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              {...field}
                              onChange={(event) => {
                                field.onChange(event)
                                updateField("tabTrigger", event.target.value)
                              }}
                              placeholder="Tab trigger…"
                              className="lg:h-12"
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
                    render={({
                      field,
                    }: {
                      field: ControllerRenderProps<EditorState, "snippet">
                    }) => (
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
                            className="h-[calc(100vh-230px)] resize-none"
                            placeholder="Your snippet…"
                          />
                        </FormControl>
                        <FormMessage />
                        {currentState.snippet &&
                          currentState.tabTrigger &&
                          currentState.description && (
                            <div className="absolute right-3 bottom-3">
                              <Button
                                variant="destructive"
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
                </form>
              </Form>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="space-y-4 pb-0">
              <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                {Object.entries(formatDefinitions).map(([key, value]) => {
                  const active = currentState.format === key
                  return (
                    <Button
                      key={key}
                      type="button"
                      variant={active ? "default" : "outline"}
                      onClick={() => updateField("format", key as FormatKey)}
                      aria-pressed={active}
                      className="w-full lg:h-12"
                    >
                      {value.label}
                    </Button>
                  )
                })}
              </div>
              <div className="border-input relative rounded-lg border">
                <pre
                  className="dark:bg-input/30 h-[calc(100vh-230px)] overflow-y-auto rounded-md bg-transparent p-3"
                  onClick={handleToggleSelectOutput}
                  onMouseDown={(event) => {
                    event.preventDefault()
                  }}
                  role="button"
                  tabIndex={0}
                  onContextMenu={(e) => e.preventDefault()}
                >
                  <code ref={codeRef}>{output}</code>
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
    </div>
  )
}

export function SnippetApp() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center gap-2 text-sm">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading…
        </div>
      }
    >
      <SnippetAppSuspense />
    </Suspense>
  )
}
