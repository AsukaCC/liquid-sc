import * as React from "react"
import { cn } from "cn"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

function Card({
  className,
  size = "default",
  interactive = false,
  glass,
  ...props
}: React.ComponentProps<"div"> &
  LiquidGlassProps & {
    size?: "default" | "sm"
    /** Enable subtle hover lift & focus feedback for clickable cards. */
    interactive?: boolean
  }) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    solidClassName:
      "bg-card ring-1 ring-foreground/10 dark:shadow-[inset_0_1px_0_0_var(--glass-rim-side)]",
  })

  return (
    <div
      data-slot="card"
      data-size={size}
      data-interactive={interactive ? "" : undefined}
      data-glass={resolvedGlass.dataGlass}
      className={cn(
        "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl py-(--card-spacing) text-sm text-card-foreground transition-[transform,background-color,border-color,box-shadow,backdrop-filter,filter] duration-250 ease-[var(--ease-liquid)] [--card-spacing:--spacing(4)] has-[>[data-slot=card-footer]:last-child]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] motion-reduce:transition-none *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl",
        interactive &&
          (resolvedGlass.enabled
            ? "liquid-hover-lift cursor-pointer outline-none hover:brightness-[1.02] focus-visible:shadow-focus"
            : "liquid-hover-lift cursor-pointer outline-none hover:shadow-md hover:ring-foreground/20 focus-visible:shadow-focus"),
        resolvedGlass.className,
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-x-3 gap-y-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[minmax(0,1fr)_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "font-heading text-base leading-snug font-medium wrap-anywhere group-data-[size=sm]/card:text-sm",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm wrap-anywhere text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-(--card-spacing)", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center gap-2 rounded-b-xl border-t bg-muted/50 p-(--card-spacing) group-data-[glass]/card:bg-muted/25 group-data-[glass=off]/card:bg-muted/50",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
