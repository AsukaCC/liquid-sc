import { useEffect, useId, useMemo, useRef, useState } from "react"
import {
  BotIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  GlobeIcon,
  MenuIcon,
  MoonIcon,
  SearchIcon,
  SparklesIcon,
  SunIcon,
  XIcon,
} from "lucide-react"
import { Toaster } from "sonner"

import { useTheme } from "@/components/theme-provider.tsx"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs.tsx"
import { useScrolled } from "@/hooks/use-scrolled.ts"
import { appPath, isAppPathname, withBase } from "@/docs/base.ts"
import { localizedComponentName } from "@/docs/component-names.ts"
import {
  buildComponentAiPrompt,
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  getComponentCategory,
  GLASS_COMPONENT_META,
  type ComponentCategory,
} from "@/docs/glass-meta.ts"
import { LiquidGlassPlayground } from "@/docs/glass-playground.tsx"
import {
  isLocale,
  localeOptions,
  LocaleProvider,
  useLocale,
} from "@/docs/locale.tsx"
import { useLocalizedPortals } from "@/docs/localize-code.ts"
import { loadDoc, Mdx, rewriteHref } from "@/docs/mdx.tsx"
import { componentImport, hasComponentSource } from "@/docs/preview.tsx"
import { components } from "@/docs/registry.ts"
import { cn } from "cn"

const guides = [
  { href: "/docs", label: "Introduction" },
  { href: "/docs/installation", label: "Installation" },
  { href: "/docs/theming", label: "Theming" },
  { href: "/docs/dark-mode", label: "Dark Mode" },
  { href: "/docs/ai-prompt", label: "AI Prompt" },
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
  "/docs/ai-prompt": "ai-prompt",
}

const externalLinks = [
  { href: "https://www.npmjs.com/package/@asukacc/liquid-sc", label: "npm" },
  { href: "https://github.com/AsukaCC/liquid-sc", label: "GitHub" },
]

function BrandLogo({ className }: { className?: string }) {
  const id = useId()
  const bgId = `${id}-bg`
  const sheenId = `${id}-sheen`
  const rimId = `${id}-rim`

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn(
        "size-6 shrink-0 drop-shadow-[0_1px_2px_oklch(0_0_0/0.18)]",
        className
      )}
    >
      <defs>
        <linearGradient
          id={bgId}
          x1="10"
          y1="4"
          x2="54"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#389BFF" />
          <stop offset="52%" stopColor="#0068EE" />
          <stop offset="100%" stopColor="#004FC4" />
        </linearGradient>
        <linearGradient
          id={sheenId}
          x1="32"
          y1="2"
          x2="32"
          y2="34"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id={rimId}
          x1="32"
          y1="1"
          x2="32"
          y2="63"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.28" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${bgId})`} />
      <rect
        x="3"
        y="3"
        width="58"
        height="30"
        rx="14"
        fill={`url(#${sheenId})`}
      />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="14.25"
        stroke={`url(#${rimId})`}
        strokeWidth="1.5"
      />
      <path
        d="M22 17.5C22 15.8431 23.3431 14.5 25 14.5H28C29.6569 14.5 31 15.8431 31 17.5V39.5C31 40.3284 31.6716 41 32.5 41H42.5C44.1569 41 45.5 42.3431 45.5 44V46C45.5 47.6569 44.1569 49 42.5 49H25C23.3431 49 22 47.6569 22 46V17.5Z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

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
  const { locale, dir, setLocale, t } = useLocale()

  useLocalizedPortals(locale)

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
      const next = appPath(url.pathname)
      if (next.endsWith(".txt")) return
      event.preventDefault()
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

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  const scrolled = useScrolled(4)

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header
        data-scrolled={scrolled ? "true" : "false"}
        className="glass-bar-edge sticky top-0 z-40 border-b glass-bar pt-[env(safe-area-inset-top)]"
      >
        <div className="flex h-14 items-center gap-2 px-3 sm:gap-2.5 sm:px-4">
          <button
            type="button"
            className="inline-flex size-9 shrink-0 liquid-press items-center justify-center rounded-lg border bg-background/75 outline-none hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:hidden"
            aria-label={open ? t("Close menu") : t("Open menu")}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <XIcon key="close" className="size-4 liquid-pop" />
            ) : (
              <MenuIcon key="menu" className="size-4 liquid-pop" />
            )}
          </button>

          <a
            href={withBase("/docs")}
            className="inline-flex min-w-0 shrink-0 liquid-press items-center gap-2 rounded-lg font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <BrandLogo className="size-6.5" />
            <span className="hidden min-[360px]:inline">liquid-sc</span>
          </a>

          <nav className="ms-3 hidden items-center gap-1 text-sm lg:flex">
            {[
              { href: "/docs", label: t("Docs") },
              { href: "/docs/components", label: t("Components") },
              { href: "/docs/ai-prompt", label: t("AI Prompt") },
            ].map((item) => {
              const active =
                item.href === "/docs"
                  ? path === "/docs" ||
                    path === "/docs/installation" ||
                    path === "/docs/theming" ||
                    path === "/docs/dark-mode"
                  : path === item.href || path.startsWith(`${item.href}/`)
              return (
                <a
                  key={item.href}
                  href={withBase(item.href)}
                  className={cn(
                    "liquid-press rounded-lg px-2.5 py-1 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    active
                      ? "bg-muted font-medium text-foreground"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                  )}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          <div className="ms-auto flex min-w-0 items-center gap-1.5">
            <nav className="me-1 hidden items-center gap-1 text-sm md:flex">
              {externalLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="liquid-press rounded-lg px-2 py-1 text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <Select
              value={locale}
              items={localeOptions}
              onValueChange={(next) => {
                if (next && isLocale(next)) setLocale(next)
              }}
            >
              <SelectTrigger
                aria-label={t("Language")}
                className="max-w-[9.5rem] min-w-0 liquid-press gap-1.5 rounded-lg border-border bg-background/80 py-0 ps-2.5 pe-2 text-xs font-medium text-foreground hover:bg-muted data-[size=default]:h-9 sm:max-w-none sm:data-[size=default]:h-8 dark:bg-background/80 dark:hover:bg-muted/70 [&_svg]:size-3.5"
              >
                <GlobeIcon className="size-3.5 shrink-0 text-muted-foreground" />
                <SelectValue className="truncate" />
              </SelectTrigger>
              <SelectContent
                align="end"
                sideOffset={6}
                alignItemWithTrigger={false}
                className="min-w-36"
              >
                <SelectGroup>
                  {localeOptions.map((option) => (
                    <SelectItem
                      key={option.value}
                      value={option.value}
                      className="text-xs sm:text-sm"
                    >
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            <button
              type="button"
              className="inline-flex size-9 shrink-0 liquid-press items-center justify-center rounded-lg border bg-background/80 outline-none hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:size-8"
              aria-label={t("Toggle theme")}
              title={`${t("Toggle theme")} (D)`}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? (
                <SunIcon key="sun" className="size-4 liquid-pop" />
              ) : (
                <MoonIcon key="moon" className="size-4 liquid-pop" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="min-w-0 md:grid md:grid-cols-[16.5rem_minmax(0,1fr)]">
        <Sidebar path={path} open={open} onClose={() => setOpen(false)} />
        <div className="min-w-0">
          <Page path={path} />
        </div>
      </div>
      <Toaster dir={dir} theme={theme === "system" ? "system" : theme} />
    </div>
  )
}

function Sidebar({
  path,
  open,
  onClose,
}: {
  path: string
  open: boolean
  onClose: () => void
}) {
  const { locale, t } = useLocale()
  const [query, setQuery] = useState("")
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) {
        return
      }
      const target = event.target as HTMLElement | null
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return
      }
      event.preventDefault()
      searchRef.current?.focus()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return null
    return components.filter((item) =>
      `${item.title} ${item.slug} ${localizedComponentName(item.slug, locale) ?? ""} ${t(item.description)}`
        .toLowerCase()
        .includes(needle)
    )
  }, [locale, query, t])

  const grouped = useMemo(() => {
    const map: Record<ComponentCategory, typeof components> = {
      overlays: [],
      forms: [],
      layout: [],
      ai: [],
    }
    for (const item of components) {
      map[getComponentCategory(item.slug)].push(item)
    }
    return map
  }, [])

  return (
    <>
      <div
        aria-hidden={!open}
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-40 bg-(--overlay-scrim) backdrop-blur-xs transition-opacity duration-250 ease-[var(--ease-apple)] md:hidden",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
      />
      <aside
        className={cn(
          "fixed inset-y-0 start-0 z-50 flex h-dvh w-[min(86vw,20rem)] flex-col overflow-hidden border-e pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] transition-transform duration-300 ease-[var(--ease-apple)] max-md:glass max-md:glass-thick md:sticky md:top-14 md:z-auto md:h-[calc(100svh-3.5rem)] md:w-auto md:translate-x-0 md:bg-sidebar/75 md:pt-0 md:pb-0",
          open
            ? "translate-x-0"
            : "pointer-events-none -translate-x-full md:pointer-events-auto md:translate-x-0 rtl:translate-x-full md:rtl:translate-x-0"
        )}
      >
        <div className="flex items-center justify-between gap-2 border-b px-4 py-3 md:hidden">
          <a
            href={withBase("/docs")}
            className="inline-flex items-center gap-2 font-semibold tracking-tight"
          >
            <BrandLogo className="size-6.5" />
            <span>liquid-sc</span>
          </a>
          <div className="flex items-center gap-1.5">
            {externalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="liquid-press rounded-md border bg-background/70 px-2 py-1 text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onClose}
              aria-label={t("Close menu")}
              className="inline-flex size-8 liquid-press items-center justify-center rounded-lg border bg-background/70 hover:bg-muted"
            >
              <XIcon className="size-4" />
            </button>
          </div>
        </div>

        <div className="sticky top-0 z-10 border-b bg-background/85 px-4 py-3 backdrop-blur-sm md:bg-background/90">
          <div className="relative flex items-center">
            <SearchIcon className="pointer-events-none absolute start-2.5 size-3.5 text-muted-foreground" />
            <input
              ref={searchRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("Press / to search")}
              aria-label={t("Search components")}
              className="h-9 w-full rounded-lg border bg-muted/40 ps-8 pe-8 text-base transition-all duration-200 outline-none focus:border-ring/65 focus:bg-background focus:shadow-focus md:h-8 md:text-sm"
            />
            {query ? (
              <button
                type="button"
                aria-label={t("Clear search")}
                onClick={() => setQuery("")}
                className="absolute end-2 liquid-press text-muted-foreground hover:text-foreground"
              >
                <XIcon className="size-3.5" />
              </button>
            ) : null}
          </div>
        </div>

        <nav className="flex scrollbar-thin flex-1 flex-col gap-6 overflow-y-auto overscroll-contain px-4 py-5 text-sm">
          {!filtered ? (
            <section className="flex flex-col gap-0.5">
              <p className="px-2 pb-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                {t("Get Started")}
              </p>
              {guides.map((item) => (
                <NavLink
                  key={item.href}
                  href={item.href}
                  path={path}
                  badge={item.href === "/docs/ai-prompt" ? "AI" : undefined}
                >
                  {t(item.label)}
                </NavLink>
              ))}
            </section>
          ) : null}

          {filtered ? (
            <section className="flex flex-col gap-0.5">
              <p className="px-2 pb-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase tabular-nums">
                {t("Components")} ({filtered.length})
              </p>
              {filtered.length === 0 ? (
                <p className="px-2 py-4 text-xs text-muted-foreground">
                  {t("No matching components")}
                </p>
              ) : (
                filtered.map((item) => (
                  <NavLink
                    key={item.slug}
                    href={`/docs/components/${item.slug}`}
                    path={path}
                    hint={localizedComponentName(item.slug, locale)}
                    hasGlass={item.slug in GLASS_COMPONENT_META}
                  >
                    {item.title}
                  </NavLink>
                ))
              )}
            </section>
          ) : (
            CATEGORY_ORDER.map((category) => (
              <section key={category} className="flex flex-col gap-0.5">
                <p className="px-2 pb-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  {t(CATEGORY_LABELS[category])}
                </p>
                {grouped[category].map((item) => (
                  <NavLink
                    key={item.slug}
                    href={`/docs/components/${item.slug}`}
                    path={path}
                    hint={localizedComponentName(item.slug, locale)}
                    hasGlass={item.slug in GLASS_COMPONENT_META}
                  >
                    {item.title}
                  </NavLink>
                ))}
              </section>
            ))
          )}
        </nav>
      </aside>
    </>
  )
}

function NavLink({
  href,
  path,
  hint,
  badge,
  hasGlass,
  children,
}: {
  href: string
  path: string
  hint?: string
  badge?: string
  hasGlass?: boolean
  children: string
}) {
  const guide = guidePages[href]
  const active = path === href || (!!guide && guidePages[path] === guide)
  return (
    <a
      href={withBase(href)}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex liquid-press items-center justify-between gap-2 rounded-lg px-2.5 py-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:px-2 md:py-1.5",
        active
          ? "bg-primary/12 font-medium text-link"
          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
      )}
    >
      <span className="flex min-w-0 items-center gap-1.5 truncate">
        <span className="truncate">{children}</span>
        {hasGlass ? (
          <span
            aria-hidden="true"
            className="size-1.5 shrink-0 rounded-full bg-link/60"
          />
        ) : null}
      </span>
      {badge ? (
        <span className="rounded bg-primary/15 px-1.5 py-0.5 font-mono text-[11px] leading-none font-semibold text-link">
          {badge}
        </span>
      ) : hint ? (
        <span className="truncate text-xs font-normal text-muted-foreground/85">
          {hint}
        </span>
      ) : null}
    </a>
  )
}

function Page({ path }: { path: string }) {
  const { locale } = useLocale()
  const guide = guidePages[path === "/" ? "/docs" : path]
  if (guide) {
    return (
      <DocFile
        file={`guides/${guide}.${locale}.mdx`}
        fallbackFile={`guides/${guide}.en.mdx`}
        path={path}
      />
    )
  }
  if (path === "/docs/rtl")
    return <DocFile file="content/rtl.mdx" path={path} />
  if (path === "/docs/components") return <Catalog />
  if (path.startsWith("/docs/components/")) {
    const slug = path.slice("/docs/components/".length)
    const page = components.find((item) => item.slug === slug)
    if (!page) return <Missing />
    return <DocFile file={`content/${slug}.mdx`} slug={slug} path={path} />
  }
  return <Missing />
}

function DocFile({
  file,
  fallbackFile,
  slug,
  path,
}: {
  file: string
  fallbackFile?: string
  slug?: string
  path: string
}) {
  const { locale, t } = useLocale()
  const [copiedPrompt, setCopiedPrompt] = useState(false)
  const [copiedImport, setCopiedImport] = useState(false)
  const doc = loadDoc(file) ?? (fallbackFile ? loadDoc(fallbackFile) : null)
  const title = doc ? (slug ? doc.title : t(doc.title)) : ""
  const subtitle = slug ? localizedComponentName(slug, locale) : undefined
  const glassMeta = slug ? GLASS_COMPONENT_META[slug] : undefined

  const toc = useMemo(() => {
    if (!doc) return []
    const base = doc.toc
    if (!glassMeta) return base
    return [
      { id: "liquid-glass-prop", text: "Liquid Glass Playground", level: 2 },
      ...base,
    ]
  }, [doc, glassMeta])

  const neighbors = useMemo(() => {
    if (slug) {
      const idx = components.findIndex((item) => item.slug === slug)
      const prev = idx > 0 ? components[idx - 1] : null
      const next =
        idx !== -1 && idx < components.length - 1 ? components[idx + 1] : null
      return {
        prev: prev
          ? {
              href: `/docs/components/${prev.slug}`,
              label: prev.title,
              hint: localizedComponentName(prev.slug, locale),
            }
          : null,
        next: next
          ? {
              href: `/docs/components/${next.slug}`,
              label: next.title,
              hint: localizedComponentName(next.slug, locale),
            }
          : null,
      }
    }
    const currentGuide = guidePages[path]
    const idx = guides.findIndex((item) =>
      currentGuide ? guidePages[item.href] === currentGuide : item.href === path
    )
    const prev = idx > 0 ? guides[idx - 1] : null
    const next = idx !== -1 && idx < guides.length - 1 ? guides[idx + 1] : null
    return {
      prev: prev ? { href: prev.href, label: t(prev.label) } : null,
      next: next ? { href: next.href, label: t(next.label) } : null,
    }
  }, [locale, path, slug, t])

  useEffect(() => {
    document.title = title ? `${title} · liquid-sc` : "liquid-sc"
  }, [title])

  if (!doc) return <Missing />

  const importCode =
    slug && hasComponentSource(slug) ? componentImport(slug) : ""

  return (
    <div className="min-w-0 xl:grid xl:grid-cols-[minmax(0,1fr)_14.5rem]">
      <article
        key={path}
        className="mx-auto flex w-full max-w-5xl min-w-0 liquid-enter flex-col gap-5 px-3.5 py-5 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:gap-6 sm:px-6 sm:py-7 md:px-8 md:py-8"
      >
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <a
            href={withBase("/docs")}
            className="transition-colors hover:text-foreground"
          >
            {t("Docs")}
          </a>
          <ChevronRightIcon className="size-3.5 shrink-0 rtl:rotate-180" />
          {slug ? (
            <>
              <a
                href={withBase("/docs/components")}
                className="transition-colors hover:text-foreground"
              >
                {t("Components")}
              </a>
              <ChevronRightIcon className="size-3.5 shrink-0 rtl:rotate-180" />
            </>
          ) : null}
          <span className="font-medium text-foreground">{title}</span>
        </div>

        <header className="flex flex-col gap-3 border-b pb-5 sm:pb-6">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {title}
            </h1>
            {subtitle ? (
              <span className="text-lg font-normal text-muted-foreground sm:text-xl">
                {subtitle}
              </span>
            ) : null}
          </div>
          {doc.description ? (
            <p className="max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
              {t(doc.description)}
            </p>
          ) : null}

          {slug ? (
            <div className="mt-1 flex flex-wrap items-center gap-2">
              {glassMeta ? (
                <a
                  href="#liquid-glass-prop"
                  className={cn(
                    "inline-flex h-8 liquid-press items-center gap-1.5 rounded-full border px-3 text-xs font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:h-7 sm:px-2.5",
                    glassMeta.defaultGlass
                      ? "border-primary/30 bg-primary/10 text-link hover:bg-primary/15"
                      : "bg-muted/60 text-foreground hover:bg-muted"
                  )}
                >
                  <SparklesIcon className="size-3" />
                  <span>
                    {glassMeta.defaultGlass
                      ? t("Glass: Default On")
                      : t("Glass: Opt-in")}
                  </span>
                </a>
              ) : null}

              {importCode ? (
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard.writeText(importCode).then(() => {
                      setCopiedImport(true)
                      window.setTimeout(() => setCopiedImport(false), 1500)
                    })
                  }}
                  className="inline-flex h-8 liquid-press items-center gap-1.5 rounded-full border bg-background px-3 text-xs font-medium text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:h-7 sm:px-2.5"
                >
                  {copiedImport ? (
                    <CheckIcon
                      key="ok"
                      className="size-3 liquid-pop text-link"
                    />
                  ) : (
                    <CopyIcon className="size-3" />
                  )}
                  <span>{copiedImport ? t("Copied") : t("Copy Import")}</span>
                </button>
              ) : null}

              <button
                type="button"
                onClick={() => {
                  const prompt = buildComponentAiPrompt(
                    slug,
                    title,
                    importCode ||
                      `import { ${title.replace(/\s+/g, "")} } from "@asukacc/liquid-sc/${slug}"`,
                    locale
                  )
                  void navigator.clipboard.writeText(prompt).then(() => {
                    setCopiedPrompt(true)
                    window.setTimeout(() => setCopiedPrompt(false), 1800)
                  })
                }}
                className="inline-flex h-8 liquid-press items-center gap-1.5 rounded-full border bg-background px-3 text-xs font-medium text-muted-foreground outline-none hover:border-primary/40 hover:bg-primary/5 hover:text-link focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:h-7 sm:px-2.5"
              >
                {copiedPrompt ? (
                  <CheckIcon key="ok" className="size-3 liquid-pop text-link" />
                ) : (
                  <BotIcon className="size-3" />
                )}
                <span>
                  {copiedPrompt ? t("AI Prompt Copied") : t("Copy AI Prompt")}
                </span>
              </button>
            </div>
          ) : null}
        </header>

        {slug && glassMeta ? (
          <LiquidGlassPlayground key={slug} slug={slug} />
        ) : null}

        <Mdx blocks={doc.blocks} />

        {neighbors.prev || neighbors.next ? (
          <nav className="mt-8 grid gap-3 border-t pt-6 sm:grid-cols-2">
            {neighbors.prev ? (
              <a
                href={withBase(neighbors.prev.href)}
                className="group flex liquid-hover-lift flex-col gap-1 rounded-xl border bg-card/80 p-4 outline-none hover:border-primary/35 hover:bg-muted/40 hover:shadow-xs focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:shadow-[inset_0_1px_0_0_oklch(1_0_0/0.05)]"
              >
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <ChevronLeftIcon className="size-3.5 transition-transform duration-200 ease-[var(--ease-liquid)] motion-safe:group-hover:-translate-x-0.5 rtl:rotate-180 motion-safe:rtl:group-hover:translate-x-0.5" />
                  {t("Previous page")}
                </span>
                <span className="font-medium transition-colors group-hover:text-link">
                  {neighbors.prev.label}
                  {"hint" in neighbors.prev && neighbors.prev.hint ? (
                    <span className="ms-2 text-sm font-normal text-muted-foreground">
                      {neighbors.prev.hint}
                    </span>
                  ) : null}
                </span>
              </a>
            ) : (
              <div className="hidden sm:block" />
            )}
            {neighbors.next ? (
              <a
                href={withBase(neighbors.next.href)}
                className="group flex liquid-hover-lift flex-col items-end gap-1 rounded-xl border bg-card/80 p-4 text-end outline-none hover:border-primary/35 hover:bg-muted/40 hover:shadow-xs focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:shadow-[inset_0_1px_0_0_oklch(1_0_0/0.05)]"
              >
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  {t("Next page")}
                  <ChevronRightIcon className="size-3.5 transition-transform duration-200 ease-[var(--ease-liquid)] motion-safe:group-hover:translate-x-0.5 rtl:rotate-180 motion-safe:rtl:group-hover:-translate-x-0.5" />
                </span>
                <span className="font-medium transition-colors group-hover:text-link">
                  {neighbors.next.label}
                  {"hint" in neighbors.next && neighbors.next.hint ? (
                    <span className="ms-2 text-sm font-normal text-muted-foreground">
                      {neighbors.next.hint}
                    </span>
                  ) : null}
                </span>
              </a>
            ) : null}
          </nav>
        ) : null}
      </article>

      <aside className="sticky top-18 hidden scrollbar-thin h-fit max-h-[calc(100svh-5rem)] overflow-y-auto px-4 py-8 xl:block">
        <p className="mb-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          {t("On This Page")}
        </p>
        <div className="flex flex-col gap-2 border-s ps-3 text-sm text-muted-foreground">
          {toc.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={cn(
                "transition-colors duration-150 hover:text-foreground",
                item.level === 3 && "ps-3 text-xs"
              )}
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
  const [category, setCategory] = useState<"all" | ComponentCategory>("all")
  const [glassFilter, setGlassFilter] = useState<"all" | "default" | "opt-in">(
    "all"
  )
  const [query, setQuery] = useState("")

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return components.filter((item) => {
      if (category !== "all" && getComponentCategory(item.slug) !== category) {
        return false
      }
      const meta = GLASS_COMPONENT_META[item.slug]
      if (glassFilter === "default" && !meta?.defaultGlass) return false
      if (glassFilter === "opt-in" && (!meta || meta.defaultGlass)) {
        return false
      }
      if (!needle) return true
      return `${item.title} ${item.slug} ${localizedComponentName(item.slug, locale) ?? ""} ${t(item.description)}`
        .toLowerCase()
        .includes(needle)
    })
  }, [category, glassFilter, locale, query, t])

  return (
    <article className="mx-auto flex w-full max-w-5xl min-w-0 liquid-enter flex-col gap-5 px-3.5 py-5 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:gap-6 sm:px-6 sm:py-7 md:px-8 md:py-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {t("Components")}
        </h1>
        <p className="text-sm leading-6 text-muted-foreground sm:text-base">
          {t(
            "Here you can find all the components available in the library. We are working on adding more components."
          )}
        </p>
      </header>

      <div className="flex flex-col gap-3 rounded-2xl border bg-muted/25 p-3 sm:p-4">
        <div className="relative flex items-center">
          <SearchIcon className="pointer-events-none absolute start-3 size-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("Search components")}
            className="h-10 w-full rounded-xl border bg-background ps-9 pe-9 text-base transition-all duration-200 outline-none focus:border-ring focus:ring-2 focus:ring-ring/30 sm:h-9 sm:text-sm"
          />
          {query ? (
            <button
              type="button"
              aria-label={t("Clear search")}
              onClick={() => setQuery("")}
              className="absolute end-2.5 liquid-press text-muted-foreground hover:text-foreground"
            >
              <XIcon className="size-4" />
            </button>
          ) : null}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="no-scrollbar flex max-w-full gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {(["all", ...CATEGORY_ORDER] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={cn(
                  "shrink-0 liquid-press rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:py-1",
                  category === item
                    ? "bg-primary text-primary-foreground shadow-2xs"
                    : "bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {item === "all" ? t("All") : t(CATEGORY_LABELS[item])}
              </button>
            ))}
          </div>

          <Tabs
            value={glassFilter}
            onValueChange={(next) => {
              if (next === "all" || next === "default" || next === "opt-in") {
                setGlassFilter(next)
              }
            }}
          >
            <TabsList className="h-8 border border-border/60 bg-muted/75 p-0.5 text-xs">
              {(
                [
                  ["all", "All"],
                  ["default", "Glass Default"],
                  ["opt-in", "Glass Opt-in"],
                ] as const
              ).map(([key, label]) => (
                <TabsTrigger key={key} value={key} className="px-2.5 text-xs">
                  {t(label)}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="py-12 text-center text-sm text-muted-foreground">
          {t("No matching components")}
        </p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-3.5">
          {visible.map((item) => {
            const meta = GLASS_COMPONENT_META[item.slug]
            return (
              <a
                key={item.slug}
                href={rewriteHref(`/docs/components/${item.slug}`)}
                className="group flex liquid-hover-lift flex-col justify-between gap-2 rounded-2xl border bg-card p-3.5 outline-none hover:border-primary/35 hover:shadow-sm focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-4 dark:shadow-[inset_0_1px_0_0_oklch(1_0_0/0.06)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="font-semibold transition-colors group-hover:text-link">
                        {item.title}
                      </span>
                      <span className="truncate text-xs text-muted-foreground">
                        {localizedComponentName(item.slug, locale)}
                      </span>
                    </div>
                    {meta ? (
                      <span
                        className={cn(
                          "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium",
                          meta.defaultGlass
                            ? "bg-primary/12 text-link"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        <SparklesIcon className="size-2.5" />
                        {meta.defaultGlass
                          ? t("Glass Default")
                          : t("Glass Opt-in")}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                    {t(item.description)}
                  </p>
                </div>
              </a>
            )
          })}
        </div>
      )}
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
