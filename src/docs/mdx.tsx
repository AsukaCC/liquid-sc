import type { ReactNode } from "react"

import { withBase } from "@/docs/base.ts"
import { useLocale } from "@/docs/locale.tsx"
import { CodeBlock, ComponentPreview, ComponentSource } from "@/docs/preview.tsx"

export type TocItem = { id: string; text: string; level: number }

type Block =
  | { type: "heading"; level: number; text: string; id: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "quote"; text: string }
  | { type: "code"; lang: string; code: string; title?: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "rule" }
  | { type: "anchor"; id: string }
  | {
      type: "preview"
      name: string
      direction?: string
      hideCode: boolean
      align?: string
      caption?: string
    }
  | { type: "source"; name: string; title?: string }

const content = import.meta.glob("./content/*.mdx", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>

export function loadDoc(file: string) {
  const raw = content[`./content/${file}`]
  if (!raw) return null
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?/)
  const meta = match?.[1] ?? ""
  const read = (key: string) =>
    meta.match(new RegExp(`^${key}:\\s*(.+)$`, "m"))?.[1]?.replace(/^["']|["']$/g, "") ??
    ""
  const body = raw.slice(match?.[0].length ?? 0)
  const blocks = parseMdx(body)
  return {
    title: read("title"),
    description: read("description"),
    blocks,
    toc: blocks.flatMap((block) =>
      block.type === "heading" && block.level <= 3
        ? [{ id: block.id, text: block.text, level: block.level }]
        : [],
    ),
  }
}

const wrappers = new Set([
  "CodeTabs",
  "Tabs",
  "Steps",
  "Step",
  "Callout",
  "Accordion",
  "AccordionItem",
  "AccordionTrigger",
  "AccordionContent",
  "div",
  "Button",
  "Figure",
  "section",
])

function parseMdx(body: string, ids = new Set<string>()): Block[] {
  const lines = body.split("\n")
  const blocks: Block[] = []
  let index = 0

  const addHeading = (level: number, text: string) => {
    let id = slugify(text) || "section"
    let suffix = 2
    while (ids.has(id)) {
      id = `${slugify(text) || "section"}-${suffix}`
      suffix += 1
    }
    ids.add(id)
    blocks.push({ type: "heading", level, text, id })
  }

  while (index < lines.length) {
    const line = lines[index] ?? ""
    const trimmed = line.trim()

    if (trimmed.startsWith("```")) {
      const info = trimmed.slice(3).trim()
      const lang = info.split(/\s+/)[0] ?? ""
      const title = info.match(/title="([^"]+)"/)?.[1]
      const code: string[] = []
      index += 1
      while (index < lines.length && !lines[index]?.trim().startsWith("```")) {
        code.push(lines[index] ?? "")
        index += 1
      }
      index += 1
      blocks.push({ type: "code", lang, code: code.join("\n"), title })
      continue
    }

    if (/^import\s/.test(trimmed)) {
      index += 1
      continue
    }

    if (trimmed.startsWith("<") && /^<\/?[A-Za-z]/.test(trimmed)) {
      if (trimmed.startsWith("<Component")) {
        const chunk = [line]
        while (index < lines.length && !lines[index]?.includes("/>")) {
          index += 1
          if (lines[index] !== undefined) chunk.push(lines[index] ?? "")
        }
        index += 1
        const tag = chunk.join("\n")
        const name = attr(tag, "name")
        if (!name) continue
        if (tag.includes("<ComponentSource")) {
          blocks.push({ type: "source", name, title: attr(tag, "title") })
        } else {
          blocks.push({
            type: "preview",
            name,
            direction: attr(tag, "direction"),
            hideCode: /\shideCode\b/.test(tag),
            align: attr(tag, "align"),
            caption: attr(tag, "caption"),
          })
        }
        continue
      }

      const element = consumeElement(lines, index)
      index = element.end
      const name = element.name
      if (name === "svg" || name === "Image" || name === "TabsList" || name === "path") {
        continue
      }
      if (name === "LinkedCard" || name === "Link") {
        const href = attr(element.raw, "href") ?? "#"
        const text = visibleText(element.raw)
        if (text) blocks.push({ type: "paragraph", text: `[${text}](${href})` })
        continue
      }
      const inner = stripOuter(element.raw, name)
      if (inner.trim() === element.raw.trim()) continue
      if (name === "TabsContent") {
        const value = attr(element.raw, "value")
        const label =
          value === "manual" ? "Manual installation" : value === "cli" ? "CLI" : ""
        if (label) addHeading(3, label)
        blocks.push(...parseMdx(inner, ids))
        continue
      }
      if (wrappers.has(name) || inner.trim()) {
        blocks.push(...parseMdx(inner, ids))
      }
      continue
    }

    if (isTagOnly(trimmed)) {
      const id = attr(line, "id")
      if (id) blocks.push({ type: "anchor", id })
      index += 1
      continue
    }

    if (trimmed.startsWith("|")) {
      const rows: string[][] = []
      while (index < lines.length && lines[index]?.trim().startsWith("|")) {
        const cells = splitRow(lines[index] ?? "")
        if (!cells.every((cell) => /^:?-{3,}:?$/.test(cell))) rows.push(cells)
        index += 1
      }
      const [headers, ...bodyRows] = rows
      if (headers) blocks.push({ type: "table", headers, rows: bodyRows })
      continue
    }

    const heading = /^(#{2,4})\s+(.+)$/.exec(trimmed)
    if (heading) {
      addHeading(heading[1]?.length ?? 2, heading[2] ?? "")
      index += 1
      continue
    }

    if (trimmed === "---") {
      blocks.push({ type: "rule" })
      index += 1
      continue
    }

    if (trimmed.startsWith(">")) {
      const quote: string[] = []
      while (index < lines.length && (lines[index] ?? "").trim().startsWith(">")) {
        quote.push((lines[index] ?? "").trim().replace(/^>\s?/, ""))
        index += 1
      }
      blocks.push({ type: "quote", text: quote.join(" ") })
      continue
    }

    if (/^(-|\d+\.)\s+/.test(trimmed)) {
      const ordered = /^\d+\./.test(trimmed)
      const items: string[] = []
      while (index < lines.length && /^(-|\d+\.)\s+/.test((lines[index] ?? "").trim())) {
        let item = (lines[index] ?? "").trim().replace(/^(-|\d+\.)\s+/, "")
        index += 1
        while (
          index < lines.length &&
          /^\s+\S/.test(lines[index] ?? "") &&
          !isTagOnly((lines[index] ?? "").trim())
        ) {
          item += ` ${(lines[index] ?? "").trim()}`
          index += 1
        }
        items.push(item)
      }
      blocks.push({ type: "list", ordered, items })
      continue
    }

    if (trimmed === "") {
      index += 1
      continue
    }

    const paragraph: string[] = [stripStep(line).trim()]
    index += 1
    while (index < lines.length && isParagraphLine(lines[index] ?? "")) {
      paragraph.push(stripStep(lines[index] ?? "").trim())
      index += 1
    }
    const text = paragraph.filter(Boolean).join(" ")
    if (text) blocks.push({ type: "paragraph", text })
  }

  return blocks
}

function isParagraphLine(line: string) {
  const trimmed = line.trim()
  if (!trimmed) return false
  if (trimmed.startsWith("```") || trimmed.startsWith("<") || trimmed.startsWith("|")) {
    return false
  }
  if (trimmed.startsWith(">") || trimmed === "---" || /^#{2,4}\s/.test(trimmed)) {
    return false
  }
  if (/^(-|\d+\.)\s+/.test(trimmed)) return false
  return true
}

function isTagOnly(line: string) {
  return /^<\/?[A-Za-z][\w.-]*(\s[^<>]*)?\s*\/?>$/.test(line)
}

function stripStep(line: string) {
  return line.replace(/<\/?Step>/g, "")
}

function attr(source: string, name: string) {
  return source.match(new RegExp(`${name}="([^"]*)"`))?.[1]
}

function splitRow(line: string) {
  const cells: string[] = []
  let current = ""
  const inner = line.trim().replace(/^\|/, "").replace(/\|$/, "")
  for (let cursor = 0; cursor < inner.length; cursor += 1) {
    const char = inner[cursor]
    if (char === "\\" && inner[cursor + 1] === "|") {
      current += "|"
      cursor += 1
      continue
    }
    if (char === "|") {
      cells.push(current.trim())
      current = ""
      continue
    }
    current += char
  }
  cells.push(current.trim())
  return cells
}

function consumeElement(lines: string[], start: number) {
  const name = lines[start]?.trim().match(/^<([A-Za-z][\w.]*)/)?.[1] ?? ""
  const collected: string[] = []
  let index = start
  let depth = 0
  let openingDone = false
  let inFence = false
  const openRe = new RegExp(`<${name}\\b`, "g")
  const closeRe = new RegExp(`</${name}>`, "g")

  while (index < lines.length && index < start + 800) {
    const line = lines[index] ?? ""
    collected.push(line)
    const fenceLine = line.trim().startsWith("```")
    if (fenceLine) inFence = !inFence
    if (inFence || fenceLine) {
      index += 1
      continue
    }
    if (!openingDone) {
      if (line.includes(">")) {
        openingDone = true
        const opening = collected.join("\n")
        const tag = opening.slice(0, opening.indexOf(">") + 1)
        if (tag.trimEnd().endsWith("/>")) {
          return { end: index + 1, raw: collected.join("\n"), name }
        }
        depth = 1
        const after = line.slice(line.indexOf(">") + 1)
        depth += (after.match(openRe)?.length ?? 0) - (after.match(closeRe)?.length ?? 0)
        if (depth <= 0) return { end: index + 1, raw: collected.join("\n"), name }
      }
    } else {
      depth += (line.match(openRe)?.length ?? 0) - (line.match(closeRe)?.length ?? 0)
      if (depth <= 0) return { end: index + 1, raw: collected.join("\n"), name }
    }
    index += 1
  }

  return { end: Math.max(index, start + 1), raw: collected.join("\n"), name }
}

function visibleText(raw: string) {
  const parts = raw
    .replace(/<svg\b[\s\S]*?<\/svg>/g, " ")
    .replace(/<[^>]+>/g, "\n")
    .split("\n")
    .map((part) => part.trim())
    .filter(Boolean)
  const unique: string[] = []
  for (const part of parts) {
    if (unique.at(-1) !== part) unique.push(part)
  }
  return unique.join(" — ")
}

function stripOuter(raw: string, name: string) {
  return raw
    .replace(new RegExp(`^\\s*<${name}\\b[\\s\\S]*?>`), "")
    .replace(new RegExp(`</${name}>\\s*$`), "")
}

function slugify(text: string) {
  return text
    .replace(/<[^>]+>/g, "")
    .replace(/[`*_]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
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
                      header === "Default" ? t("Default value") : t(header),
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")} className="border-b last:border-0">
                  {row.map((cell, cellIndex) => (
                    <td key={`${cell}-${cellIndex}`} className="px-4 py-3 align-top">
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
  }
}

const localPaths = new Set([
  "/",
  "/docs",
  "/docs/installation",
  "/docs/installation/vite",
  "/docs/components",
  "/docs/rtl",
  "/docs/dark-mode/vite",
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
          </code>,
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
            {renderInline(text.slice(cursor + 2, end), `${keyPrefix}-${cursor}`)}
          </strong>,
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
            {renderInline(text.slice(cursor + 1, end), `${keyPrefix}-${cursor}`)}
          </em>,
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
          </kbd>,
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
          </a>,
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
