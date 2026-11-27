import { useEffect, useMemo, useState } from "react"
import { MenuIcon, MoonIcon, SunIcon, XIcon } from "lucide-react"
import { Toaster } from "sonner"

import { useTheme } from "@/components/theme-provider.tsx"
import { appPath, isAppPathname, withBase } from "@/docs/base.ts"
import { localizedComponentName } from "@/docs/component-names.ts"
import { isLocale, LocaleProvider, useLocale } from "@/docs/locale.tsx"
import { loadDoc, Mdx, rewriteHref } from "@/docs/mdx.tsx"
import { components } from "@/docs/registry.ts"
import { cn } from "cn"

const guides = [
  { href: "/docs", label: "Introduction" },
  { href: "/docs/installation", label: "Installation" },
  { href: "/docs/theming", label: "Theming" },
  { href: "/docs/dark-mode", label: "Dark Mode" },
  { href: "/docs/rtl", label: "RTL" },
  { href: "/docs/components", label: "Components" },
]

const guidePages: Record<string, string> = {
  "/docs": "introduction",
  "/docs/installation": "installation",
  "/docs/installation/vite": "installation",
  "/docs/theming": "theming",
  "/docs/dark-mode": "dark-mode",
  "/docs/dark-mode/vite": "dark-mode",
}

const externalLinks = [
  { href: "https://www.npmjs.com/package/@asukacc/liquid-sc", label: "npm" },
  { href: "https://github.com/AsukaCC/liquid-sc", label: "GitHub" },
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
    const current = appPath()
    return current === "/" ? "/docs" : current
  })
  const [open, setOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const { locale, setLocale, t } = useLocale()

  useEffect(() => {
    if (appPath() === "/") {
      window.history.replaceState({}, "", withBase("/docs"))
    }
    const onPop = () => setPath(appPath())
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey
      ) {
        return
      }
      const anchor = (event.target as Element | null)?.closest("a")
      if (!anchor || anchor.target === "_blank") return
      const url = new URL(anchor.href, window.location.href)
      if (url.origin !== window.location.origin) return
      if (!isAppPathname(url.pathname)) return
      event.preventDefault()
      const next = appPath(url.pathname)
      if (next !== appPath() || url.hash) {
        window.history.pushState({}, "", `${withBase(next)}${url.hash}`)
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
          {open ? (
            <XIcon className="size-5" />
          ) : (
            <MenuIcon className="size-5" />
          )}
        </button>
        <a href={withBase("/docs")} className="font-semibold tracking-tight">
          liquid-sc
        </a>
        <nav className="ml-auto hidden items-center gap-1 text-sm sm:flex">
          {externalLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-md px-2 py-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <select
          value={locale}
          aria-label={t("Language")}
          className="ml-auto h-8 rounded-md border bg-background px-2 text-sm sm:ml-0"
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
  const { locale, t } = useLocale()
  const [query, setQuery] = useState("")
  const items = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return components
    return components.filter((item) =>
      `${item.title} ${item.slug} ${localizedComponentName(item.slug, locale) ?? ""} ${t(item.description)}`
        .toLowerCase()
        .includes(needle)
    )
  }, [locale, query, t])

  return (
    <aside
      className={cn(
        "border-b bg-background md:sticky md:top-14 md:block md:h-[calc(100svh-3.5rem)] md:overflow-y-auto md:border-r md:border-b-0",
        open ? "block" : "hidden"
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
              hint={localizedComponentName(item.slug, locale)}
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
  hint,
  children,
}: {
  href: string
  path: string
  hint?: string
  children: string
}) {
  const guide = guidePages[href]
  const active = path === href || (!!guide && guidePages[path] === guide)
  return (
    <a
      href={withBase(href)}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-baseline justify-between gap-2 rounded-md px-2 py-1.5",
        active
          ? "bg-muted font-medium text-foreground"
          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
      )}
    >
      <span>{children}</span>
      {hint ? (
        <span className="truncate text-xs font-normal text-muted-foreground">
          {hint}
        </span>
      ) : null}
    </a>
  )
}

function Page({ path }: { path: string }) {
  const { locale } = useLocale()
  const guide = guidePages[path === "/" ? "/docs" : path]
  if (guide) return <DocFile file={`guides/${guide}.${locale}.mdx`} />
  if (path === "/docs/rtl") return <DocFile file="content/rtl.mdx" />
  if (path === "/docs/components") return <Catalog />
  if (path.startsWith("/docs/components/")) {
    const slug = path.slice("/docs/components/".length)
    const page = components.find((item) => item.slug === slug)
    if (!page) return <Missing />
    return <DocFile file={`content/${slug}.mdx`} slug={slug} />
  }
  return <Missing />
}

function DocFile({ file, slug }: { file: string; slug?: string }) {
  const { locale, t } = useLocale()
  const doc = loadDoc(file)
  const title = doc ? (slug ? doc.title : t(doc.title)) : ""
  const subtitle = slug ? localizedComponentName(slug, locale) : undefined

  useEffect(() => {
    document.title = title ? `${title} · liquid-sc` : "liquid-sc"
  }, [title])

  if (!doc) return <Missing />
  return (
    <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_14rem]">
      <article className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 md:px-8">
        <header className="flex flex-col gap-2">
          <h1 className="flex flex-wrap items-baseline gap-x-3 text-3xl font-semibold tracking-tight">
            {title}
            {subtitle ? (
              <span className="text-xl font-normal text-muted-foreground">
                {subtitle}
              </span>
            ) : null}
          </h1>
          {doc.description ? (
            <p className="text-lg text-muted-foreground">
              {t(doc.description)}
            </p>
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
  const { locale, t } = useLocale()
  return (
    <article className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 md:px-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          {t("Components")}
        </h1>
        <p className="text-lg text-muted-foreground">
          {t(
            "Here you can find all the components available in the library. We are working on adding more components."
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
            <div className="flex items-baseline gap-2">
              <span className="font-medium">{item.title}</span>
              <span className="text-sm text-muted-foreground">
                {localizedComponentName(item.slug, locale)}
              </span>
            </div>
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
      <h1 className="text-3xl font-semibold tracking-tight">
        {t("Page not found")}
      </h1>
      <a
        href={withBase("/docs/components")}
        className="underline underline-offset-4"
      >
        {t("Browse components")}
      </a>
    </article>
  )
}
