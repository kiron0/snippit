"use client"

import { useCallback, useState } from "react"
import { Upload } from "lucide-react"

import { parseExistingSnippet } from "@/lib/parse-existing-snippet"
import { FormValues } from "@/lib/schema"
import { formatDefinitions } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { DialogHelper } from "@/components/dialog-helper"

interface PasteSnippetDialogProps {
  onParse: (data: FormValues) => void
}

export function PasteSnippetDialog({ onParse }: PasteSnippetDialogProps) {
  const [open, setOpen] = useState(false)
  const [pasteInput, setPasteInput] = useState("")

  const handlePasteSnippet = useCallback(() => {
    const parsed = parseExistingSnippet(pasteInput)
    if (parsed) {
      onParse({
        description: parsed.description,
        tabTrigger: parsed.tabTrigger,
        snippet: parsed.snippet,
        format: parsed.format,
      })
      setOpen(false)
      setPasteInput("")
    }
  }, [pasteInput, onParse])

  const handleOpenChange = useCallback((value: boolean) => {
    setOpen(value)
    if (!value) {
      setPasteInput("")
    }
  }, [])

  return (
    <DialogHelper
      trigger={
        <Button variant="outline" size="icon-sm">
          <Upload className="h-4 w-4" />
          <span className="sr-only">Paste snippet</span>
        </Button>
      }
      title="Paste Existing Snippet"
      description={`Paste your existing snippet code here to edit it. Supports ${Object.values(
        formatDefinitions
      )
        .map((format) => format.label)
        .join(", ")} formats.`}
      open={open}
      setOpen={handleOpenChange}
      className="max-w-3xl"
    >
      <div className="space-y-4">
        <Textarea
          value={pasteInput}
          onChange={(e) => setPasteInput(e.target.value)}
          placeholder="Paste your snippet here..."
          className="h-[300px] resize-none font-mono text-sm"
        />
        <div className="flex items-center justify-end gap-2">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handlePasteSnippet} disabled={!pasteInput.trim()}>
            Parse & Load
          </Button>
        </div>
      </div>
    </DialogHelper>
  )
}
