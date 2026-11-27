import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"

import { translate, type Locale } from "@/docs/i18n.ts"

export type { Locale }

const STORAGE_KEY = "docs-locale"
const LOCALES: Locale[] = ["zh", "ja", "en"]

export const localeOptions: { value: Locale; label: string }[] = [
  { value: "zh", label: "中文" },
  { value: "ja", label: "日本語" },
  { value: "en", label: "English" },
]

type LocaleState = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (text: string) => string
}

const LocaleContext = createContext<LocaleState | null>(null)

function readLocale(): Locale {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === "zh" || stored === "ja" || stored === "en") return stored
  const language = navigator.language.toLowerCase()
  if (language.startsWith("zh")) return "zh"
  if (language.startsWith("ja")) return "ja"
  return "en"
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(readLocale)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, locale)
    document.documentElement.lang =
      locale === "zh" ? "zh-CN" : locale === "ja" ? "ja" : "en"
  }, [locale])

  const value = useMemo<LocaleState>(
    () => ({
      locale,
      setLocale,
      t: (text: string) => translate(locale, text),
    }),
    [locale],
  )

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  )
}

export function useLocale() {
  const value = useContext(LocaleContext)
  if (!value) throw new Error("useLocale must be used within LocaleProvider")
  return value
}

export function isLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale)
}
