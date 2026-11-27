import { useState, type ReactNode } from "react"
import { cn } from "cn"

import { withBase } from "@/docs/base.ts"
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
          ? "scroll-mt-24 text-2xl font-semibold tracking-tight"
          : "scroll-mt-24 text-xl font-semibold tracking-tight"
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
        <h4 id={block.id} className="scroll-mt-24 text-lg font-semibold">
          {renderInline(t(block.text))}
        </h4>
      )
    }
    case "paragraph":
      return <p className="leading-7">{renderInline(t(block.text))}</p>
    case "list": {
      const ListTag = block.ordered ? "ol" : "ul"
      return (
        <ListTag
          className={
            block.ordered
              ? "list-decimal space-y-2 pl-6 leading-7"
              : "list-disc space-y-2 pl-6 leading-7"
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
        <blockquote className="border-l-2 pl-4 text-muted-foreground">
          {renderInline(t(block.text))}
        </blockquote>
      )
    case "code":
      return <CodeBlock code={block.code} title={block.title ?? block.lang} />
    case "table":
      return (
        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-muted/40">
              <tr>
                {block.headers.map((header) => (
                  <th key={header} className="px-4 py-2 font-medium">
                    {renderInline(
                      header === "Default" ? t("Default value") : t(header)
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")} className="border-b last:border-0">
                  {row.map((cell, cellIndex) => (
                    <td
                      key={`${cell}-${cellIndex}`}
                      className="px-4 py-3 align-top"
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
        <div className="flex gap-1" role="tablist">
          {packageManagers.map(([label], index) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={manager === index}
              onClick={() => setManager(index)}
              className={cn(
                "rounded-md px-2.5 py-1 font-mono text-xs",
                manager === index
                  ? "bg-muted font-medium text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <CodeBlock code={command} title="bash" />
      </div>
      {hasComponentSource(name) ? (
        <>
          <p className="leading-7">
            {t("Import the component from its own entry point:")}
          </p>
          <CodeBlock code={componentImport(name)} title="tsx" />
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
        <details className="group rounded-xl border">
          <summary className="cursor-pointer px-4 py-2.5 text-sm font-medium select-none">
            {t("View component source")}
          </summary>
          <div className="border-t p-3">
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
  "/docs/components",
  "/docs/rtl",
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
            className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em]"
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
            className="rounded border px-1.5 py-0.5 font-mono text-xs"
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
            className="underline underline-offset-4"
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
