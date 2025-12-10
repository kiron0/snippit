# Project brief (one-liner)

Rebuild the *Snippet Generator* - https://github.com/pawelgrzybek/snippet-generator - single-page app (original: tiny React + Vite app) using **Next.js (App Router)** + **shadcn UI** components + **Tailwind v4**, matching the original look, structure, behavior and UX exactly while improving code structure, accessibility, and deployability.

---

# Project goals (explicit)

* **Feature parity** with the original snippet-generator UI and functionality.
* **Pixel-accurate** layout, responsive behavior and interactive controls.
* Use **Next.js App Router**, server components where appropriate, and client components for interactive parts.
* Use **shadcn** for UI primitives and patterns; use Tailwind v4 for utility classes and design tokens.
* Deliver a maintainable codebase with tests, CI, linting, and a Vercel-ready deployment.

---

# Key pages & routes

(Implement as Next.js routes under `/app` using the App Router.)

1. **Home / Main app route (`/`)**

   * Full app UI: header, main content area with snippet editor, controls, output area, and footer.
2. **About / Docs (optional)**

   * Static page for attribution and short docs (from original README).
3. **(Optional) /examples or /presets**

   * If original has saved presets or examples, create route for browsing them.

---

# Top-level layout & components

Produce a modular component tree. Each line is a required component or slot with responsibilities:

* **AppLayout**

  * Header (logo + site title link + primary actions)
  * Main content slot
  * Footer (attribution, links)

* **Header**

  * Small logo / image (use `snippet-generator.webp` asset from repo)
  * Navigation (if any): link to site, GitHub, "Buy me a coffee", etc.

* **SnippetEditor**

  * Code-like input area (multiline text area) for snippet content.
  * Title input (single line) if original supports snippet title.
  * Control toolbar with: language / editor target selector (VSCode / Sublime / Atom / Zed), options toggles, and action buttons.

* **FormatControls**

  * Dropdown/select to choose output format (VSCode, Sublime, Atom, Zed).
  * Buttons: Generate / Copy to clipboard / Download (filename suggestion) / Reset.

* **OutputPreview**

  * Rendered JSON / snippet content in a read-only code view.
  * Copy button with success feedback (toast)
  * Download link (download snippet file)
  * Small help text explaining where to paste the snippet.

* **PresetsPanel** (if original has sample snippets)

  * Quickly load example snippets into the editor.

* **Footer**

  * Attribution text, link to original repo, license, and a small image/thumbnail.

---

# UX & Interaction details (must match original)

* **Single-page flow**: editor and preview are side-by-side on wide screens and stacked on small screens.
* **Real-time generation**: as user types or changes options, the output preview updates instantly (debounce ~150–250ms).
* **Clipboard & download**: Copy action shows ephemeral confirmation (toast) and Download triggers a file with appropriate filename and extension for chosen editor.
* **Format rules**: Output must follow the same JSON / snippet format the original produced for each selected target (VSCode, Sublime, Atom, Zed). (Replicate logic/structure visually — you’ll inspect the original code to match exact output.)
* **Keyboard accessibility**: all controls reachable by Tab, Enter triggers Generate or Copy where appropriate, Esc closes any popovers.
* **Mobile layout**: stack editor then preview; toolbar becomes sticky or collapsible.

---

# Visual / styling guidelines

* Use **Tailwind v4** design tokens for spacing, typography, and breakpoints.
* Use **shadcn** components for buttons, dropdowns, dialog/toast, and inputs; customize colors and tokens to visually match original.
* Implement light/dark theme toggle; default to original app’s default theme (match colors/palette).
* Recreate small visuals (logo/thumbnail) using assets from original repo (e.g., `snippet-generator.webp`) and keep alt text for accessibility. ([GitHub][2])

---

# Accessibility (A11y)

* All interactive controls must have accessible labels, ARIA roles where needed (dropdowns, code block copy).
* Color contrast must meet WCAG AA for text and controls.
* Provide `aria-live` region for toast/clipboard success messages.
* Code blocks should be navigable, selectable, and readable by screen readers (provide hidden summary text describing content).

---

# State management & data flow

* Keep local state inside client components (React `useState` or a lightweight store such as Zustand).
* Keep the generation logic deterministic and pure: inputs -> generator function -> output string.
* Persist user preferences (last chosen format, theme) to `localStorage` so they persist between sessions.
* No backend required — implement as an entirely client-side/SSG app unless you choose to add server-side analytics or persistence.

---

# shadcn integration notes

* Use shadcn UI for: Buttons, Input fields, Select / Dropdown, Toast, Dialog and Card components.
* Build a small style wrapper so all shadcn components use your Tailwind v4 theme tokens (colors, radii, elevation).
* Use shadcn variants for primary/secondary buttons and for small toolbar controls.

---

# Tailwind v4 setup

* Configure Tailwind v4 with a theme file for tokens (colors, spacing, fonts).
* Add utilities for code block styling (monospace font stack, pre/code padding, wrap behavior).
* Ensure `prose` styling for any long-form text elements.

---

# Performance & SEO

* Use Next.js image optimization for any images (logo thumbnail).
* Use static rendering (SSG) for any non-interactive page (README/about).
* Keep JS bundle size small: code-split the code editor or heavy libs; lazy-load non-critical components (toasts, analytics).
* Add meta tags and Open Graph tags for social sharing.

---

# Tests & quality

* Unit tests for snippet generation logic (test each target format outputs exact expected string).
* Integration/E2E tests for main flows: input -> generate -> copy -> download (use Playwright or Cypress).
* Linting with ESLint + TypeScript rules and Prettier formatting.
* Add commit hooks (husky) for lint-staged to run format/lint on commit.

---

# Acceptance criteria (deliverables)

1. **Visual parity**: Home page visually matches original in layout, spacing, colors and component placement on desktop and mobile.
2. **Functional parity**: For every feature of the original (format selection, live preview, copy/download, presets), behavior is identical.
3. **A11y**: Pass basic axe-core checks and keyboard usage flows.
4. **Tests**: Unit tests covering generation logic and at least 2 E2E tests covering core user flows.
5. **Docs**: README explaining local dev setup, scripts, and deployment steps.
6. **CI**: GitHub Action that runs tests and lints on PRs.

---

# Implementation notes for the dev (non-code but specific)

* Use **Next.js App Router** with the main interactive UI as client components. Keep server components for static content (about page, SEO tags).
* Recreate the original generation logic exactly; inspect the original repo’s generator module to match output format string templates (this is the authoritative source).
* Use a lightweight code viewer (read-only `pre > code`) styled with Tailwind; do not add heavy third-party editors unless needed.
* Add small analytics instrumentation (privacy-friendly) as an opt-in switch.
* Expose `Download` file name pattern matching original app (e.g., `snippets.code-snippets` or `.sublime-snippet` depending on target).
* Provide a clear `CONTRIBUTING.md` and license info.

---

# Notes & references

* The original repository is a compact React app (Vite) used to create snippets for VSCode, Sublime, Atom and Zed; use it as a behavioral reference for output format and sample assets. ([GitHub][1])
* There’s a thumbnail/image asset named `snippet-generator.webp` in the original repo — use that to match branding. ([GitHub][2])
