import { useEffect, useMemo, useState } from "react"
import { MenuIcon, MoonIcon, SunIcon, XIcon } from "lucide-react"
import { Toaster } from "sonner"

import { useTheme } from "@/components/theme-provider.tsx"
import { isLocale, LocaleProvider, useLocale } from "@/docs/locale.tsx"
import { loadDoc, Mdx, rewriteHref } from "@/docs/mdx.tsx"
import { components } from "@/docs/registry.ts"
import { cn } from "cn"

const guides = [
  { href: "/docs", label: "Introduction" },
  { href: "/docs/installation", label: "Installation" },
  { href: "/docs/installation/vite", label: "Vite" },
  { href: "/docs/dark-mode/vite", label: "Dark Mode" },
  { href: "/docs/rtl", label: "RTL" },
  { href: "/docs/components", label: "Components" },
]

export function DocsSite() {
  return (
    <LocaleProvider>
      <DocsFrame />
    </LocaleProvider>
  )
}

function DocsFrame() {
  const [path, setPath] = useState(() => {
    const current = window.location.pathname.replace(/\/$/, "") || "/"
    return current === "/" ? "/docs/components/button" : current
  })
  const [open, setOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const { locale, setLocale, t } = useLocale()

  useEffect(() => {
    if ((window.location.pathname.replace(/\/$/, "") || "/") === "/") {
      window.history.replaceState({}, "", "/docs/components/button")
    }
    const onPop = () =>
      setPath(window.location.pathname.replace(/\/$/, "") || "/")
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) {
        return
      }
      const anchor = (event.target as Element | null)?.closest("a")
      if (!anchor || anchor.target === "_blank") return
      const url = new URL(anchor.href, window.location.href)
      if (url.origin !== window.location.origin) return
      event.preventDefault()
      const next = url.pathname.replace(/\/$/, "") || "/"
      if (next !== window.location.pathname.replace(/\/$/, "")) {
        window.history.pushState({}, "", `${next}${url.hash}`)
      } else if (url.hash) {
        window.history.pushState({}, "", `${next}${url.hash}`)
      }
      setPath(next)
      setOpen(false)
      if (url.hash) {
        document.getElementById(url.hash.slice(1))?.scrollIntoView()
      } else {
        window.scrollTo(0, 0)
      }
    }
    window.addEventListener("popstate", onPop)
    document.addEventListener("click", onClick)
    return () => {
      window.removeEventListener("popstate", onPop)
      document.removeEventListener("click", onClick)
    }
  }, [])

  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b glass-bar px-4">
        <button
          type="button"
          className="md:hidden"
          aria-label={open ? t("Close menu") : t("Open menu")}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
        </button>
        <a href="/docs" className="font-semibold tracking-tight">
          liquid-sc
        </a>
        <select
          value={locale}
          aria-label={t("Language")}
          className="ml-auto h-8 rounded-md border bg-background px-2 text-sm"
          onChange={(event) => {
            if (isLocale(event.target.value)) setLocale(event.target.value)
          }}
        >
          <option value="zh">中文</option>
          <option value="ja">日本語</option>
          <option value="en">English</option>
        </select>
        <button
          type="button"
          className="inline-flex size-8 items-center justify-center rounded-md border"
          aria-label={t("Toggle theme")}
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? (
            <SunIcon className="size-4" />
          ) : (
            <MoonIcon className="size-4" />
          )}
        </button>
      </header>
      <div className="md:grid md:grid-cols-[16rem_minmax(0,1fr)]">
        <Sidebar path={path} open={open} />
        <Page path={path} />
      </div>
      <Toaster theme={theme === "system" ? "system" : theme} />
    </div>
  )
}

function Sidebar({ path, open }: { path: string; open: boolean }) {
  const { t } = useLocale()
  const [query, setQuery] = useState("")
  const items = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return components
    return components.filter((item) =>
      `${item.title} ${item.slug} ${t(item.title)} ${t(item.description)}`
        .toLowerCase()
        .includes(needle),
    )
  }, [query, t])

  return (
    <aside
      className={cn(
        "border-b bg-background md:sticky md:top-14 md:block md:h-[calc(100svh-3.5rem)] md:overflow-y-auto md:border-r md:border-b-0",
        open ? "block" : "hidden",
      )}
    >
      <nav className="flex flex-col gap-6 px-4 py-6 text-sm">
        <section className="flex flex-col gap-1">
          <p className="px-2 pb-1 text-xs font-medium text-muted-foreground">
            {t("Get Started")}
          </p>
          {guides.map((item) => (
            <NavLink key={item.href} href={item.href} path={path}>
              {t(item.label)}
            </NavLink>
          ))}
        </section>
        <section className="flex flex-col gap-1">
          <p className="px-2 pb-1 text-xs font-medium text-muted-foreground">
            {t("Components")}
          </p>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("Search components")}
            className="mb-2 h-8 rounded-md border bg-background px-2 text-sm"
          />
          {items.map((item) => (
            <NavLink
              key={item.slug}
              href={`/docs/components/${item.slug}`}
              path={path}
            >
              {item.title}
            </NavLink>
          ))}
        </section>
      </nav>
    </aside>
  )
}

function NavLink({
  href,
  path,
  children,
}: {
  href: string
  path: string
  children: string
}) {
  const active = path === href
  return (
    <a
      href={href}
      className={cn(
        "rounded-md px-2 py-1.5",
        active
          ? "bg-muted font-medium text-foreground"
          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
      )}
    >
      {children}
    </a>
  )
}

function Page({ path }: { path: string }) {
  if (path === "/" || path === "/docs") return <DocFile file="introduction.mdx" />
  if (path === "/docs/installation") return <DocFile file="installation-index.mdx" />
  if (path === "/docs/installation/vite") return <DocFile file="installation-vite.mdx" />
  if (path === "/docs/rtl") return <DocFile file="rtl.mdx" />
  if (path === "/docs/dark-mode/vite") return <DocFile file="dark-mode-vite.mdx" />
  if (path === "/docs/components") return <Catalog />
  if (path.startsWith("/docs/components/")) {
    const slug = path.slice("/docs/components/".length)
    const page = components.find((item) => item.slug === slug)
    if (!page) return <Missing />
    return <DocFile file={`${slug}.mdx`} />
  }
  return <Missing />
}

function DocFile({ file }: { file: string }) {
  const { t } = useLocale()
  const doc = loadDoc(file)
  if (!doc) return <Missing />
  return (
    <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_14rem]">
      <article className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 md:px-8">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            {components.some((item) => item.title === doc.title)
              ? doc.title
              : t(doc.title)}
          </h1>
          {doc.description ? (
            <p className="text-lg text-muted-foreground">{t(doc.description)}</p>
          ) : null}
        </header>
        <Mdx blocks={doc.blocks} />
      </article>
      <aside className="sticky top-20 hidden h-fit px-4 py-10 xl:block">
        <p className="mb-2 text-sm font-medium">{t("On This Page")}</p>
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          {doc.toc.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={item.level === 3 ? "pl-3" : undefined}
            >
              {t(item.text).replace(/[`*_]/g, "")}
            </a>
          ))}
        </div>
      </aside>
    </div>
  )
}

function Catalog() {
  const { t } = useLocale()
  return (
    <article className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 md:px-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">{t("Components")}</h1>
        <p className="text-lg text-muted-foreground">
          {t(
            "Here you can find all the components available in the library. We are working on adding more components.",
          )}
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        {components.map((item) => (
          <a
            key={item.slug}
            href={rewriteHref(`/docs/components/${item.slug}`)}
            className="rounded-xl border p-4 transition-colors hover:bg-muted/50"
          >
            <div className="font-medium">{item.title}</div>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              {t(item.description)}
            </p>
          </a>
        ))}
      </div>
    </article>
  )
}

function Missing() {
  const { t } = useLocale()
  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-3 px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">{t("Page not found")}</h1>
      <a href="/docs/components" className="underline underline-offset-4">
        {t("Browse components")}
      </a>
    </article>
  )
}
