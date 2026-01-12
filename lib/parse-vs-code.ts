import { html } from "common-tags"

export function parseVSCode(
  description: string,
  tabTrigger: string,
  snippet: string
) {
  const separatedSnippet = snippet
    .replace(/\\(?![btnr])/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/\$/g, "\\\\$")
    .split("\n")
  const separatedSnippetLength = separatedSnippet.length

  const newSnippet = separatedSnippet.map((line, index) => {
    return index === separatedSnippetLength - 1 ? `"${line}"` : `"${line}",`
  })

  return html`
    "${description}": { "prefix": "${tabTrigger}", "body": [
    ${newSnippet.join("\n")} ], "description": "${description}" }
  `
}
