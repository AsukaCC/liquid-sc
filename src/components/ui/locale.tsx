"use client"

import * as React from "react"
import { DirectionProvider } from "@base-ui/react/direction-provider"

import {
  detectBrowserLocale,
  getLiquidDirection,
  isLiquidLocale,
  LIQUID_LOCALE_TAG,
  LIQUID_MESSAGES,
  resolveLiquidMessages,
  type LiquidDirection,
  type LiquidLocale,
  type LiquidMessages,
} from "@/lib/locale"

type LiquidLocaleContextValue = {
  locale: LiquidLocale
  dir: LiquidDirection
  setLocale: (locale: LiquidLocale) => void
  messages: LiquidMessages
}

const DEFAULT_CONTEXT: LiquidLocaleContextValue = {
  locale: "en",
  dir: "ltr",
  setLocale: () => {},
  messages: LIQUID_MESSAGES.en,
}

const LiquidLocaleContext =
  React.createContext<LiquidLocaleContextValue>(DEFAULT_CONTEXT)

type LiquidLocaleProviderProps = {
  children: React.ReactNode
  /** Controlled active locale. */
  locale?: LiquidLocale
  /** Initial locale when uncontrolled. Pass `"auto"` (default) to match browser languages. */
  defaultLocale?: LiquidLocale | "auto"
  /** Callback invoked when the locale changes. */
  onLocaleChange?: (locale: LiquidLocale) => void
  /** Optional partial message overrides merged over the active locale dictionary. */
  messages?: Partial<LiquidMessages>
  /** Optional localStorage key to persist the locale choice. */
  storageKey?: string
  /** Sync `lang` and `dir` attributes onto `document.documentElement`. */
  syncDocument?: boolean
}

function LiquidLocaleProvider({
  children,
  locale: controlledLocale,
  defaultLocale = "auto",
  onLocaleChange,
  messages: messageOverrides,
  storageKey,
  syncDocument = false,
}: LiquidLocaleProviderProps) {
  const [uncontrolledLocale, setUncontrolledLocale] =
    React.useState<LiquidLocale>(() => {
      if (storageKey && typeof window !== "undefined") {
        try {
          const stored = window.localStorage.getItem(storageKey)
          if (isLiquidLocale(stored)) {
            return stored
          }
        } catch {
          // Ignore storage errors in restricted environments.
        }
      }
      if (defaultLocale === "auto") {
        return detectBrowserLocale()
      }
      return defaultLocale
    })

  const locale = controlledLocale ?? uncontrolledLocale
  const dir = getLiquidDirection(locale)

  React.useEffect(() => {
    if (!syncDocument || typeof document === "undefined") return
    document.documentElement.lang = LIQUID_LOCALE_TAG[locale]
    document.documentElement.dir = dir
  }, [locale, dir, syncDocument])

  const setLocale = React.useCallback(
    (nextLocale: LiquidLocale) => {
      if (controlledLocale === undefined) {
        setUncontrolledLocale(nextLocale)
      }
      if (storageKey && typeof window !== "undefined") {
        try {
          window.localStorage.setItem(storageKey, nextLocale)
        } catch {
          // Ignore storage errors in restricted environments.
        }
      }
      onLocaleChange?.(nextLocale)
    },
    [controlledLocale, onLocaleChange, storageKey]
  )

  const messages = React.useMemo(
    () => resolveLiquidMessages(locale, messageOverrides),
    [locale, messageOverrides]
  )

  const value = React.useMemo<LiquidLocaleContextValue>(
    () => ({
      locale,
      dir,
      setLocale,
      messages,
    }),
    [locale, dir, setLocale, messages]
  )

  return (
    <DirectionProvider direction={dir}>
      <LiquidLocaleContext.Provider value={value}>
        {children}
      </LiquidLocaleContext.Provider>
    </DirectionProvider>
  )
}

function useLiquidLocale(): LiquidLocaleContextValue {
  return React.useContext(LiquidLocaleContext)
}

export {
  LiquidLocaleProvider,
  useLiquidLocale,
  type LiquidLocaleContextValue,
  type LiquidLocaleProviderProps,
}
