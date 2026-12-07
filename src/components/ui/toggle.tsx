"use client"

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"
import { createLiquidPointerHandlers } from "@/lib/liquid-motion"

const toggleVariants = cva(
  "group/toggle inline-flex items-center justify-center gap-1 rounded-lg border border-transparent text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow,translate,scale,filter,opacity] duration-260 ease-[var(--ease-liquid)] outline-none hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 aria-pressed:border-primary/35! aria-pressed:bg-primary/14! aria-pressed:text-link! aria-pressed:shadow-2xs data-pressed:border-primary/35! data-pressed:bg-primary/14! data-pressed:text-link! data-pressed:shadow-2xs data-[state=on]:border-primary/35! data-[state=on]:bg-primary/14! data-[state=on]:text-link! dark:aria-invalid:ring-destructive/40 dark:aria-pressed:bg-primary/22! dark:data-pressed:bg-primary/22! dark:data-[state=on]:bg-primary/22! [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border-input bg-transparent hover:bg-muted",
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
    glassClassName: "border",
  })
  const liquidEnabled = glass !== false && !props.disabled
  const liquidHandlers = createLiquidPointerHandlers(liquidEnabled, {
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
        toggleVariants({ variant, size }),
        liquidEnabled && "liquid-btn",
        resolvedGlass.className,
        className
      )}
      {...props}
      {...liquidHandlers}
    />
  )
}

export { Toggle, toggleVariants }
