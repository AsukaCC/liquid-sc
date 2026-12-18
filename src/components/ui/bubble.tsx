"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { useLiquidLocale } from "@/components/ui/locale"
import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

function BubbleGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="bubble-group"
      className={cn("flex min-w-0 flex-col gap-2", className)}
      {...props}
    />
  )
}

const bubbleVariants = cva(
  "group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col gap-1 group-data-[align=end]/message:self-end data-[align=end]:self-end data-[variant=ghost]:max-w-full",
  {
    variants: {
      variant: {
        default:
          "*:data-[slot=bubble-content]:not-data-[glass=regular]:not-data-[glass=clear]:not-data-[glass=thick]:bg-primary *:data-[slot=bubble-content]:not-data-[glass=regular]:not-data-[glass=clear]:not-data-[glass=thick]:glass-sheen *:data-[slot=bubble-content]:not-data-[glass=regular]:not-data-[glass=clear]:not-data-[glass=thick]:text-primary-foreground [&>[data-slot=bubble-content]:not([data-glass=regular]):not([data-glass=clear]):not([data-glass=thick]):is(button,a):hover]:bg-(--primary-hover)",
        secondary:
          "*:data-[slot=bubble-content]:not-data-[glass=regular]:not-data-[glass=clear]:not-data-[glass=thick]:bg-secondary *:data-[slot=bubble-content]:not-data-[glass=regular]:not-data-[glass=clear]:not-data-[glass=thick]:text-secondary-foreground [&>[data-slot=bubble-content]:not([data-glass=regular]):not([data-glass=clear]):not([data-glass=thick]):is(button,a):hover]:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
        muted:
          "*:data-[slot=bubble-content]:not-data-[glass=regular]:not-data-[glass=clear]:not-data-[glass=thick]:bg-muted [&>[data-slot=bubble-content]:not([data-glass=regular]):not([data-glass=clear]):not([data-glass=thick]):is(button,a):hover]:bg-[color-mix(in_oklch,var(--muted),var(--foreground)_5%)]",
        tinted:
          "*:data-[slot=bubble-content]:text-foreground *:data-[slot=bubble-content]:not-data-[glass=regular]:not-data-[glass=clear]:not-data-[glass=thick]:bg-[oklch(from_var(--primary)_0.93_calc(c*0.4)_h)] dark:*:data-[slot=bubble-content]:not-data-[glass=regular]:not-data-[glass=clear]:not-data-[glass=thick]:bg-[oklch(from_var(--primary)_0.3_calc(c*0.4)_h)] [&>[data-slot=bubble-content]:not([data-glass=regular]):not([data-glass=clear]):not([data-glass=thick]):is(button,a):hover]:bg-[oklch(from_var(--primary)_0.88_calc(c*0.5)_h)] dark:[&>[data-slot=bubble-content]:not([data-glass=regular]):not([data-glass=clear]):not([data-glass=thick]):is(button,a):hover]:bg-[oklch(from_var(--primary)_0.35_calc(c*0.5)_h)]",
        outline:
          "*:data-[slot=bubble-content]:border-border *:data-[slot=bubble-content]:not-data-[glass=regular]:not-data-[glass=clear]:not-data-[glass=thick]:bg-background [&>[data-slot=bubble-content]:not([data-glass=regular]):not([data-glass=clear]):not([data-glass=thick]):is(button,a):hover]:bg-muted [&>[data-slot=bubble-content]:not([data-glass=regular]):not([data-glass=clear]):not([data-glass=thick]):is(button,a):hover]:text-foreground dark:[&>[data-slot=bubble-content]:not([data-glass=regular]):not([data-glass=clear]):not([data-glass=thick]):is(button,a):hover]:bg-input/30",
        ghost:
          "border-none *:data-[slot=bubble-content]:not-data-[glass=regular]:not-data-[glass=clear]:not-data-[glass=thick]:rounded-none *:data-[slot=bubble-content]:not-data-[glass=regular]:not-data-[glass=clear]:not-data-[glass=thick]:bg-transparent *:data-[slot=bubble-content]:not-data-[glass=regular]:not-data-[glass=clear]:not-data-[glass=thick]:p-0 [&>[data-slot=bubble-content]:not([data-glass=regular]):not([data-glass=clear]):not([data-glass=thick]):is(button,a):hover]:bg-muted [&>[data-slot=bubble-content]:not([data-glass=regular]):not([data-glass=clear]):not([data-glass=thick]):is(button,a):hover]:text-foreground dark:[&>[data-slot=bubble-content]:not([data-glass=regular]):not([data-glass=clear]):not([data-glass=thick]):is(button,a):hover]:bg-muted/50",
        destructive:
          "*:data-[slot=bubble-content]:text-destructive *:data-[slot=bubble-content]:not-data-[glass=regular]:not-data-[glass=clear]:not-data-[glass=thick]:bg-destructive/10 dark:*:data-[slot=bubble-content]:not-data-[glass=regular]:not-data-[glass=clear]:not-data-[glass=thick]:bg-destructive/20 [&>[data-slot=bubble-content]:not([data-glass=regular]):not([data-glass=clear]):not([data-glass=thick]):is(button,a):hover]:bg-destructive/20 dark:[&>[data-slot=bubble-content]:not([data-glass=regular]):not([data-glass=clear]):not([data-glass=thick]):is(button,a):hover]:bg-destructive/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Bubble({
  variant = "default",
  align = "start",
  className,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof bubbleVariants> & {
    align?: "start" | "end"
  }) {
  return (
    <div
      data-slot="bubble"
      data-variant={variant}
      data-align={align}
      className={cn(bubbleVariants({ variant }), className)}
      {...props}
    />
  )
}

function BubbleContent({
  className,
  glass,
  render,
  ...props
}: useRender.ComponentProps<"div"> & LiquidGlassProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    glassClassName: "border-transparent text-popover-foreground",
  })

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "w-fit max-w-full min-w-0 overflow-hidden rounded-xl border border-transparent px-3 py-2 text-sm leading-relaxed wrap-break-word group-data-[align=end]/bubble:self-end [button]:text-start [button,a]:transition-[color,background-color,border-color,box-shadow,scale] [button,a]:duration-150 [button,a]:ease-[var(--ease-liquid)] [button,a]:outline-none [button,a]:focus-visible:border-ring/65 [button,a]:focus-visible:shadow-focus motion-safe:[button,a]:active:scale-[0.99] motion-reduce:[button,a]:transition-none",
          resolvedGlass.className,
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "bubble-content",
      glass: resolvedGlass.dataGlass,
    },
  })
}

const bubbleReactionsVariants = cva(
  "absolute z-10 flex w-fit shrink-0 liquid-pop items-center justify-center gap-1 rounded-full px-1.5 py-0.5 text-sm has-[button]:p-0",
  {
    variants: {
      side: {
        top: "top-0 -translate-y-3/4",
        bottom: "bottom-0 translate-y-3/4",
      },
      align: {
        start: "start-3",
        end: "end-3",
      },
    },
    defaultVariants: {
      side: "bottom",
      align: "end",
    },
  }
)

function BubbleReactions({
  side = "bottom",
  align = "end",
  glass,
  className,
  ...props
}: React.ComponentProps<"div"> &
  LiquidGlassProps & {
    align?: "start" | "end"
    side?: "top" | "bottom"
  }) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "control",
    solidClassName: "bg-muted ring-2 ring-background",
    glassClassName: "border",
  })

  return (
    <div
      data-slot="bubble-reactions"
      data-align={align}
      data-side={side}
      data-glass={resolvedGlass.dataGlass}
      className={cn(
        bubbleReactionsVariants({ side, align }),
        resolvedGlass.className,
        className
      )}
      {...props}
    />
  )
}

function BubbleTyping({
  className,
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<"div">) {
  const { messages } = useLiquidLocale()

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={ariaLabel ?? messages.typing}
      data-slot="bubble-typing"
      className={cn("inline-flex h-5 items-center gap-1 px-0.5", className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className="size-1.5 liquid-typing-dot rounded-full bg-current [animation-delay:0ms]"
      />
      <span
        aria-hidden="true"
        className="size-1.5 liquid-typing-dot rounded-full bg-current [animation-delay:160ms]"
      />
      <span
        aria-hidden="true"
        className="size-1.5 liquid-typing-dot rounded-full bg-current [animation-delay:320ms]"
      />
    </div>
  )
}

export {
  BubbleGroup,
  Bubble,
  BubbleContent,
  BubbleReactions,
  BubbleTyping,
  bubbleVariants,
  bubbleReactionsVariants,
}
