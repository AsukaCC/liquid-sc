import {
  Component,
  useEffect,
  useState,
  type ComponentType,
  type ErrorInfo,
  type ReactNode,
} from "react"

import { useLocale } from "@/docs/locale.tsx"
import { packageName, toPackageImports } from "@/docs/parse.ts"
import { cn } from "cn"

const exampleLoaders = import.meta.glob("./examples/*.tsx") as Record<
  string,
  () => Promise<{ default: ComponentType }>
>
const exampleSources = import.meta.glob("./examples/*.tsx", {
  query: "?raw",
  import: "default",
}) as Record<string, () => Promise<string>>
const skippedSources = import.meta.glob("./skipped/*.txt", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>
const componentSources = import.meta.glob("../components/ui/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>

type BoundaryProps = { children: ReactNode; fallback: ReactNode }
type BoundaryState = { error: Error | null }

class ExampleBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): BoundaryState {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack)
  }

  render() {
    if (this.state.error) return this.props.fallback
    return this.props.children
  }
}

export function ComponentPreview({
  name,
  direction,
  hideCode = false,
  align,
  caption,
}: {
  name: string
  direction?: string
  hideCode?: boolean
  align?: string
  caption?: string
}) {
  const exampleKey = `./examples/${name}.tsx`
  const [Example, setExample] = useState<ComponentType | null>(null)
  const [missing, setMissing] = useState(() => !exampleLoaders[exampleKey])
  const [source, setSource] = useState(
    () => skippedSources[`./skipped/${name}.txt`] ?? ""
  )
  const [tab, setTab] = useState<"preview" | "code">("preview")
  const { t } = useLocale()

  useEffect(() => {
    let cancelled = false
    const loadExample = exampleLoaders[exampleKey]
    const loadSource = exampleSources[exampleKey]
    if (!loadExample) return

    loadExample()
      .then((mod) => {
        if (!cancelled) setExample(() => mod.default)
      })
      .catch(() => {
        if (!cancelled) setMissing(true)
      })

    loadSource?.().then((code) => {
      if (!cancelled) {
        setSource(toPackageImports(code.replace(/^"use client"\n+/, "")))
      }
    })

    return () => {
      cancelled = true
    }
  }, [exampleKey])

  return (
    <div className="overflow-hidden rounded-xl border bg-background">
      {tab === "preview" ? (
        <div
          dir={direction}
          className={cn(
            "flex min-h-48 p-8",
            align === "start"
              ? "h-auto items-start justify-start"
              : "items-center justify-center"
          )}
        >
          {missing ? (
            <p className="max-w-md text-center text-sm text-muted-foreground">
              {t(
                "This example uses extra packages that are not part of the local component library. Open the code tab to read the upstream source."
              )}
            </p>
          ) : Example ? (
            <ExampleBoundary
              key={name}
              fallback={
                <p className="max-w-md text-center text-sm text-muted-foreground">
                  {t("This example could not be rendered.")}
                </p>
              }
            >
              <Example />
            </ExampleBoundary>
          ) : (
            <p className="text-sm text-muted-foreground">
              {t("Loading preview…")}
            </p>
          )}
        </div>
      ) : (
        <CodeBlock code={source} />
      )}
      {caption ? (
        <p className="border-t px-4 py-3 text-sm text-muted-foreground">
          {caption}
        </p>
      ) : null}
      {hideCode ? null : (
        <div className="flex gap-2 border-t px-3 py-2">
          <TabButton
            active={tab === "preview"}
            onClick={() => setTab("preview")}
          >
            {t("Preview")}
          </TabButton>
          <TabButton active={tab === "code"} onClick={() => setTab("code")}>
            {t("Code")}
          </TabButton>
        </div>
      )}
    </div>
  )
}

function TabButton({
  active,
  children,
  onClick,
}: {
  active: boolean
  children: ReactNode
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-md px-2 py-1 text-sm",
        active
          ? "bg-muted font-medium text-foreground"
          : "text-muted-foreground"
      )}
    >
      {children}
    </button>
  )
}

export function ComponentSource({
  name,
  title,
}: {
  name: string
  title?: string
}) {
  const code = componentSources[`../components/ui/${name}.tsx`]
  return (
    <CodeBlock
      code={
        code
          ? toPackageImports(code)
          : `// ${name}.tsx is not in src/components/ui`
      }
      title={title ?? `components/ui/${name}.tsx`}
    />
  )
}

export function hasComponentSource(name: string) {
  return `../components/ui/${name}.tsx` in componentSources
}

export function componentImport(name: string) {
  const code = componentSources[`../components/ui/${name}.tsx`] ?? ""
  const names = new Set<string>()
  for (const match of code.matchAll(/^export\s*\{([^}]+)\}/gm)) {
    for (const item of match[1]?.split(",") ?? []) {
      const exported = item
        .trim()
        .split(/\s+as\s+/)
        .at(-1)
      if (exported && !exported.startsWith("type ")) names.add(exported)
    }
  }
  for (const match of code.matchAll(/^export\s+(?:function|const)\s+(\w+)/gm)) {
    if (match[1]) names.add(match[1])
  }
  const list = [...names]
  const from = `"${packageName}/${name}"`
  const single = `import { ${list.join(", ")} } from ${from}`
  if (single.length <= 80) return single
  return `import {\n${list.map((item) => `  ${item},`).join("\n")}\n} from ${from}`
}

export function CodeBlock({ code, title }: { code: string; title?: string }) {
  const [copied, setCopied] = useState(false)
  const { t } = useLocale()

  return (
    <div className="overflow-hidden rounded-xl border bg-muted/40">
      <div className="flex items-center gap-2 border-b px-4 py-2 text-xs text-muted-foreground">
        <span className="font-mono">{title ?? "example"}</span>
        <button
          type="button"
          className="ml-auto"
          onClick={() => {
            void navigator.clipboard.writeText(code).then(() => {
              setCopied(true)
              window.setTimeout(() => setCopied(false), 1500)
            })
          }}
        >
          {copied ? t("Copied") : t("Copy")}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  )
}
