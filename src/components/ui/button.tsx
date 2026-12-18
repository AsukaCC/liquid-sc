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
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border bg-clip-padding text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow,translate,scale,filter,opacity] duration-200 ease-[var(--ease-liquid)] outline-none select-none focus-visible:border-ring/65 focus-visible:shadow-focus disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive/70 aria-invalid:shadow-focus-destructive motion-reduce:transition-none dark:aria-invalid:border-destructive/60 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-(--primary-hover) active:bg-(--primary-pressed)",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] active:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_9%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "border-transparent hover:bg-muted hover:text-foreground active:bg-muted/80 aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "border-destructive/20 bg-[color-mix(in_oklch,var(--destructive)_8%,var(--background))] text-destructive hover:bg-[color-mix(in_oklch,var(--destructive)_12%,var(--background))] focus-visible:border-destructive/60 focus-visible:shadow-focus-destructive active:bg-[color-mix(in_oklch,var(--destructive)_16%,var(--background))]",
        link: "border-transparent text-link underline-offset-4 hover:underline",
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
  onPointerEnter,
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
  const explicit = isLiquidGlassVariant(glass)
  const isControl =
    glass !== false &&
    (variant === "outline" || (explicit && variant === "secondary"))
  const hasSheen =
    variant === "default" ||
    variant === "secondary" ||
    (explicit && variant === "destructive")
  const resolvedGlass = resolveLiquidGlass(
    isControl || hasSheen || glass === false ? glass : undefined,
    {
      surface: isControl ? "control" : "sheen",
      glassClassName: isControl ? "text-foreground" : undefined,
    }
  )

  const isDisabled = Boolean(disabled || loading)
  const isIconSize = typeof size === "string" && size.startsWith("icon")
  const liquidEnabled = glass !== false && variant !== "link" && !isDisabled
  const liquidHandlers = createLiquidPointerHandlers(liquidEnabled, {
    onPointerEnter,
    onPointerMove,
    onPointerDown,
    onPointerUp,
    onPointerLeave,
    onPointerCancel,
    onBlur,
  })

  const content = loading ? (
    isIconSize ? (
      <Spinner aria-hidden="true" />
    ) : (
      <>
        {spinnerPlacement === "start" && <Spinner aria-hidden="true" />}
        {loadingText ?? children}
        {spinnerPlacement === "end" && <Spinner aria-hidden="true" />}
      </>
    )
  ) : (
    children
  )

  return (
    <ButtonPrimitive
      data-slot="button"
      data-glass={
        explicit && variant === "ghost" ? glass : resolvedGlass.dataGlass
      }
      data-loading={loading ? "" : undefined}
      aria-busy={loading || undefined}
      disabled={isDisabled}
      focusableWhenDisabled={loading || undefined}
      className={cn(
        // Let the glass fill own every state, including dark mode.
        buttonVariants({ variant: isControl ? null : variant, size }),
        liquidEnabled
          ? "liquid-btn"
          : variant !== "link" && "motion-safe:active:scale-[0.98]",
        resolvedGlass.className,
        explicit && variant === "ghost" && "glass-ghost",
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
