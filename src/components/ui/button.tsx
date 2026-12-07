"use client"

import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Spinner } from "@/components/ui/spinner"
import {
  isLiquidGlassVariant,
  resolveLiquidGlass,
  type LiquidGlassProps,
} from "@/lib/liquid-glass"
import { createLiquidPointerHandlers } from "@/lib/liquid-motion"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow,translate,scale,filter,opacity] duration-260 ease-[var(--ease-liquid)] outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/85",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-link underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2 pointer-coarse:h-10 pointer-coarse:px-3.5",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 pointer-coarse:h-8 pointer-coarse:px-2.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 pointer-coarse:h-9 pointer-coarse:px-3 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-3 has-data-[icon=inline-end]:pe-2.5 has-data-[icon=inline-start]:ps-2.5 pointer-coarse:h-11 pointer-coarse:px-4",
        icon: "size-8 pointer-coarse:size-10",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg pointer-coarse:size-8 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg pointer-coarse:size-9",
        "icon-lg": "size-9 pointer-coarse:size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  glass = true,
  loading = false,
  loadingText,
  spinnerPlacement = "start",
  disabled,
  children,
  onPointerMove,
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  onPointerCancel,
  onBlur,
  ...props
}: ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> &
  LiquidGlassProps & {
    /** Show an inline spinner, set `aria-busy`, and disable interaction. */
    loading?: boolean
    /** Optional replacement label rendered while `loading` is true. */
    loadingText?: React.ReactNode
    /** Position of the spinner relative to button text while `loading` is true. */
    spinnerPlacement?: "start" | "end"
  }) {
  const isExplicitVariant = isLiquidGlassVariant(glass)
  const resolvedGlass = (() => {
    if (glass === false) {
      return resolveLiquidGlass(false)
    }
    if (isExplicitVariant) {
      if (variant === "link") {
        return resolveLiquidGlass(undefined)
      }
      if (variant === "ghost") {
        return {
          enabled: true,
          variant: glass,
          dataGlass: glass,
          className:
            "hover:bg-(--glass-control-hover-fill) aria-expanded:bg-(--glass-control-hover-fill)",
        }
      }
      if (variant === "default" || variant === "destructive") {
        return resolveLiquidGlass(glass, {
          surface: "sheen",
          glassClassName:
            variant === "default"
              ? "bg-primary/85 backdrop-blur-md backdrop-saturate-180"
              : "bg-destructive/15 backdrop-blur-md backdrop-saturate-180 dark:bg-destructive/25",
        })
      }
      return resolveLiquidGlass(glass, {
        surface: "control",
        glassClassName: "border",
      })
    }
    if (variant === "outline") {
      return resolveLiquidGlass(true, { surface: "control" })
    }
    if (variant === "default" || variant === "secondary") {
      return resolveLiquidGlass(true, { surface: "sheen" })
    }
    return resolveLiquidGlass(undefined)
  })()

  const isDisabled = Boolean(disabled || loading)
  const isIconSize = typeof size === "string" && size.startsWith("icon")
  const liquidEnabled = glass !== false && variant !== "link" && !isDisabled
  const liquidHandlers = createLiquidPointerHandlers(liquidEnabled, {
    onPointerMove,
    onPointerDown,
    onPointerUp,
    onPointerLeave,
    onPointerCancel,
    onBlur,
  })

  const content = loading ? (
    isIconSize ? (
      <Spinner />
    ) : (
      <>
        {spinnerPlacement === "start" && <Spinner />}
        {loadingText ?? children}
        {spinnerPlacement === "end" && <Spinner />}
      </>
    )
  ) : (
    children
  )

  return (
    <ButtonPrimitive
      data-slot="button"
      data-glass={resolvedGlass.dataGlass}
      data-loading={loading ? "" : undefined}
      aria-busy={loading || undefined}
      disabled={isDisabled}
      className={cn(
        buttonVariants({ variant, size }),
        liquidEnabled && "liquid-btn",
        resolvedGlass.className,
        className
      )}
      {...props}
      {...liquidHandlers}
    >
      {content}
    </ButtonPrimitive>
  )
}

export { Button, buttonVariants }
