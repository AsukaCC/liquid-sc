import { readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"

import { hasTranslation, translations } from "../src/docs/i18n.ts"
import { parseDoc } from "../src/docs/parse.ts"
import { components } from "../src/docs/registry.ts"

const root = new URL("..", import.meta.url).pathname
const contentDir = join(root, "src/docs/content")
const pages = ["rtl.mdx", ...components.map((item) => `${item.slug}.mdx`)]
const titles = new Set(components.map((item) => item.title))
const variantNames = new Set([
  "Default",
  "Outline",
  "Secondary",
  "Ghost",
  "Destructive",
  "Link",
])

function needsTranslation(text) {
  if (variantNames.has(text)) return false
  const prose = text
    .replace(/`[^`]*`/g, "")
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/<[^>]+>/g, "")
  if (!/[A-Za-z]{2,}/.test(prose)) return false
  if (/^[A-Z][a-z]+(?:[A-Z][a-z]+)+$/.test(prose.trim())) return false
  return true
}

function collect(doc) {
  const strings = []
  if (doc.title && !titles.has(doc.title)) strings.push(doc.title)
  if (doc.description) strings.push(doc.description)
  for (const block of doc.blocks) {
    if (block.type === "heading") {
      if (!titles.has(block.text)) strings.push(block.text)
    } else if (block.type === "paragraph" || block.type === "quote") {
      strings.push(block.text)
    } else if (block.type === "list") {
      strings.push(...block.items)
    } else if (block.type === "table") {
      strings.push(...block.headers.filter((header) => header !== "Default"))
      for (const row of block.rows) strings.push(...row)
    } else if (block.type === "preview" && block.caption) {
      strings.push(block.caption)
    }
  }
  return strings.filter(needsTranslation)
}

const missing = new Map()
const used = new Set()
for (const file of pages) {
  const doc = parseDoc(readFileSync(join(contentDir, file), "utf8"))
  for (const text of collect(doc)) {
    used.add(text)
    for (const locale of ["zh", "ja"]) {
      if (hasTranslation(locale, text)) continue
      const list = missing.get(file) ?? new Set()
      list.add(text)
      missing.set(file, list)
    }
  }
}

const zhKeys = Object.keys(translations.zh)
const jaKeys = new Set(Object.keys(translations.ja))
const onlyZh = zhKeys.filter((key) => !jaKeys.has(key))
const onlyJa = [...jaKeys].filter((key) => !translations.zh[key])

const guideDir = join(root, "src/docs/guides")
const guideFiles = new Set(readdirSync(guideDir))
const guideNames = new Set(
  [...guideFiles].map((file) => file.replace(/\.[\w-]+\.mdx$/, ""))
)
const guideLocales = [
  "en",
  "zh",
  "zh-TW",
  "ja",
  "ko",
  "es",
  "fr",
  "de",
  "ar",
]
const missingGuides = [...guideNames].flatMap((name) =>
  guideLocales
    .map((locale) => `${name}.${locale}.mdx`)
    .filter((file) => !guideFiles.has(file))
)

const mode = process.argv[2]
if (mode === "--json") {
  const out = Object.fromEntries(
    [...missing].map(([file, list]) => [file, [...list]])
  )
  console.log(JSON.stringify(out, null, 2))
} else {
  for (const [file, list] of missing) console.log(`${file}: ${list.size}`)
  const total = [...missing.values()].reduce((sum, list) => sum + list.size, 0)
  console.log(`missing ${total} strings in ${missing.size} pages`)
  console.log(`zh-only keys ${onlyZh.length}, ja-only keys ${onlyJa.length}`)
  if (onlyZh.length || onlyJa.length) {
    console.log([...onlyZh, ...onlyJa].join("\n"))
  }
  if (missingGuides.length) {
    console.log(`missing guides: ${missingGuides.join(", ")}`)
  }
}

process.exitCode =
  missing.size || onlyZh.length || onlyJa.length || missingGuides.length ? 1 : 0
