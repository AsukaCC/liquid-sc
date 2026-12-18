import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type ErrorInfo,
  type ReactNode,
} from "react"
import {
  CheckIcon,
  Code2Icon,
  ContrastIcon,
  CopyIcon,
  EyeIcon,
  ImageIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button.tsx"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs.tsx"
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard.ts"
import { useLocale } from "@/docs/locale.tsx"
import {
  localizeCode,
  localizeCodeTitle,
  useLocalizedPreview,
} from "@/docs/localize-code.ts"
import { packageName, toPackageImports } from "@/docs/parse.ts"
import { highlightCode } from "@/lib/highlighter.tsx"
import { cn } from "cn"

const exampleLoaders = import.meta.glob("./examples/*.tsx") as Record<
  string,
  () => Promise<{ default: ComponentType }>
>
const exampleModuleCache = new Map<string, ComponentType>()
const exampleSourceCache = new Map<string, string>()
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

export const WALLPAPER_BACKDROP_CLASS =
  "relative bg-[radial-gradient(circle_at_14%_20%,oklch(0.74_0.18_255/0.55),transparent_46%),radial-gradient(circle_at_84%_18%,oklch(0.78_0.16_325/0.48),transparent_44%),radial-gradient(circle_at_72%_86%,oklch(0.8_0.15_195/0.48),transparent_48%),linear-gradient(135deg,oklch(0.94_0.03_250),oklch(0.96_0.02_300)_52%,oklch(0.93_0.04_210))] dark:bg-[radial-gradient(circle_at_16%_20%,oklch(0.45_0.2_255/0.55),transparent_46%),radial-gradient(circle_at_84%_20%,oklch(0.44_0.19_320/0.48),transparent_44%),radial-gradient(circle_at_70%_84%,oklch(0.42_0.15_200/0.46),transparent_48%),linear-gradient(135deg,oklch(0.16_0.02_255),oklch(0.18_0.025_290)_52%,oklch(0.15_0.02_220))]"

export const GRID_BACKDROP_CLASS =
  "bg-background bg-[radial-gradient(oklch(0.5_0.01_260/0.16)_1px,transparent_1px)] [background-size:16px_16px] dark:bg-[radial-gradient(oklch(0.82_0.01_260/0.16)_1px,transparent_1px)]"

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
  const [Example, setExample] = useState<ComponentType | null>(
    () => exampleModuleCache.get(exampleKey) ?? null
  )
  const [missing, setMissing] = useState(() => !exampleLoaders[exampleKey])
  const [source, setSource] = useState(
    () =>
      exampleSourceCache.get(exampleKey) ??
      skippedSources[`./skipped/${name}.txt`] ??
      ""
  )
  const [tab, setTab] = useState<"preview" | "code">("preview")
  const [wallpaper, setWallpaper] = useState(false)
  const [reducedTransparency, setReducedTransparency] = useState(false)
  const { isCopied: copied, copyToClipboard } = useCopyToClipboard(1500)
  const previewRef = useRef<HTMLDivElement>(null)
  const { locale, t } = useLocale()

  useLocalizedPreview(
    previewRef,
    locale,
    tab === "preview" && direction !== "rtl"
  )

  useEffect(() => {
    let cancelled = false
    const loadExample = exampleLoaders[exampleKey]
    const loadSource = exampleSources[exampleKey]
    if (!loadExample) return

    const cachedMod = exampleModuleCache.get(exampleKey)
    const modPromise = cachedMod
      ? Promise.resolve(cachedMod)
      : loadExample().then((mod) => {
          exampleModuleCache.set(exampleKey, mod.default)
          return mod.default
        })

    modPromise
      .then((comp) => {
        if (!cancelled) setExample(() => comp)
      })
      .catch(() => {
        if (!cancelled) setMissing(true)
      })

    const cachedSrc = exampleSourceCache.get(exampleKey)
    const srcPromise =
      cachedSrc !== undefined
        ? Promise.resolve(cachedSrc)
        : loadSource?.().then((code) => {
            const formatted = toPackageImports(
              code.replace(/^"use client"\n+/, "")
            )
            exampleSourceCache.set(exampleKey, formatted)
            return formatted
          })

    srcPromise?.then((code) => {
      if (!cancelled) setSource(code)
    })

    return () => {
      cancelled = true
    }
  }, [exampleKey])

  const displaySource = useMemo(
    () => localizeCode(source, locale),
    [source, locale]
  )

  return (
    <div className="overflow-hidden rounded-2xl border bg-background shadow-xs dark:shadow-[inset_0_1px_0_0_oklch(1_0_0/0.05)]">
      <div className="flex flex-wrap items-center gap-2 border-b bg-muted/30 px-2.5 py-2 sm:px-3">
        {hideCode ? (
          <span className="inline-flex items-center gap-1.5 px-1.5 text-xs font-medium text-muted-foreground">
            <EyeIcon className="size-3.5" />
            {t("Preview")}
          </span>
        ) : (
          <Tabs
            value={tab}
            onValueChange={(next) => {
              if (next === "preview" || next === "code") setTab(next)
            }}
          >
            <TabsList className="h-8 border border-border/60 bg-muted/75 p-0.5 sm:h-7">
              <TabsTrigger
                value="preview"
                className="px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3.5"
              >
                <EyeIcon />
                {t("Preview")}
              </TabsTrigger>
              <TabsTrigger
                value="code"
                className="px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3.5"
              >
                <Code2Icon />
                {t("Code")}
              </TabsTrigger>
            </TabsList>
          </Tabs>
        )}

        <div className="ms-auto flex flex-wrap items-center gap-1.5">
          {tab === "preview" ? (
            <>
              <Button
                type="button"
                variant="outline"
                size="xs"
                glass={false}
                onClick={() => setWallpaper((value) => !value)}
                title={t("Toggle wallpaper backdrop")}
                aria-pressed={wallpaper}
                className={cn(
                  "h-8 gap-1.5 px-2 sm:h-7",
                  wallpaper
                    ? "border-primary/40 bg-primary/10 text-link hover:bg-primary/15"
                    : "text-muted-foreground"
                )}
              >
                <ImageIcon className="size-3.5" />
                <span className="hidden sm:inline">{t("Wallpaper")}</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="xs"
                glass={false}
                onClick={() => setReducedTransparency((value) => !value)}
                title={t("Toggle reduced transparency fallback")}
                aria-pressed={reducedTransparency}
                className={cn(
                  "h-8 gap-1.5 px-2 sm:h-7",
                  reducedTransparency
                    ? "border-primary/40 bg-primary/10 text-link hover:bg-primary/15"
                    : "text-muted-foreground"
                )}
              >
                <ContrastIcon className="size-3.5" />
                <span className="hidden md:inline">
                  {t("Reduce Transparency")}
                </span>
              </Button>
            </>
          ) : null}

          {!hideCode && displaySource ? (
            <Button
              type="button"
              variant="outline"
              size="xs"
              glass={false}
              aria-label={copied ? t("Copied") : t("Copy")}
              onClick={() => {
                void copyToClipboard(displaySource)
              }}
              className="h-8 gap-1 px-2 text-muted-foreground sm:h-7"
            >
              {copied ? (
                <CheckIcon key="ok" className="size-3.5 liquid-pop text-link" />
              ) : (
                <CopyIcon className="size-3.5" />
              )}
              <span className="hidden min-[380px]:inline">
                {copied ? t("Copied") : t("Copy")}
              </span>
            </Button>
          ) : null}
        </div>
      </div>

      {tab === "preview" ? (
        <div
          key="preview"
          ref={previewRef}
          dir={direction}
          data-reduced-transparency={reducedTransparency ? "true" : undefined}
          className={cn(
            "flex min-h-48 liquid-panel-enter overflow-x-auto overscroll-x-contain p-4 transition-colors duration-300 sm:min-h-52 sm:p-8",
            wallpaper ? WALLPAPER_BACKDROP_CLASS : GRID_BACKDROP_CLASS,
            align === "start"
              ? "h-auto items-start justify-start"
              : "items-center justify-center-safe"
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
        <div key="code" className="liquid-panel-enter">
          <CodeBlock
            code={source}
            lang="tsx"
            title={`${name}.tsx`}
            framed={false}
          />
        </div>
      )}

      {caption ? (
        <p className="border-t bg-muted/20 px-4 py-2.5 text-sm text-muted-foreground">
          {caption}
        </p>
      ) : null}
    </div>
  )
}

export function ComponentSource({
  name,
  title,
}: {
  name: string
  title?: string
}) {
  const { locale } = useLocale()
  const code = componentSources[`../components/ui/${name}.tsx`]
  const missingMessage =
    locale === "zh"
      ? `// src/components/ui 中不包含 ${name}.tsx`
      : locale === "zh-TW"
        ? `// src/components/ui 中不包含 ${name}.tsx`
        : locale === "ja"
          ? `// ${name}.tsx は src/components/ui にありません`
          : locale === "ko"
            ? `// ${name}.tsx 파일이 src/components/ui에 없습니다`
            : `// ${name}.tsx is not in src/components/ui`

  return (
    <CodeBlock
      code={code ? toPackageImports(code) : missingMessage}
      lang="tsx"
      title={title ?? `components/ui/${name}.tsx`}
      localize={false}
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

function inferLanguage(lang?: string, title?: string): string {
  if (lang) return lang
  const ext = title?.split(".").pop()?.toLowerCase()
  if (
    ext &&
    [
      "tsx",
      "ts",
      "jsx",
      "js",
      "css",
      "html",
      "json",
      "bash",
      "sh",
      "md",
      "mdx",
      "yaml",
      "yml",
      "diff",
    ].includes(ext)
  ) {
    return ext === "mdx" ? "markdown" : ext
  }
  return "tsx"
}

export function CodeBlock({
  code,
  lang,
  title,
  localize = true,
  framed = true,
}: {
  code: string
  lang?: string
  title?: string
  localize?: boolean
  framed?: boolean
}) {
  const { isCopied: copied, copyToClipboard } = useCopyToClipboard(1500)
  const [highlighted, setHighlighted] = useState<{
    key: string
    lines: ReactNode[]
  } | null>(null)
  const { locale, t } = useLocale()

  const displayCode = useMemo(
    () => (localize ? localizeCode(code, locale) : code),
    [code, locale, localize]
  )
  const language = inferLanguage(lang, title)
  const highlightKey = `${language}:${displayCode}`
  const lines = highlighted?.key === highlightKey ? highlighted.lines : null

  useEffect(() => {
    let cancelled = false
    void highlightCode(displayCode, language).then((result) => {
      if (!cancelled && result) {
        setHighlighted({ key: highlightKey, lines: result })
      }
    })
    return () => {
      cancelled = true
    }
  }, [displayCode, highlightKey, language])

  return (
    <div
      className={cn(
        "overflow-hidden bg-muted/35",
        framed && "rounded-xl border"
      )}
    >
      {framed ? (
        <div className="flex items-center gap-2 border-b bg-muted/40 px-3 py-2 text-xs text-muted-foreground sm:px-3.5">
          <span className="truncate font-mono font-medium">
            {localizeCodeTitle(title ?? lang, locale)}
          </span>
          <button
            type="button"
            className="ms-auto inline-flex shrink-0 liquid-press items-center gap-1 rounded-md px-2 py-1 font-medium outline-none hover:bg-background hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 sm:py-0.5"
            onClick={() => {
              void copyToClipboard(displayCode)
            }}
          >
            {copied ? (
              <CheckIcon key="ok" className="size-3.5 liquid-pop text-link" />
            ) : (
              <CopyIcon className="size-3.5" />
            )}
            <span>{copied ? t("Copied") : t("Copy")}</span>
          </button>
        </div>
      ) : null}
      <pre className="scrollbar-thin max-h-[26rem] overflow-auto overscroll-x-contain p-3 font-mono text-xs leading-relaxed text-foreground sm:max-h-[32rem] sm:p-4 sm:text-[13px]">
        <code>
          {lines
            ? lines.map((line, index) => (
                <span key={index} className="block min-h-[1.35em]">
                  {line}
                </span>
              ))
            : displayCode}
        </code>
      </pre>
    </div>
  )
}
