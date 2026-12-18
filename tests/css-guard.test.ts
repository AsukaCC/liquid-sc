import { readdirSync, readFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { describe, expect, it } from "vitest"

const root = resolve(import.meta.dirname, "..")
const uiDir = join(root, "src/components/ui")
const cssDir = join(root, "src/styles")

function readAllStyles(): string {
  return readdirSync(cssDir)
    .filter((f) => f.endsWith(".css"))
    .sort()
    .map((f) => readFileSync(join(cssDir, f), "utf8"))
    .join("\n")
}

describe("Liquid Glass CSS & cascade guardrails", () => {
  it("provides reduced-transparency, high-contrast, reduced-motion, and forced-colors fallbacks", () => {
    const css = readAllStyles()
    expect(css).toContain("@media (prefers-reduced-transparency: reduce)")
    expect(css).toContain("@media (prefers-contrast: more)")
    expect(css).toContain("@media (prefers-reduced-motion: no-preference)")
    expect(css).toContain("@media (forced-colors: active)")
    expect(css).toContain("@supports ((backdrop-filter: blur(1px))")
    expect(css).toContain("--glass-menu-hover:")
    expect(css).toContain("@utility liquid-thumb-glass")
  })

  it("never pairs liquid-press with transition-colors in the same string literal", () => {
    const files = readdirSync(uiDir).filter((f) => f.endsWith(".tsx"))
    const offenders: string[] = []

    for (const file of files) {
      const content = readFileSync(join(uiDir, file), "utf8")
      const matches = content.match(/"[^"\n]*liquid-press[^"\n]*"/g) ?? []
      for (const m of matches) {
        if (m.includes("transition-colors")) {
          offenders.push(`${file}: ${m}`)
        }
      }
    }

    expect(offenders).toEqual([])
  })

  it("does not apply data-glass on SliderPrimitive.Root", () => {
    const slider = readFileSync(join(uiDir, "slider.tsx"), "utf8")
    const rootBlock = slider.match(/<SliderPrimitive\.Root[\s\S]*?>/)?.[0] ?? ""
    expect(rootBlock).not.toContain("data-glass")
  })

  it("keeps ToastViewport above standard z-50 overlays", () => {
    const toast = readFileSync(join(uiDir, "toast.tsx"), "utf8")
    expect(toast).toContain("z-[100]")
  })
})
