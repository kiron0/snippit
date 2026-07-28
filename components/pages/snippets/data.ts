export type IdeGuide = {
  id: string
  name: string
  file: string
  steps: string[]
  note: string
}

export type SnippetCategory =
  | "Competitive Programming"
  | "Frontend"
  | "Backend"
  | "App Development"
  | "Database"
  | "Testing"

export type LibrarySnippet = {
  id: string
  title: string
  description: string
  category: SnippetCategory
  language: string
  scope: string
  trigger: string
  code: string
}

export const IDE_GUIDES: IdeGuide[] = [
  {
    id: "vscode",
    name: "VS Code",
    file: "language.json or *.code-snippets",
    steps: [
      "Open Command Palette and run “Snippets: Configure Snippets”.",
      "Choose a language file, or create a global snippets file.",
      "Generate VS Code output in Snippit, then paste it inside the file’s outer braces.",
      "Save, type your trigger in a matching file, then select the snippet or press Tab.",
    ],
    note: "Enable editor.tabCompletion if you want triggers to expand directly with Tab.",
  },
  {
    id: "sublime",
    name: "Sublime Text",
    file: "name.sublime-snippet",
    steps: [
      "Open Tools → Developer → New Snippet.",
      "Replace the template with Snippit’s generated Sublime Text output.",
      "Save it under Packages/User with the .sublime-snippet extension.",
      "Open a matching file, type the tab trigger, then press Tab.",
    ],
    note: "Add a scope to the XML when you want the snippet limited to one syntax.",
  },
  {
    id: "zed",
    name: "Zed",
    file: "language.json or snippets.json",
    steps: [
      "Open Command Palette and run “snippets: configure snippets”.",
      "Choose a language scope, or use snippets.json for global snippets.",
      "Paste Snippit’s generated Zed object into the JSON file.",
      "Save, type the prefix in an editor, then accept the completion.",
    ],
    note: "Zed stores user snippets in ~/.config/zed/snippets and currently uses JSON.",
  },
  {
    id: "atom",
    name: "Atom",
    file: "snippets.cson",
    steps: [
      "Open Edit → Snippets to open your snippets.cson file.",
      "Add a language scope such as .source.js.",
      "Paste Snippit’s generated Atom entry beneath that scope.",
      "Save, type the prefix in a matching file, then press Tab.",
    ],
    note: "Atom is archived, but existing installations still load user CSON snippets.",
  },
  {
    id: "jupyter",
    name: "Jupyter",
    file: "snippets.json",
    steps: [
      "Generate the Jupyter JSON from Snippit.",
      "Open your snippet extension or JupyterLab snippet manager.",
      "Import or merge the generated snippets array into its JSON file.",
      "Reload Jupyter, then insert the snippet from the snippet command or sidebar.",
    ],
    note: "Jupyter snippet installation depends on the snippet extension you use.",
  },
]

export const SNIPPET_CATEGORIES: Array<"All" | SnippetCategory> = [
  "All",
  "Competitive Programming",
  "Frontend",
  "Backend",
  "App Development",
  "Database",
  "Testing",
]

export const LIBRARY_SNIPPETS: LibrarySnippet[] = [
  {
    id: "cpp-cp-starter",
    title: "C++ contest starter",
    description: "Fast I/O, test cases, and a clean solve function.",
    category: "Competitive Programming",
    language: "C++",
    scope: "cpp",
    trigger: "cp",
    code: `#include <bits/stdc++.h>
using namespace std;

void solve() {
    \${1:// solution}
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int t = 1;
    \${2:cin >> t;}
    while (t--) solve();
    return 0;
}`,
  },
  {
    id: "cpp-binary-search",
    title: "Binary search",
    description: "Reusable lower-bound style binary search template.",
    category: "Competitive Programming",
    language: "C++",
    scope: "cpp",
    trigger: "bsearch",
    code: `int left = \${1:0};
int right = \${2:n - 1};
int answer = \${3:-1};

while (left <= right) {
    int mid = left + (right - left) / 2;
    if (\${4:condition}) {
        answer = mid;
        right = mid - 1;
    } else {
        left = mid + 1;
    }
}
$0`,
  },
  {
    id: "react-component",
    title: "React component",
    description:
      "Typed functional component with props and accessible structure.",
    category: "Frontend",
    language: "TSX",
    scope: "typescriptreact",
    trigger: "rfc",
    code: `type \${1:Component}Props = {
  \${2:title}: string
}

export function \${1:Component}({ \${2:title} }: \${1:Component}Props) {
  return (
    <section aria-labelledby="\${3:section-title}">
      <h2 id="\${3:section-title}">{\${2:title}}</h2>
      $0
    </section>
  )
}`,
  },
  {
    id: "react-fetch-hook",
    title: "Async data hook",
    description: "Small React hook with loading, data, and error states.",
    category: "Frontend",
    language: "TypeScript",
    scope: "typescript,typescriptreact",
    trigger: "usefetch",
    code: `function use\${1:Resource}() {
  const [data, setData] = useState<\${2:Data} | null>(null)
  const [error, setError] = useState<Error | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    fetch("\${3:/api/resource}", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Request failed")
        return response.json()
      })
      .then(setData)
      .catch((error) => {
        if (error.name !== "AbortError") setError(error)
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [])

  return { data, error, loading }
}`,
  },
  {
    id: "express-route",
    title: "Express API route",
    description: "Async route with validation-ready error forwarding.",
    category: "Backend",
    language: "TypeScript",
    scope: "typescript",
    trigger: "route",
    code: `router.\${1|get,post,put,delete|}("\${2:/resource}", async (req, res, next) => {
  try {
    const result = await \${3:service.run(req.body)}
    return res.status(\${4:200}).json({ data: result })
  } catch (error) {
    return next(error)
  }
})`,
  },
  {
    id: "next-route-handler",
    title: "Next.js route handler",
    description: "App Router endpoint with safe error response.",
    category: "Backend",
    language: "TypeScript",
    scope: "typescript",
    trigger: "nroute",
    code: `import { NextResponse } from "next/server"

export async function \${1|GET,POST,PUT,DELETE|}(request: Request) {
  try {
    \${2:const body = await request.json()}
    return NextResponse.json({ data: \${3:body} }, { status: \${4:200} })
  } catch {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    )
  }
}`,
  },
  {
    id: "react-native-screen",
    title: "React Native screen",
    description: "Safe-area screen with typed styles and starter layout.",
    category: "App Development",
    language: "TSX",
    scope: "typescriptreact",
    trigger: "rnscreen",
    code: `import { SafeAreaView, StyleSheet, Text, View } from "react-native"

export function \${1:Home}Screen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.title}>\${2:Home}</Text>
        $0
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flex: 1, padding: 24 },
  title: { fontSize: 28, fontWeight: "700" },
})`,
  },
  {
    id: "flutter-widget",
    title: "Flutter screen",
    description: "Stateless screen scaffold with theme-aware text.",
    category: "App Development",
    language: "Dart",
    scope: "dart",
    trigger: "screen",
    code: `import 'package:flutter/material.dart';

class \${1:Home}Screen extends StatelessWidget {
  const \${1:Home}Screen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('\${2:Home}')),
      body: const SafeArea(
        child: Center(child: \${3:Text('Ready')}),
      ),
    );
  }
}`,
  },
  {
    id: "sql-transaction",
    title: "SQL transaction",
    description: "Safe transaction skeleton with rollback guidance.",
    category: "Database",
    language: "SQL",
    scope: "sql",
    trigger: "tx",
    code: `BEGIN;

\${1:UPDATE table_name
SET column_name = value
WHERE id = 1;}

-- Verify affected rows before committing.
\${2:COMMIT;}
-- ROLLBACK;
`,
  },
  {
    id: "vitest-test",
    title: "Vitest unit test",
    description: "Arrange–act–assert test structure with typed imports.",
    category: "Testing",
    language: "TypeScript",
    scope: "typescript,typescriptreact",
    trigger: "vtest",
    code: `import { describe, expect, it } from "vitest"
import { \${1:subject} } from "\${2:./subject}"

describe("\${1:subject}", () => {
  it("\${3:does the expected thing}", () => {
    // Arrange
    \${4:const input = undefined}

    // Act
    const result = \${1:subject}(input)

    // Assert
    expect(result).toEqual(\${5:expected})
  })
})`,
  },
]
