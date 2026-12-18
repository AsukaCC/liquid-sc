"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import { type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { toggleVariants } from "@/components/ui/toggle"
import {
  resolveLiquidGlass,
  type LiquidGlassProp,
  type LiquidGlassProps,
} from "@/lib/liquid-glass"
import { createLiquidPointerHandlers } from "@/lib/liquid-motion"

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
    glass?: LiquidGlassProp
  }
>({
  size: "default",
  variant: "default",
  spacing: 2,
  orientation: "horizontal",
})

function ToggleGroup({
  className,
  variant,
  size,
  spacing = 2,
  orientation = "horizontal",
  glass,
  style,
  children,
  ...props
}: ToggleGroupPrimitive.Props &
  VariantProps<typeof toggleVariants> &
  LiquidGlassProps & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "control",
    glassClassName: "border p-0.5 rounded-xl",
  })

  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      data-orientation={orientation}
      data-glass={resolvedGlass.dataGlass}
      orientation={orientation}
      style={(state) =>
        ({
          "--gap": spacing,
          ...(typeof style === "function" ? style(state) : style),
        }) as React.CSSProperties
      }
      className={cn(
        "group/toggle-group flex w-fit flex-row items-center gap-[--spacing(var(--gap))] rounded-lg data-[size=sm]:rounded-[min(var(--radius-md),10px)] data-vertical:flex-col data-vertical:items-stretch",
        resolvedGlass.className,
        className
      )}
      {...props}
    >
      <ToggleGroupContext.Provider
        value={{ variant, size, spacing, orientation, glass }}
      >
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  )
}

function ToggleGroupItem({
  className,
  children,
  variant = "default",
  size = "default",
  glass,
  onPointerEnter,
  onPointerMove,
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  onPointerCancel,
  onBlur,
  ...props
}: TogglePrimitive.Props &
  VariantProps<typeof toggleVariants> &
  LiquidGlassProps) {
  const context = React.useContext(ToggleGroupContext)
  const effectiveVariant = context.variant || variant
  const effectiveSize = context.size || size
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "control",
  })
  const liquidEnabled = (glass ?? context.glass) !== false && !props.disabled
  const liquidHandlers = createLiquidPointerHandlers(liquidEnabled, {
    onPointerEnter,
    onPointerMove,
    onPointerDown,
    onPointerUp,
    onPointerLeave,
    onPointerCancel,
    onBlur,
  })

  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      data-variant={effectiveVariant}
      data-size={effectiveSize}
      data-spacing={context.spacing}
      data-glass={resolvedGlass.dataGlass}
      className={cn(
        "relative shrink-0 group-data-[spacing=0]/toggle-group:rounded-none group-data-[spacing=0]/toggle-group:px-2 focus:z-10 focus-visible:z-10 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-end]:pe-1.5 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-start]:ps-1.5 aria-pressed:z-10 data-pressed:z-10 group-data-horizontal/toggle-group:data-[spacing=0]:first:rounded-s-lg group-data-vertical/toggle-group:data-[spacing=0]:first:rounded-t-lg group-data-horizontal/toggle-group:data-[spacing=0]:last:rounded-e-lg group-data-vertical/toggle-group:data-[spacing=0]:last:rounded-b-lg group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:-ms-px group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:-mt-px group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:first:ms-0 group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:first:mt-0",
        toggleVariants({
          variant: resolvedGlass.enabled ? null : effectiveVariant,
          size: effectiveSize,
        }),
        liquidEnabled ? "liquid-btn" : "motion-safe:active:scale-[0.98]",
        resolvedGlass.className,
        className
      )}
      {...props}
      {...liquidHandlers}
    >
      {children}
    </TogglePrimitive>
  )
}

export { ToggleGroup, ToggleGroupItem }
