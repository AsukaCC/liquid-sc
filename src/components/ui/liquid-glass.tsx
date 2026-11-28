"use client"

import * as React from "react"
import { cn } from "cn"

import type { LiquidGlassMode } from "@/lib/liquid-glass"

const LIQUID_GLASS_MODES: LiquidGlassMode[] = [
  "auto",
  "off",
  "regular",
  "clear",
  "thick",
]

function isLiquidGlassMode(value: string | null): value is LiquidGlassMode {
  return value !== null && LIQUID_GLASS_MODES.includes(value as LiquidGlassMode)
}

type LiquidGlassContextValue = {
  mode: LiquidGlassMode
  setMode: (mode: LiquidGlassMode) => void
  enabled: boolean
  setEnabled: (enabled: boolean) => void
  toggle: () => void
}

const LiquidGlassContext = React.createContext<
  LiquidGlassContextValue | undefined
>(undefined)

type LiquidGlassProviderProps = {
  children: React.ReactNode
  /** Controlled global liquid glass mode. */
  mode?: LiquidGlassMode
  /** Initial mode when uncontrolled. Defaults to `"auto"`. */
  defaultMode?: LiquidGlassMode
  /** Callback invoked when the mode changes. */
  onModeChange?: (mode: LiquidGlassMode) => void
  /** Optional localStorage key to persist the user's preference. */
  storageKey?: string
  /**
   * Where to apply the `data-liquid-glass` attribute.
   * - `"document"` (default): applies to `<html>` so portals (Dialog, Popover, Menu, Toast) inherit it.
   * - `"local"`: applies to a wrapper element around `children`.
   */
  scope?: "document" | "local"
  className?: string
}

function LiquidGlassProvider({
  children,
  mode: controlledMode,
  defaultMode = "auto",
  onModeChange,
  storageKey,
  scope = "document",
  className,
}: LiquidGlassProviderProps) {
  const [uncontrolledMode, setUncontrolledMode] =
    React.useState<LiquidGlassMode>(() => {
      if (storageKey && typeof window !== "undefined") {
        try {
          const stored = window.localStorage.getItem(storageKey)
          if (isLiquidGlassMode(stored)) {
            return stored
          }
        } catch {
          // Ignore storage access errors in restricted environments.
        }
      }
      return defaultMode
    })

  const lastActiveModeRef = React.useRef<Exclude<LiquidGlassMode, "off">>(
    defaultMode === "off" ? "auto" : defaultMode
  )

  const mode = controlledMode ?? uncontrolledMode

  React.useEffect(() => {
    if (mode !== "off") {
      lastActiveModeRef.current = mode
    }
  }, [mode])

  const setMode = React.useCallback(
    (nextMode: LiquidGlassMode) => {
      if (nextMode !== "off") {
        lastActiveModeRef.current = nextMode
      }
      if (controlledMode === undefined) {
        setUncontrolledMode(nextMode)
      }
      if (storageKey && typeof window !== "undefined") {
        try {
          window.localStorage.setItem(storageKey, nextMode)
        } catch {
          // Ignore storage access errors in restricted environments.
        }
      }
      onModeChange?.(nextMode)
    },
    [controlledMode, onModeChange, storageKey]
  )

  const enabled = mode !== "off"

  const setEnabled = React.useCallback(
    (nextEnabled: boolean) => {
      setMode(nextEnabled ? lastActiveModeRef.current : "off")
    },
    [setMode]
  )

  const toggle = React.useCallback(() => {
    setMode(mode === "off" ? lastActiveModeRef.current : "off")
  }, [mode, setMode])

  React.useEffect(() => {
    if (scope !== "document" || typeof document === "undefined") {
      return undefined
    }

    const root = document.documentElement
    const previous = root.getAttribute("data-liquid-glass")

    if (mode === "auto") {
      root.removeAttribute("data-liquid-glass")
    } else {
      root.setAttribute("data-liquid-glass", mode)
    }

    return () => {
      if (previous === null) {
        root.removeAttribute("data-liquid-glass")
      } else {
        root.setAttribute("data-liquid-glass", previous)
      }
    }
  }, [mode, scope])

  const value = React.useMemo<LiquidGlassContextValue>(
    () => ({
      mode,
      setMode,
      enabled,
      setEnabled,
      toggle,
    }),
    [mode, setMode, enabled, setEnabled, toggle]
  )

  if (scope === "local") {
    return (
      <LiquidGlassContext.Provider value={value}>
        <div
          data-slot="liquid-glass-provider"
          data-liquid-glass={mode === "auto" ? undefined : mode}
          className={cn("contents", className)}
        >
          {children}
        </div>
      </LiquidGlassContext.Provider>
    )
  }

  return (
    <LiquidGlassContext.Provider value={value}>
      {children}
    </LiquidGlassContext.Provider>
  )
}

function useLiquidGlass(): LiquidGlassContextValue {
  const context = React.useContext(LiquidGlassContext)
  if (context === undefined) {
    throw new Error(
      "useLiquidGlass must be used within a LiquidGlassProvider"
    )
  }
  return context
}

export {
  LiquidGlassProvider,
  useLiquidGlass,
  type LiquidGlassContextValue,
  type LiquidGlassProviderProps,
}
