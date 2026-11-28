import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"

import { LiquidLocaleProvider } from "@/components/ui/locale.tsx"
import { translate, type Locale } from "@/docs/i18n.ts"
import {
  detectBrowserLocale,
  getLiquidDirection,
  isLiquidLocale,
  LIQUID_LOCALE_LABELS,
  LIQUID_LOCALE_TAG,
  LIQUID_LOCALES,
  type LiquidDirection,
} from "@/lib/locale.ts"

export type { Locale }

const STORAGE_KEY = "docs-locale"

export const localeOptions: { value: Locale; label: string }[] =
  LIQUID_LOCALES.map((value) => ({
    value,
    label: LIQUID_LOCALE_LABELS[value],
  }))

type LocaleState = {
  locale: Locale
  dir: LiquidDirection
  setLocale: (locale: Locale) => void
  t: (text: string) => string
}

const LocaleContext = createContext<LocaleState | null>(null)

function readInitialLocale(): Locale {
  if (typeof window !== "undefined") {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      if (isLiquidLocale(stored)) return stored
    } catch {
      // Ignore storage access errors.
    }
  }
  return detectBrowserLocale()
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale)
  const dir = getLiquidDirection(locale)

  const setLocale = (next: Locale) => {
    setLocaleState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage access errors.
    }
  }

  useEffect(() => {
    document.documentElement.lang = LIQUID_LOCALE_TAG[locale]
    document.documentElement.dir = dir
  }, [locale, dir])

  const value = useMemo<LocaleState>(
    () => ({
      locale,
      dir,
      setLocale,
      t: (text: string) => translate(locale, text),
    }),
    [locale, dir]
  )

  return (
    <LiquidLocaleProvider
      locale={locale}
      onLocaleChange={setLocale}
      syncDocument
    >
      <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
    </LiquidLocaleProvider>
  )
}

export function useLocale() {
  const value = useContext(LocaleContext)
  if (!value) throw new Error("useLocale must be used within LocaleProvider")
  return value
}

export function isLocale(value: string): value is Locale {
  return isLiquidLocale(value)
}
