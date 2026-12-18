import { useState, type ReactNode } from "react"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs.tsx"
import { withBase } from "@/docs/base.ts"
import { LiquidGlassShowcase } from "@/docs/glass-playground.tsx"
import { useLocale } from "@/docs/locale.tsx"
import { packageName, parseDoc, type Block } from "@/docs/parse.ts"
import {
  CodeBlock,
  ComponentPreview,
  ComponentSource,
  componentImport,
  hasComponentSource,
} from "@/docs/preview.tsx"

const content = import.meta.glob(["./content/*.mdx", "./guides/*.mdx"], {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>

export function loadDoc(file: string) {
  const raw = content[`./${file}`]
  return raw ? parseDoc(raw) : null
}

export function Mdx({ blocks }: { blocks: Block[] }) {
  const { t } = useLocale()
  return (
    <div className="flex flex-col gap-5">
      {blocks.map((block, index) => (
        <BlockView key={index} block={block} t={t} />
      ))}
    </div>
  )
}

function BlockView({
  block,
  t,
}: {
  block: Block
  t: (text: string) => string
}) {
  switch (block.type) {
    case "heading": {
      const className =
        block.level === 2
          ? "scroll-mt-24 text-xl font-semibold tracking-tight sm:text-2xl"
          : "scroll-mt-24 text-lg font-semibold tracking-tight sm:text-xl"
      if (block.level === 2) {
        return (
          <h2 id={block.id} className={className}>
            {renderInline(t(block.text))}
          </h2>
        )
      }
      if (block.level === 3) {
        return (
          <h3 id={block.id} className={className}>
            {renderInline(t(block.text))}
          </h3>
        )
      }
      return (
        <h4
          id={block.id}
          className="scroll-mt-24 text-base font-semibold sm:text-lg"
        >
          {renderInline(t(block.text))}
        </h4>
      )
    }
    case "paragraph":
      return (
        <p className="leading-7 break-words">{renderInline(t(block.text))}</p>
      )
    case "list": {
      const ListTag = block.ordered ? "ol" : "ul"
      return (
        <ListTag
          className={
            block.ordered
              ? "list-decimal space-y-2 ps-6 leading-7 break-words"
              : "list-disc space-y-2 ps-6 leading-7 break-words"
          }
        >
          {block.items.map((item, itemIndex) => (
            <li key={`${item}-${itemIndex}`}>{renderInline(t(item))}</li>
          ))}
        </ListTag>
      )
    }
    case "quote":
      return (
        <blockquote className="rounded-e-xl border-s-2 border-link/45 bg-muted/35 py-2.5 ps-4 pe-4 break-words text-muted-foreground">
          {renderInline(t(block.text))}
        </blockquote>
      )
    case "code":
      return (
        <CodeBlock
          code={block.code}
          lang={block.lang}
          title={block.title ?? (block.lang || undefined)}
        />
      )
    case "table":
      return (
        <div className="scrollbar-thin overflow-x-auto overscroll-x-contain rounded-xl border bg-card/50">
          <table className="w-full text-start text-xs sm:text-sm">
            <thead className="border-b bg-muted/45">
              <tr>
                {block.headers.map((header) => (
                  <th
                    key={header}
                    className="px-3 py-2 font-medium whitespace-nowrap sm:px-4"
                  >
                    {renderInline(
                      header === "Default" ? t("Default value") : t(header)
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr
                  key={row.join("|")}
                  className="border-b transition-colors last:border-0 hover:bg-muted/30"
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={`${cell}-${cellIndex}`}
                      className="px-3 py-2.5 align-top sm:px-4 sm:py-3"
                    >
                      {renderInline(t(cell))}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case "rule":
      return <hr />
    case "anchor":
      return <div id={block.id} className="scroll-mt-24" />
    case "preview":
      return (
        <ComponentPreview
          key={block.name}
          name={block.name}
          direction={block.direction}
          hideCode={block.hideCode}
          align={block.align}
          caption={block.caption ? t(block.caption) : undefined}
        />
      )
    case "source":
      return <ComponentSource name={block.name} title={block.title} />
    case "install":
      return <InstallBlock name={block.name} />
    case "showcase":
      return <LiquidGlassShowcase />
  }
}

const packageManagers = [
  ["npm", "npm install"],
  ["pnpm", "pnpm add"],
  ["yarn", "yarn add"],
  ["bun", "bun add"],
] as const

function InstallBlock({ name }: { name: string }) {
  const { t } = useLocale()
  const [manager, setManager] = useState(0)
  const command = `${packageManagers[manager]?.[1]} ${packageName}`
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Tabs
          value={String(manager)}
          onValueChange={(next) => {
            const idx = Number(next)
            if (!Number.isNaN(idx)) setManager(idx)
          }}
        >
          <TabsList className="h-8 border border-border/60 bg-muted/75 p-0.5 sm:h-7">
            {packageManagers.map(([label], index) => (
              <TabsTrigger
                key={label}
                value={String(index)}
                className="shrink-0 px-2.5 font-mono text-xs"
              >
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <CodeBlock code={command} lang="bash" title="bash" localize={false} />
      </div>
      {hasComponentSource(name) ? (
        <>
          <p className="leading-7">
            {t("Import the component from its own entry point:")}
          </p>
          <CodeBlock
            code={componentImport(name)}
            lang="tsx"
            title="tsx"
            localize={false}
          />
        </>
      ) : null}
      <p className="text-sm leading-6 text-muted-foreground">
        {renderInline(
          t(
            "First time here? Follow the [installation guide](/docs/installation) to import the styles and set up Tailwind CSS."
          )
        )}
      </p>
      {hasComponentSource(name) ? (
        <details className="group overflow-hidden rounded-xl border bg-card/50">
          <summary className="cursor-pointer px-4 py-2.5 text-sm font-medium transition-colors outline-none select-none hover:bg-muted/40 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset">
            {t("View component source")}
          </summary>
          <div className="liquid-enter border-t p-2.5 sm:p-3">
            <ComponentSource name={name} />
          </div>
        </details>
      ) : null}
    </div>
  )
}

const localPaths = new Set([
  "/",
  "/docs",
  "/docs/installation",
  "/docs/installation/vite",
  "/docs/theming",
  "/docs/dark-mode",
  "/docs/dark-mode/vite",
  "/docs/ai-prompt",
  "/docs/components",
  "/docs/rtl",
  "/llms.txt",
])

export function rewriteHref(href: string) {
  if (
    href.startsWith("http") ||
    href.startsWith("#") ||
    href.startsWith("mailto:")
  ) {
    return href
  }
  const rewritten = href
    .replace("/docs/components/base/", "/docs/components/")
    .replace("/docs/components/radix/", "/docs/components/")
  const pathname = rewritten.split(/[?#]/)[0] ?? rewritten
  if (localPaths.has(pathname) || pathname.startsWith("/docs/components/")) {
    return withBase(rewritten)
  }
  if (rewritten.startsWith("/")) return `https://ui.shadcn.com${rewritten}`
  return rewritten
}

function renderInline(text: string, keyPrefix = "t"): ReactNode[] {
  const nodes: ReactNode[] = []
  let plain = ""
  let cursor = 0

  const flush = () => {
    if (!plain) return
    nodes.push(plain)
    plain = ""
  }

  while (cursor < text.length) {
    if (text.startsWith("`", cursor)) {
      const end = text.indexOf("`", cursor + 1)
      if (end !== -1) {
        flush()
        nodes.push(
          <code
            key={`${keyPrefix}-${cursor}`}
            className="rounded-md border border-border/60 bg-muted/70 px-1.5 py-0.5 font-mono text-[0.85em] break-words"
          >
            {text.slice(cursor + 1, end)}
          </code>
        )
        cursor = end + 1
        continue
      }
    }

    if (text.startsWith("**", cursor)) {
      const end = text.indexOf("**", cursor + 2)
      if (end !== -1) {
        flush()
        nodes.push(
          <strong key={`${keyPrefix}-${cursor}`}>
            {renderInline(
              text.slice(cursor + 2, end),
              `${keyPrefix}-${cursor}`
            )}
          </strong>
        )
        cursor = end + 2
        continue
      }
    }

    if (
      text[cursor] === "_" &&
      isBoundary(text[cursor - 1]) &&
      text[cursor + 1] !== " " &&
      text[cursor + 1] !== undefined
    ) {
      const end = text.indexOf("_", cursor + 1)
      if (end !== -1 && text[end - 1] !== " " && isBoundary(text[end + 1])) {
        flush()
        nodes.push(
          <em key={`${keyPrefix}-${cursor}`}>
            {renderInline(
              text.slice(cursor + 1, end),
              `${keyPrefix}-${cursor}`
            )}
          </em>
        )
        cursor = end + 1
        continue
      }
    }

    if (text.startsWith("<kbd>", cursor)) {
      const end = text.indexOf("</kbd>", cursor + 5)
      if (end !== -1) {
        flush()
        nodes.push(
          <kbd
            key={`${keyPrefix}-${cursor}`}
            className="rounded-md border border-border/80 bg-muted/60 px-1.5 py-0.5 font-mono text-xs shadow-[0_1px_0_0_var(--border)]"
          >
            {text.slice(cursor + 5, end)}
          </kbd>
        )
        cursor = end + 6
        continue
      }
    }

    if (text[cursor] === "[") {
      const match = /^\[([^\]]+)\]\(([^)]+)\)/.exec(text.slice(cursor))
      if (match) {
        flush()
        const href = rewriteHref(match[2] ?? "#")
        nodes.push(
          <a
            key={`${keyPrefix}-${cursor}`}
            href={href}
            className="rounded-xs text-link underline decoration-link/45 underline-offset-4 transition-colors outline-none hover:decoration-link focus-visible:ring-2 focus-visible:ring-ring/50"
            {...(href.startsWith("http")
              ? { target: "_blank", rel: "noreferrer" }
              : {})}
          >
            {renderInline(match[1] ?? "", `${keyPrefix}-${cursor}`)}
          </a>
        )
        cursor += match[0].length
        continue
      }
    }

    plain += text[cursor]
    cursor += 1
  }

  flush()
  return nodes
}

function isBoundary(char: string | undefined) {
  return char === undefined || /[\s([{"'`]/.test(char)
}
