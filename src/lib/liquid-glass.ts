import { cn } from "cn"

export type LiquidGlassVariant = "regular" | "clear" | "thick"

export type LiquidGlassProp = boolean | LiquidGlassVariant

export type LiquidGlassMode = "auto" | "off" | LiquidGlassVariant

export type LiquidGlassSurface =
  | "surface"
  | "control"
  | "sheen"
  | "input"
  | "bar"

export interface LiquidGlassProps {
  /**
   * Toggle or configure the Apple Liquid Glass material.
   * - `true`: enable with the component's default optical density
   * - `false`: disable glass and render an opaque solid surface
   * - `"regular" | "clear" | "thick"`: enable with a specific optical density
   */
  glass?: LiquidGlassProp
}

export interface ResolveLiquidGlassOptions {
  /** Glass utility role matching the component's visual surface. */
  surface?: LiquidGlassSurface
  /** Default optical density when `glass` is `true` or enabled by default. */
  defaultVariant?: LiquidGlassVariant
  /** Whether the component enables glass by default when `glass` is omitted. */
  defaultGlass?: boolean
  /** Fallback classes applied when glass is inactive or explicitly disabled. */
  solidClassName?: string
  /** Extra classes applied only when glass is active. */
  glassClassName?: string
}

export interface ResolvedLiquidGlass {
  enabled: boolean
  variant: LiquidGlassVariant | undefined
  dataGlass: LiquidGlassVariant | "off" | undefined
  className: string
}

const SURFACE_CLASS: Record<LiquidGlassSurface, string> = {
  surface: "glass",
  control: "glass-control",
  sheen: "glass-sheen",
  input: "glass-input",
  bar: "glass-bar",
}

const VARIANT_CLASS: Record<LiquidGlassVariant, string> = {
  regular: "glass-regular",
  clear: "glass-clear",
  thick: "glass-thick",
}

export function isLiquidGlassVariant(
  value: LiquidGlassProp | undefined
): value is LiquidGlassVariant {
  return value === "regular" || value === "clear" || value === "thick"
}

export function resolveLiquidGlass(
  glass: LiquidGlassProp | undefined,
  {
    surface = "surface",
    defaultVariant = "regular",
    defaultGlass = false,
    solidClassName,
    glassClassName,
  }: ResolveLiquidGlassOptions = {}
): ResolvedLiquidGlass {
  if (glass === false) {
    return {
      enabled: false,
      variant: undefined,
      dataGlass: "off",
      className: solidClassName ?? "",
    }
  }

  const enabled = glass !== undefined ? Boolean(glass) : defaultGlass

  if (!enabled) {
    return {
      enabled: false,
      variant: undefined,
      dataGlass: undefined,
      className: solidClassName ?? "",
    }
  }

  const explicitVariant = isLiquidGlassVariant(glass) ? glass : undefined
  const variant = explicitVariant ?? defaultVariant
  const variantClass =
    explicitVariant !== undefined
      ? VARIANT_CLASS[explicitVariant]
      : variant !== "regular"
        ? VARIANT_CLASS[variant]
        : undefined

  return {
    enabled: true,
    variant,
    dataGlass: variant,
    className: cn(SURFACE_CLASS[surface], variantClass, glassClassName),
  }
}

export function liquidGlassClassName(
  glass: LiquidGlassProp | undefined,
  options?: ResolveLiquidGlassOptions
): string {
  return resolveLiquidGlass(glass, options).className
}
