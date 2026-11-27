import { readdirSync } from "node:fs"
import { isAbsolute, resolve } from "node:path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

const root = import.meta.dirname
const src = resolve(root, "src")

function entries(dir: string) {
  return readdirSync(resolve(src, dir))
    .filter((file) => /\.tsx?$/.test(file))
    .map((file) => resolve(src, dir, file))
}

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": src,
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    copyPublicDir: false,
    minify: false,
    sourcemap: false,
    target: "es2022",
    lib: {
      entry: [
        resolve(src, "index.ts"),
        ...entries("components/ui"),
        ...entries("hooks"),
        ...entries("lib"),
      ],
      formats: ["es"],
    },
    rollupOptions: {
      external: (id) =>
        !id.startsWith(".") && !id.startsWith("@/") && !isAbsolute(id),
      output: {
        preserveModules: true,
        preserveModulesRoot: src,
        entryFileNames: "[name].js",
      },
    },
  },
})
