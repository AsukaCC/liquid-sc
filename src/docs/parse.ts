export type TocItem = { id: string; text: string; level: number }

export type Block =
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
  | { type: "install"; name: string }
  | { type: "showcase" }

export type Doc = {
  title: string
  description: string
  blocks: Block[]
  toc: TocItem[]
}

export const packageName = "@asukacc/liquid-sc"

export function toPackageImports(code: string) {
  return code
    .replaceAll(/npx shadcn@latest add [\w -]+/g, `npm install ${packageName}`)
    .replaceAll(/(["'])@\/components\/ui\/([\w-]+)\1/g, `$1${packageName}/$2$1`)
    .replaceAll(/(["'])@\/lib\/utils\1/g, `$1${packageName}/utils$1`)
    .replaceAll(/(["'])@\/hooks\/([\w-]+)\1/g, `$1${packageName}/hooks/$2$1`)
}

export function parseDoc(raw: string): Doc {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?/)
  const meta = match?.[1] ?? ""
  const read = (key: string) =>
    meta
      .match(new RegExp(`^${key}:\\s*(.+)$`, "m"))?.[1]
      ?.replace(/^["']|["']$/g, "") ?? ""
  const blocks = parseMdx(raw.slice(match?.[0].length ?? 0))
  return {
    title: read("title"),
    description: read("description"),
    blocks,
    toc: blocks.flatMap((block) =>
      block.type === "heading" && block.level <= 3
        ? [{ id: block.id, text: block.text, level: block.level }]
        : []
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
      blocks.push({
        type: "code",
        lang,
        code: toPackageImports(code.join("\n")),
        title,
      })
      continue
    }

    if (/^import\s/.test(trimmed)) {
      index += 1
      continue
    }

    if (
      /^\{\/\*.*\*\/\}$/.test(trimmed) ||
      /^<\/[A-Za-z][\w.]*>$/.test(trimmed)
    ) {
      index += 1
      continue
    }

    if (trimmed.startsWith("<") && /^<\/?[A-Za-z]/.test(trimmed)) {
      if (trimmed.startsWith("<LiquidGlassShowcase")) {
        while (index < lines.length && !lines[index]?.includes("/>")) {
          index += 1
        }
        index += 1
        blocks.push({ type: "showcase" })
        continue
      }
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
      if (
        name === "svg" ||
        name === "Image" ||
        name === "TabsList" ||
        name === "path"
      ) {
        continue
      }
      if (name === "CodeTabs") {
        const install = element.raw.match(
          /npx shadcn@latest add ([\w-]+)\s*\n/
        )?.[1]
        if (install && element.raw.includes('value="cli"')) {
          blocks.push({ type: "install", name: install })
          continue
        }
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
          value === "manual"
            ? "Manual installation"
            : value === "cli"
              ? "CLI"
              : ""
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
      while (
        index < lines.length &&
        (lines[index] ?? "").trim().startsWith(">")
      ) {
        quote.push((lines[index] ?? "").trim().replace(/^>\s?/, ""))
        index += 1
      }
      blocks.push({ type: "quote", text: quote.join(" ") })
      continue
    }

    if (/^(-|\d+\.)\s+/.test(trimmed)) {
      const ordered = /^\d+\./.test(trimmed)
      const items: string[] = []
      while (
        index < lines.length &&
        /^(-|\d+\.)\s+/.test((lines[index] ?? "").trim())
      ) {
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
  if (
    trimmed.startsWith("```") ||
    trimmed.startsWith("<") ||
    trimmed.startsWith("|")
  ) {
    return false
  }
  if (
    trimmed.startsWith(">") ||
    trimmed === "---" ||
    /^#{2,4}\s/.test(trimmed)
  ) {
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
      const opening = collected.join("\n")
      const tagEnd = openingTagEnd(opening)
      if (tagEnd !== -1) {
        openingDone = true
        const tag = opening.slice(0, tagEnd + 1)
        if (tag.trimEnd().endsWith("/>")) {
          return { end: index + 1, raw: collected.join("\n"), name }
        }
        depth = 1
        const after = opening.slice(tagEnd + 1)
        depth +=
          (after.match(openRe)?.length ?? 0) -
          (after.match(closeRe)?.length ?? 0)
        if (depth <= 0) {
          return { end: index + 1, raw: collected.join("\n"), name }
        }
      }
    } else {
      depth +=
        (line.match(openRe)?.length ?? 0) - (line.match(closeRe)?.length ?? 0)
      if (depth <= 0) return { end: index + 1, raw: collected.join("\n"), name }
    }
    index += 1
  }

  return { end: Math.max(index, start + 1), raw: collected.join("\n"), name }
}

function openingTagEnd(source: string) {
  let braces = 0
  let quote = ""
  for (let cursor = 0; cursor < source.length; cursor += 1) {
    const char = source[cursor]
    if (quote) {
      if (char === quote) quote = ""
    } else if (char === '"' || char === "'") {
      quote = char
    } else if (char === "{") {
      braces += 1
    } else if (char === "}") {
      braces -= 1
    } else if (char === ">" && braces === 0) {
      return cursor
    }
  }
  return -1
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
  const start = raw.indexOf(`<${name}`)
  const tagEnd = openingTagEnd(raw.slice(start))
  if (start === -1 || tagEnd === -1) return raw
  return raw
    .slice(start + tagEnd + 1)
    .replace(new RegExp(`</${name}>\\s*$`), "")
}

function slugify(text: string) {
  return text
    .replace(/<[^>]+>/g, "")
    .replace(/[`*_]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-")
}
