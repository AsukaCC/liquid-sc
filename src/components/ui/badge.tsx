"use client"

import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { XIcon } from "lucide-react"

import { useLiquidLocale } from "@/components/ui/locale"
import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

const badgeVariants = cva(
  "group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent font-medium whitespace-nowrap transition-all focus-visible:border-ring/65 focus-visible:shadow-focus aria-invalid:border-destructive/70 aria-invalid:shadow-focus-destructive [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground [a,button]:hover:bg-primary/85",
        secondary:
          "bg-secondary text-secondary-foreground [a,button]:hover:bg-secondary/80",
        destructive:
          "bg-destructive/10 text-destructive dark:bg-destructive/20 [a,button]:hover:bg-destructive/20",
        success:
          "bg-success/12 text-success dark:bg-success/20 [a,button]:hover:bg-success/20",
        warning:
          "bg-warning/15 text-warning dark:bg-warning/20 [a,button]:hover:bg-warning/25",
        info: "bg-info/12 text-info dark:bg-info/20 [a,button]:hover:bg-info/20",
        outline:
          "border-border text-foreground [a,button]:hover:bg-muted [a,button]:hover:text-muted-foreground",
        ghost:
          "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
        link: "text-link underline-offset-4 hover:underline",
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
    glassClassName: isTinted
      ? variant === "default"
        ? "supports-backdrop-filter:bg-primary/85 supports-backdrop-filter:backdrop-blur-md supports-backdrop-filter:backdrop-saturate-180"
        : "supports-backdrop-filter:backdrop-blur-md supports-backdrop-filter:backdrop-saturate-180"
      : "border text-foreground",
  })

  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(
          badgeVariants({ variant, size }),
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
                className="inline-flex size-3.5 shrink-0 items-center justify-center rounded-full opacity-70 transition-opacity outline-none hover:bg-current/15 hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-1 focus-visible:ring-ring"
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
