export type FormatKey = "vscode" | "sublime" | "atom" | "zed"

export type EditorState = {
  description: string
  tabTrigger: string
  snippet: string
  format: FormatKey
}

export const DEFAULT_STATE: EditorState = {
  description: "",
  tabTrigger: "",
  snippet: "",
  format: "vscode",
}
