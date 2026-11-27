import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import { dirname, join } from "node:path"

const root = new URL("..", import.meta.url).pathname
const upstream = "/tmp/shadcn-ui-docs/apps/v4"
const contentDir = join(root, "src/docs/content")
const exampleDir = join(root, "src/docs/examples")
const skippedDir = join(root, "src/docs/skipped")

const blocked = (spec) =>
  spec.startsWith("next/") ||
  spec === "next" ||
  spec === "ai" ||
  spec.startsWith("@ai-sdk/") ||
  spec.startsWith("@/lib/ai") ||
  spec.startsWith("@/components/message") ||
  spec.startsWith("@/components/markdown") ||
  spec.startsWith("@tanstack/") ||
  spec.startsWith("@/registry/") ||
  spec.startsWith("@/lib/message") ||
  spec === "streamdown"

function rewrite(source) {
  return source
    .replaceAll(/@\/styles\/[^"'/]+\/ui-rtl\//g, "@/components/ui/")
    .replaceAll(/@\/styles\/[^"'/]+\/ui\//g, "@/components/ui/")
    .replaceAll(/@\/registry\/[^"'/]+\/ui-rtl\//g, "@/components/ui/")
    .replaceAll(/@\/registry\/[^"'/]+\/ui\//g, "@/components/ui/")
    .replaceAll("@/registry/bases/base/hooks/", "@/hooks/")
    .replaceAll("@/registry/icons/__lucide__", "lucide-react")
    .replaceAll("@/components/language-selector", "@/docs/language-selector")
}

function ensureDefault(source) {
  if (/export default\b/.test(source)) return source
  const named = source.match(/export function (\w+)/)
  if (!named) return source
  return `${source}\nexport default ${named[1]}\n`
}

function frontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---/)
  const body = match?.[1] ?? ""
  const read = (key) =>
    body.match(new RegExp(`^${key}:\\s*(.+)$`, "m"))?.[1]?.replace(/^["']|["']$/g, "") ??
    ""
  return { title: read("title"), description: read("description") }
}

rmSync(contentDir, { recursive: true, force: true })
rmSync(exampleDir, { recursive: true, force: true })
rmSync(skippedDir, { recursive: true, force: true })
mkdirSync(contentDir, { recursive: true })
mkdirSync(exampleDir, { recursive: true })
mkdirSync(skippedDir, { recursive: true })

const baseDir = join(upstream, "content/docs/components/base")
const pages = readdirSync(baseDir)
  .filter((name) => name.endsWith(".mdx"))
  .sort()

const order = JSON.parse(readFileSync(join(baseDir, "meta.json"), "utf8")).pages
const names = new Set()

for (const file of pages) {
  const raw = readFileSync(join(baseDir, file), "utf8")
  writeFileSync(join(contentDir, file), raw)
  for (const block of raw.matchAll(/<ComponentPreview\b[\s\S]*?\/>/g)) {
    const name = block[0].match(/name="([^"]+)"/)?.[1]
    if (name) names.add(name)
  }
}

for (const file of ["index.mdx", "vite.mdx"]) {
  const raw = readFileSync(join(upstream, "content/docs/installation", file), "utf8")
  writeFileSync(join(contentDir, `installation-${file}`), raw)
}

writeFileSync(
  join(contentDir, "introduction.mdx"),
  readFileSync(join(upstream, "content/docs/(root)/index.mdx"), "utf8"),
)
writeFileSync(
  join(contentDir, "rtl.mdx"),
  readFileSync(join(upstream, "content/docs/rtl/index.mdx"), "utf8"),
)
writeFileSync(
  join(contentDir, "dark-mode-vite.mdx"),
  readFileSync(join(upstream, "content/docs/dark-mode/vite.mdx"), "utf8"),
)

let runnable = 0
let skipped = 0
for (const name of names) {
  const sourcePath = join(upstream, "examples/base", `${name}.tsx`)
  if (!existsSync(sourcePath)) {
    skipped++
    writeFileSync(join(skippedDir, `${name}.txt`), `Missing upstream example ${name}\n`)
    continue
  }
  let source = ensureDefault(rewrite(readFileSync(sourcePath, "utf8")))
  const specs = [...source.matchAll(/from ["']([^"']+)["']/g)].map((match) => match[1])
  if (specs.some(blocked)) {
    skipped++
    writeFileSync(join(skippedDir, `${name}.txt`), source)
    continue
  }
  runnable++
  writeFileSync(join(exampleDir, `${name}.tsx`), source)
}

const bySlug = new Map(
  pages.map((file) => {
    const slug = file.replace(/\.mdx$/, "")
    const meta = frontmatter(readFileSync(join(contentDir, file), "utf8"))
    return [slug, { slug, title: meta.title || slug, description: meta.description }]
  }),
)
const components = order
  .filter((slug) => bySlug.has(slug))
  .map((slug) => bySlug.get(slug))

writeFileSync(
  join(root, "src/docs/registry.ts"),
  `export type DocPage = { slug: string; title: string; description: string }\n\nexport const components: DocPage[] = ${JSON.stringify(components, null, 2)}\n`,
)

console.log(
  `docs ${pages.length}, runnable examples ${runnable}, skipped ${skipped}, components ${components.length}`,
)
