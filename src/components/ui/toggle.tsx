"use client"

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"
import { createLiquidPointerHandlers } from "@/lib/liquid-motion"

const toggleVariants = cva(
  "group/toggle inline-flex items-center justify-center gap-1 rounded-lg border text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow,translate,scale,filter,opacity] duration-200 ease-[var(--ease-liquid)] outline-none hover:text-foreground focus-visible:border-ring/65 focus-visible:shadow-focus disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive/70 aria-invalid:shadow-focus-destructive aria-pressed:border-primary/35! aria-pressed:bg-[color-mix(in_oklch,var(--primary)_10%,var(--background))]! aria-pressed:text-link! data-pressed:border-primary/35! data-pressed:bg-[color-mix(in_oklch,var(--primary)_10%,var(--background))]! data-pressed:text-link! data-[state=on]:border-primary/35! data-[state=on]:bg-[color-mix(in_oklch,var(--primary)_10%,var(--background))]! data-[state=on]:text-link! motion-reduce:transition-none dark:aria-invalid:border-destructive/60 dark:aria-pressed:bg-[color-mix(in_oklch,var(--primary)_18%,var(--background))]! dark:data-pressed:bg-[color-mix(in_oklch,var(--primary)_18%,var(--background))]! dark:data-[state=on]:bg-[color-mix(in_oklch,var(--primary)_18%,var(--background))]! [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "border-transparent hover:bg-muted",
        outline: "border-input hover:bg-muted",
      },
      size: {
        default:
          "h-8 min-w-8 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2 pointer-coarse:h-10 pointer-coarse:min-w-10",
        sm: "h-7 min-w-7 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 pointer-coarse:h-9 pointer-coarse:min-w-9 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 min-w-9 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2 pointer-coarse:h-11 pointer-coarse:min-w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Toggle({
  className,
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
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "control",
  })
  const liquidEnabled = glass !== false && !props.disabled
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
      data-slot="toggle"
      data-glass={resolvedGlass.dataGlass}
      className={cn(
        toggleVariants({
          variant: resolvedGlass.enabled ? null : variant,
          size,
        }),
        liquidEnabled ? "liquid-btn" : "motion-safe:active:scale-[0.98]",
        resolvedGlass.className,
        className
      )}
      {...props}
      {...liquidHandlers}
    />
  )
}

export { Toggle, toggleVariants }
