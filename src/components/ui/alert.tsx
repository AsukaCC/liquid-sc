"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { useLiquidLocale } from "@/components/ui/locale"
import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

const alertVariants = cva(
  "group/alert relative grid w-full gap-0.5 rounded-xl border px-3 py-2.5 text-start text-sm has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pe-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2.5 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "text-card-foreground",
        destructive:
          "border-destructive/25 bg-destructive/6 text-destructive dark:border-destructive/35 dark:bg-destructive/12 *:data-[slot=alert-description]:text-destructive/90 *:[svg]:text-current",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant,
  glass,
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof alertVariants> &
  LiquidGlassProps) {
  const { messages } = useLiquidLocale()
  const resolvedGlass = resolveLiquidGlass(glass, {
    solidClassName: "bg-card",
    glassClassName: "rounded-xl border-transparent",
  })

  return (
    <div
      data-slot="alert"
      data-glass={resolvedGlass.dataGlass}
      role="alert"
      aria-label={
        ariaLabel ??
        (variant === "destructive" ? messages.toastError : undefined)
      }
      className={cn(
        alertVariants({ variant }),
        resolvedGlass.className,
        className
      )}
      {...props}
    />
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
        "text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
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
      className={cn("absolute top-2 end-2", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
