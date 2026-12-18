"use client"

import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { XIcon } from "lucide-react"

import { useLiquidLocale } from "@/components/ui/locale"
import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

const badgeVariants = cva(
  "group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 rounded-4xl border font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow,scale] duration-150 ease-[var(--ease-liquid)] focus-visible:border-ring/65 focus-visible:shadow-focus aria-invalid:border-destructive/70 aria-invalid:shadow-focus-destructive motion-reduce:transition-none motion-safe:[&:is(a,button)]:active:scale-95 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground [&:is(a,button)]:hover:bg-(--primary-hover) [&:is(a,button)]:active:bg-(--primary-pressed)",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground [&:is(a,button)]:hover:bg-muted",
        destructive:
          "border-transparent bg-[color-mix(in_oklch,var(--destructive)_10%,var(--background))] text-destructive [&:is(a,button)]:hover:bg-[color-mix(in_oklch,var(--destructive)_16%,var(--background))]",
        success:
          "border-transparent bg-[color-mix(in_oklch,var(--success)_10%,var(--background))] text-success [&:is(a,button)]:hover:bg-[color-mix(in_oklch,var(--success)_16%,var(--background))]",
        warning:
          "border-transparent bg-[color-mix(in_oklch,var(--warning)_10%,var(--background))] text-warning [&:is(a,button)]:hover:bg-[color-mix(in_oklch,var(--warning)_16%,var(--background))]",
        info: "border-transparent bg-[color-mix(in_oklch,var(--info)_10%,var(--background))] text-info [&:is(a,button)]:hover:bg-[color-mix(in_oklch,var(--info)_16%,var(--background))]",
        outline:
          "border-border text-foreground [&:is(a,button)]:hover:bg-muted [&:is(a,button)]:hover:text-muted-foreground",
        ghost:
          "border-transparent hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
        link: "border-transparent text-link underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-4.5 px-1.5 py-0 text-[11px] has-data-[icon=inline-end]:pe-1 has-data-[icon=inline-start]:ps-1",
        default:
          "h-5 px-2 py-0.5 text-xs has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5",
        lg: "h-6 px-2.5 py-0.5 text-xs has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  size = "default",
  dot = false,
  closable = false,
  onClose,
  glass,
  render,
  children,
  ...props
}: useRender.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> &
  LiquidGlassProps & {
    /** Render a compact status dot before the badge label. */
    dot?: boolean
    /** Render a localized remove button inside the badge. */
    closable?: boolean
    /** Callback invoked when the badge remove button is clicked. */
    onClose?: () => void
  }) {
  const { messages } = useLiquidLocale()
  const isTinted =
    variant === "default" ||
    variant === "destructive" ||
    variant === "success" ||
    variant === "warning" ||
    variant === "info"
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: isTinted ? "sheen" : "control",
    glassClassName: isTinted ? undefined : "text-foreground",
  })
  const isGlassControl = resolvedGlass.enabled && !isTinted

  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(
          badgeVariants({ variant: isGlassControl ? null : variant, size }),
          closable && "pe-1",
          resolvedGlass.className,
          className
        ),
        children: (
          <>
            {dot ? (
              <span
                aria-hidden="true"
                data-slot="badge-dot"
                className="size-1.5 shrink-0 rounded-full bg-current"
              />
            ) : null}
            {children}
            {closable ? (
              <button
                type="button"
                data-slot="badge-close"
                aria-label={messages.remove}
                onClick={(event) => {
                  event.stopPropagation()
                  onClose?.()
                }}
                className="relative inline-flex size-3.5 shrink-0 liquid-press items-center justify-center rounded-full opacity-75 outline-none after:absolute after:-inset-2.5 hover:bg-current/15 hover:opacity-100 focus-visible:opacity-100 focus-visible:shadow-focus"
              >
                <XIcon aria-hidden="true" className="size-2.5" />
              </button>
            ) : null}
          </>
        ),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
      size,
      glass: resolvedGlass.dataGlass,
    },
  })
}

export { Badge, badgeVariants }
