"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { XIcon } from "lucide-react"

import { useLiquidLocale } from "@/components/ui/locale"
import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

const alertVariants = cva(
  "group/alert @container/alert relative grid w-full grid-cols-[minmax(0,1fr)_auto] gap-y-1 rounded-xl p-3 text-start text-sm wrap-anywhere has-[>[data-slot=alert-close]]:pe-11 has-[>svg]:grid-cols-[auto_minmax(0,1fr)_auto] *:[svg]:col-start-1 *:[svg]:row-span-2 *:[svg]:row-start-1 *:[svg]:me-2.5 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "text-card-foreground",
        destructive: "text-card-foreground *:[svg]:text-destructive",
        success: "text-card-foreground *:[svg]:text-success",
        warning: "text-card-foreground *:[svg]:text-warning",
        info: "text-card-foreground *:[svg]:text-info",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const ALERT_SOLID_VARIANT_CLASS = {
  default: "border bg-card",
  destructive:
    "border border-destructive/25 bg-[color-mix(in_oklch,var(--destructive)_6%,var(--card))] dark:border-destructive/35 dark:bg-[color-mix(in_oklch,var(--destructive)_12%,var(--card))]",
  success:
    "border border-success/25 bg-[color-mix(in_oklch,var(--success)_7%,var(--card))] dark:border-success/35 dark:bg-[color-mix(in_oklch,var(--success)_12%,var(--card))]",
  warning:
    "border border-warning/30 bg-[color-mix(in_oklch,var(--warning)_8%,var(--card))] dark:border-warning/35 dark:bg-[color-mix(in_oklch,var(--warning)_12%,var(--card))]",
  info: "border border-info/25 bg-[color-mix(in_oklch,var(--info)_7%,var(--card))] dark:border-info/35 dark:bg-[color-mix(in_oklch,var(--info)_12%,var(--card))]",
} as const

const ALERT_GLASS_TINT_CLASS = {
  default: "",
  destructive:
    "[--glass-edge:color-mix(in_oklch,var(--destructive)_32%,transparent)]",
  success: "[--glass-edge:color-mix(in_oklch,var(--success)_32%,transparent)]",
  warning: "[--glass-edge:color-mix(in_oklch,var(--warning)_35%,transparent)]",
  info: "[--glass-edge:color-mix(in_oklch,var(--info)_32%,transparent)]",
} as const

function Alert({
  className,
  variant = "default",
  glass,
  closable = false,
  onClose,
  role,
  "aria-label": ariaLabel,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof alertVariants> &
  LiquidGlassProps & {
    /** Show a localized dismiss button in the top-end corner. */
    closable?: boolean
    /** Callback invoked when the alert is dismissed. */
    onClose?: () => void
  }) {
  const { messages } = useLiquidLocale()
  const [dismissed, setDismissed] = React.useState(false)
  const resolvedVariant = variant ?? "default"
  const resolvedGlass = resolveLiquidGlass(glass, {
    solidClassName: ALERT_SOLID_VARIANT_CLASS[resolvedVariant],
    glassClassName: cn("rounded-xl", ALERT_GLASS_TINT_CLASS[resolvedVariant]),
  })

  if (dismissed) {
    return null
  }

  const defaultAriaLabel =
    variant === "destructive"
      ? messages.toastError
      : variant === "success"
        ? messages.toastSuccess
        : variant === "warning"
          ? messages.toastWarning
          : variant === "info"
            ? messages.toastInfo
            : undefined

  const resolvedRole =
    role ??
    (variant === "destructive" || variant === "warning" ? "alert" : "status")

  return (
    <div
      data-slot="alert"
      data-variant={variant}
      data-glass={resolvedGlass.dataGlass}
      role={resolvedRole}
      aria-label={ariaLabel ?? defaultAriaLabel}
      className={cn(
        resolvedGlass.className,
        alertVariants({ variant }),
        className
      )}
      {...props}
    >
      {children}
      {closable ? (
        <button
          type="button"
          data-slot="alert-close"
          aria-label={messages.close}
          onClick={() => {
            setDismissed(true)
            onClose?.()
          }}
          className="absolute end-2 top-2 inline-flex size-7 liquid-press items-center justify-center rounded-md text-muted-foreground outline-none after:absolute after:-inset-1.5 hover:bg-foreground/8 hover:text-foreground focus-visible:shadow-focus dark:hover:bg-foreground/12 pointer-coarse:end-1.5 pointer-coarse:top-1.5 pointer-coarse:size-8"
        >
          <XIcon aria-hidden="true" className="size-3.5" />
        </button>
      ) : null}
    </div>
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "-col-start-3 font-medium [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "-col-start-3 text-sm text-balance text-muted-foreground group-data-[variant=destructive]/alert:text-foreground/80 group-data-[variant=info]/alert:text-foreground/80 group-data-[variant=success]/alert:text-foreground/80 group-data-[variant=warning]/alert:text-foreground/80 md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn(
        "-col-start-3 -col-end-1 mt-1 flex flex-wrap items-center gap-2 self-start @max-xs/alert:group-has-data-[slot=alert-close]/alert:-me-8 @xs/alert:-col-start-2 @xs/alert:row-span-2 @xs/alert:row-start-1 @xs/alert:ms-3 @xs/alert:mt-0",
        className
      )}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction, alertVariants }
