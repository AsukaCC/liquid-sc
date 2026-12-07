"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { XIcon } from "lucide-react"

import { useLiquidLocale } from "@/components/ui/locale"
import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

const alertVariants = cva(
  "group/alert relative grid w-full gap-0.5 rounded-xl border px-3 py-2.5 text-start text-sm has-data-[slot=alert-action]:pe-18 has-data-[slot=alert-close]:pe-9 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2.5 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "text-card-foreground",
        destructive:
          "border-destructive/25 bg-destructive/6 text-destructive *:data-[slot=alert-description]:text-destructive/90 dark:border-destructive/35 dark:bg-destructive/12",
        success:
          "border-success/25 bg-success/8 text-success *:data-[slot=alert-description]:text-success/90 dark:border-success/35 dark:bg-success/14",
        warning:
          "border-warning/30 bg-warning/10 text-warning *:data-[slot=alert-description]:text-warning/90 dark:border-warning/35 dark:bg-warning/14",
        info: "border-info/25 bg-info/8 text-info *:data-[slot=alert-description]:text-info/90 dark:border-info/35 dark:bg-info/14",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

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
  const resolvedGlass = resolveLiquidGlass(glass, {
    solidClassName: "bg-card",
    glassClassName: "rounded-xl",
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
          className="absolute end-2 top-2 inline-flex size-6 liquid-press items-center justify-center rounded-md text-current/70 transition-colors outline-none hover:bg-foreground/8 hover:text-current focus-visible:ring-2 focus-visible:ring-ring/25 dark:hover:bg-foreground/12"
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
        "font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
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
        "text-sm text-balance text-muted-foreground group-has-[>svg]/alert:col-start-2 md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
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
      className={cn("absolute end-2 top-2", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction, alertVariants }
