"use client"

import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { Check, Clipboard, Loader2, RefreshCw } from "lucide-react"
import { useForm, useWatch } from "react-hook-form"

import {
  formSchema,
  FormValues,
  MAX_DESCRIPTION_LENGTH,
  MAX_SCOPE_LENGTH,
  MAX_SNIPPET_LENGTH,
  MAX_TAB_TRIGGER_LENGTH,
} from "@/lib/schema"
import { DEFAULT_STATE, FormatKey } from "@/lib/types"
import { formatDefinitions } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

import { Footer } from "../home/footer"
import { Header } from "../home/header"
import { PasteSnippetDialog } from "./paste-snippet-dialog"

function SnippetAppSuspense() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const stateFromQuery = useMemo<FormValues>(() => {
    const params = searchParams
    if (!params) return DEFAULT_STATE

    const formatParam = params.get("format")
    const descriptionParam = params.get("description")
    const tabTriggerParam = params.get("tabTrigger")
    const snippetParam = params.get("snippet")
    const scopeParam = params.get("scope")
    const isFileTemplateParam = params.get("isFileTemplate")

    const next: FormValues = { ...DEFAULT_STATE }
    if (
      formatParam === FormatKey.VSCODE ||
      formatParam === FormatKey.SUBLIME ||
      formatParam === FormatKey.ATOM ||
      formatParam === FormatKey.ZED ||
      formatParam === FormatKey.JUPYTER
    ) {
      next.format = formatParam
    }
    if (descriptionParam !== null)
      next.description = descriptionParam.slice(0, MAX_DESCRIPTION_LENGTH)
    if (tabTriggerParam !== null)
      next.tabTrigger = tabTriggerParam.slice(0, MAX_TAB_TRIGGER_LENGTH)
    if (snippetParam !== null)
      next.snippet = snippetParam.slice(0, MAX_SNIPPET_LENGTH)
    if (scopeParam !== null) next.scope = scopeParam.slice(0, MAX_SCOPE_LENGTH)
    if (isFileTemplateParam !== null)
      next.isFileTemplate = isFileTemplateParam === "true"
    return next
  }, [searchParams])

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: stateFromQuery,
  })

  const description = useWatch({ control: form.control, name: "description" })
  const tabTrigger = useWatch({ control: form.control, name: "tabTrigger" })
  const snippet = useWatch({ control: form.control, name: "snippet" })
  const format = useWatch({ control: form.control, name: "format" })
  const scope = useWatch({ control: form.control, name: "scope" })
  const isFileTemplate = useWatch({
    control: form.control,
    name: "isFileTemplate",
  })

  const currentState = useMemo<FormValues>(
    () => ({
      description: description || "",
      tabTrigger: tabTrigger || "",
      snippet: snippet || "",
      format: format || FormatKey.VSCODE,
      scope: scope,
      isFileTemplate: isFileTemplate,
    }),
    [description, tabTrigger, snippet, format, scope, isFileTemplate]
  )

  const output = useMemo(
    () => formatDefinitions[currentState.format].build(currentState),
    [currentState]
  )

  const codeRef = useRef<HTMLElement | null>(null)
  const snippetTextareaRef = useRef<HTMLTextAreaElement | null>(null)
  const [outputSelected, setOutputSelected] = useState(false)
  const [copied, setCopied] = useState(false)
  const lastSyncedQuery = useRef<string | null>(null)
  const copyTimeoutRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        clearTimeout(copyTimeoutRef.current)
      }
    }
  }, [])

  const serializeState = useCallback((state: FormValues) => {
    const params = new URLSearchParams()
    if (state.description)
      params.set(
        "description",
        state.description.slice(0, MAX_DESCRIPTION_LENGTH)
      )
    if (state.tabTrigger)
      params.set(
        "tabTrigger",
        state.tabTrigger.slice(0, MAX_TAB_TRIGGER_LENGTH)
      )
    if (state.snippet)
      params.set("snippet", state.snippet.slice(0, MAX_SNIPPET_LENGTH))
    params.set("format", state.format)
    if (state.scope) params.set("scope", state.scope.slice(0, MAX_SCOPE_LENGTH))
    if (state.isFileTemplate !== undefined)
      params.set("isFileTemplate", String(state.isFileTemplate))
    return params.toString()
  }, [])

  useEffect(() => {
    const queryString = serializeState(currentState)
    if (lastSyncedQuery.current === queryString) return
    lastSyncedQuery.current = queryString
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    })
  }, [currentState, pathname, router, serializeState])

  useEffect(() => {
    const queryString = serializeState(stateFromQuery)
    if (lastSyncedQuery.current === queryString) return
    form.reset(stateFromQuery)
    lastSyncedQuery.current = queryString
  }, [stateFromQuery, form, serializeState])

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(output)
      setCopied(true)
      if (copyTimeoutRef.current !== null) {
        clearTimeout(copyTimeoutRef.current)
      }
      copyTimeoutRef.current = window.setTimeout(() => {
        setCopied(false)
        copyTimeoutRef.current = null
      }, 1600)
    } catch {
      try {
        const ta = document.createElement("textarea")
        ta.value = output
        document.body.appendChild(ta)
        ta.select()
        document.execCommand("copy")
        document.body.removeChild(ta)
        setCopied(true)
        if (copyTimeoutRef.current !== null) {
          clearTimeout(copyTimeoutRef.current)
        }
        copyTimeoutRef.current = window.setTimeout(() => {
          setCopied(false)
          copyTimeoutRef.current = null
        }, 1600)
      } catch {}
    }
  }, [output])

  const handleToggleSelectOutput = useCallback(() => {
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
  }, [outputSelected])

  useEffect(() => {
    const onSelectionChange = () => {
      const sel = window.getSelection()
      if (!sel || sel.rangeCount === 0) {
        setOutputSelected(false)
        return
      }
      if (!codeRef.current) {
        setOutputSelected(false)
        return
      }
      const range = sel.getRangeAt(0)
      if (range.intersectsNode && range.intersectsNode(codeRef.current)) {
        setOutputSelected(true)
      } else {
        setOutputSelected(false)
      }
    }
    document.addEventListener("selectionchange", onSelectionChange)
    return () =>
      document.removeEventListener("selectionchange", onSelectionChange)
  }, [])

  const handleReset = useCallback(() => {
    form.reset(DEFAULT_STATE)
  }, [form])

  const updateField = useCallback(
    (field: keyof FormValues, value: string) => {
      form.setValue(field, value, { shouldDirty: true, shouldTouch: true })
    },
    [form]
  )

  const handleSubmit = useCallback(
    (data: FormValues) => {
      form.reset(data)
    },
    [form]
  )

  const handlePasteSnippet = useCallback(
    (data: FormValues) => {
      form.reset(data)
    },
    [form]
  )

  const getNextPlaceholderNumber = useCallback((text: string): number => {
    const placeholderRegex = /\$\{(\d+)(?::[^}]*)?\}/g
    const matches = Array.from(text.matchAll(placeholderRegex))
    const usedNumbers = new Set(matches.map((match) => parseInt(match[1], 10)))
    let nextNumber = 1
    while (usedNumbers.has(nextNumber)) {
      nextNumber++
    }
    return nextNumber
  }, [])

  const handleInsertPlaceholder = useCallback(
    (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
      const textarea = event.currentTarget
      const start = textarea.selectionStart
      const end = textarea.selectionEnd
      const selectedText = textarea.value.substring(start, end)
      const currentValue = textarea.value

      const placeholderNumber = getNextPlaceholderNumber(currentValue)

      const defaultValue = selectedText.trim() || "example"
      const placeholder = `\${${placeholderNumber}:${defaultValue}}`

      const newValue =
        currentValue.substring(0, start) +
        placeholder +
        currentValue.substring(end)

      form.setValue("snippet", newValue, {
        shouldDirty: true,
        shouldTouch: true,
      })

      setTimeout(() => {
        if (snippetTextareaRef.current) {
          const newCursorPos = start + placeholder.length
          snippetTextareaRef.current.setSelectionRange(
            newCursorPos,
            newCursorPos
          )
          snippetTextareaRef.current.focus()
        }
      }, 0)
    },
    [form, getNextPlaceholderNumber]
  )

  const handleSnippetKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "i") {
        event.preventDefault()
        handleInsertPlaceholder(event)
      }
    },
    [handleInsertPlaceholder]
  )

  return (
    <div className="min-h-screen transition-colors">
      <Header />
      <main className="from-background via-primary/5 to-background relative min-h-screen w-full overflow-hidden border-b border-white/10 bg-linear-to-b py-6 sm:py-8 dark:border-white/5">
        <div className="absolute inset-0">
          <div className="bg-grid-white/10 dark:bg-grid-white/[0.06] absolute inset-0 bg-size-[20px_20px]" />
          <div className="from-background via-primary/10 pointer-events-none absolute right-0 bottom-0 left-0 h-48 bg-linear-to-t to-transparent" />
        </div>
        <div className="relative container mx-auto w-full px-4 sm:px-6 lg:px-0">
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
                                  const value = event.target.value.slice(
                                    0,
                                    MAX_DESCRIPTION_LENGTH
                                  )
                                  field.onChange(value)
                                }}
                                maxLength={MAX_DESCRIPTION_LENGTH}
                                placeholder="Description…"
                                className="lg:h-12"
                              />
                            </FormControl>
                            <FormMessage />
                            <div className="text-muted-foreground text-right text-xs">
                              {field.value?.length ?? 0}/
                              {MAX_DESCRIPTION_LENGTH}
                            </div>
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
                                  const value = event.target.value.slice(
                                    0,
                                    MAX_TAB_TRIGGER_LENGTH
                                  )
                                  field.onChange(value)
                                }}
                                maxLength={MAX_TAB_TRIGGER_LENGTH}
                                placeholder="Tab trigger…"
                                className="lg:h-12"
                              />
                            </FormControl>
                            <FormMessage />
                            <div className="text-muted-foreground text-right text-xs">
                              {field.value?.length ?? 0}/
                              {MAX_TAB_TRIGGER_LENGTH}
                            </div>
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="scope"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                {...field}
                                value={field.value ?? ""}
                                onChange={(event) => {
                                  const value = event.target.value.slice(
                                    0,
                                    MAX_SCOPE_LENGTH
                                  )
                                  field.onChange(value)
                                }}
                                onBlur={(event) => {
                                  const value = event.target.value.trim()
                                  if (value === "") {
                                    field.onChange(undefined)
                                  } else if (value !== field.value) {
                                    field.onChange(value)
                                  }
                                }}
                                maxLength={MAX_SCOPE_LENGTH}
                                placeholder="Scope (e.g., javascript, typescript)…"
                                className="lg:h-12"
                              />
                            </FormControl>
                            <FormMessage />
                            <div className="text-muted-foreground text-right text-xs">
                              {field.value?.length ?? 0}/{MAX_SCOPE_LENGTH}
                            </div>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="isFileTemplate"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-y-0 space-x-3 rounded-md border p-4">
                            <FormControl>
                              <Checkbox
                                checked={field.value ?? false}
                                onCheckedChange={(checked) =>
                                  field.onChange(
                                    checked === true ? true : undefined
                                  )
                                }
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel className="cursor-pointer">
                                File Template
                              </FormLabel>
                              <p className="text-muted-foreground text-xs">
                                Create a new file instead of inserting code
                              </p>
                            </div>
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
                              ref={(e) => {
                                field.ref(e)
                                snippetTextareaRef.current = e
                              }}
                              onChange={(event) => {
                                const value = event.target.value.slice(
                                  0,
                                  MAX_SNIPPET_LENGTH
                                )
                                field.onChange(value)
                              }}
                              onKeyDown={handleSnippetKeyDown}
                              maxLength={MAX_SNIPPET_LENGTH}
                              rows={14}
                              spellCheck={false}
                              className="h-[calc(100vh-340px)] resize-none"
                              placeholder="Your snippet…"
                            />
                          </FormControl>
                          <FormMessage />
                          <div className="absolute right-3 bottom-3 flex flex-col items-center gap-2">
                            <div className="text-muted-foreground text-xs">
                              {field.value?.length ?? 0}/{MAX_SNIPPET_LENGTH}
                            </div>
                            {currentState.snippet &&
                              currentState.tabTrigger &&
                              currentState.description && (
                                <Button
                                  type="button"
                                  variant="destructive"
                                  size="sm"
                                  onClick={handleReset}
                                  aria-label="Reset to defaults"
                                >
                                  <RefreshCw className="h-4 w-4" />
                                  Reset
                                </Button>
                              )}
                          </div>
                        </FormItem>
                      )}
                    />
                  </form>
                </Form>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="space-y-4 pb-0">
                <div className="grid grid-cols-2 gap-2 md:grid-cols-4 lg:grid-cols-5">
                  {Object.entries(formatDefinitions).map(([key, value]) => {
                    const active = currentState.format === key
                    return (
                      <Button
                        key={key}
                        type="button"
                        variant={active ? "default" : "outline"}
                        onClick={() => updateField("format", key)}
                        aria-pressed={active}
                        className="w-full lg:h-12"
                      >
                        {value.label}
                      </Button>
                    )
                  })}
                </div>

                <div className="border-input relative rounded-lg border">
                  <div className="absolute top-2 right-2 z-10">
                    <PasteSnippetDialog onParse={handlePasteSnippet} />
                  </div>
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
                      size="sm"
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
