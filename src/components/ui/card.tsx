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
      "bg-card ring-1 ring-foreground/10 dark:shadow-[inset_0_1px_0_0_oklch(1_0_0/0.06)]",
  })

  return (
    <div
      data-slot="card"
      data-size={size}
      data-interactive={interactive ? "" : undefined}
      data-glass={resolvedGlass.dataGlass}
      className={cn(
        "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl py-(--card-spacing) text-sm text-card-foreground transition-[background-color,border-color,box-shadow,backdrop-filter] duration-250 ease-[var(--ease-liquid)] [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] motion-reduce:transition-none *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl",
        interactive &&
          "liquid-hover-lift cursor-pointer outline-none hover:ring-foreground/20 focus-visible:shadow-focus",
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
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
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
        "font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm",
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
      className={cn("text-sm text-muted-foreground", className)}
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
        "flex items-center rounded-b-xl border-t bg-muted/50 p-(--card-spacing) group-data-[glass]/card:bg-muted/25 group-data-[glass=off]/card:bg-muted/50",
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
