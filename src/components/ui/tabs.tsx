"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn(
        "group/tabs flex gap-2 data-horizontal:flex-col",
        className
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list relative isolate inline-flex max-w-full w-fit items-center justify-center overflow-x-auto no-scrollbar rounded-lg p-[3px] text-muted-foreground group-data-horizontal/tabs:h-8 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none",
  {
    variants: {
      variant: {
        default: "bg-muted",
        line: "gap-1 bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function TabsIndicator({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Indicator>) {
  return (
    <TabsPrimitive.Indicator
      data-slot="tabs-indicator"
      className={cn(
        "pointer-events-none absolute top-0 left-0 z-0 liquid-tab-indicator will-change-transform",
        // Default capsule mode (glides cleanly in horizontal & vertical layouts)
        "group-data-[variant=default]/tabs-list:h-(--active-tab-height) group-data-[variant=default]/tabs-list:w-(--active-tab-width) group-data-[variant=default]/tabs-list:translate-x-(--active-tab-left) group-data-[variant=default]/tabs-list:translate-y-(--active-tab-top) group-data-[variant=default]/tabs-list:rounded-md group-data-[variant=default]/tabs-list:bg-background group-data-[variant=default]/tabs-list:shadow-sm group-data-[variant=default]/tabs-list:ring-1 group-data-[variant=default]/tabs-list:ring-black/5 dark:group-data-[variant=default]/tabs-list:bg-input/40 dark:group-data-[variant=default]/tabs-list:ring-white/12",
        // Liquid Glass luminous lens pill when TabsList has glass enabled
        "group-data-[glass]/tabs-list:group-data-[variant=default]/tabs-list:rounded-lg group-data-[glass]/tabs-list:group-data-[variant=default]/tabs-list:bg-white/84 group-data-[glass]/tabs-list:group-data-[variant=default]/tabs-list:glass-sheen group-data-[glass]/tabs-list:group-data-[variant=default]/tabs-list:shadow-[0_4px_14px_-4px_oklch(0.2_0.025_260/0.2),0_1px_2px_oklch(0.2_0.02_260/0.08)] group-data-[glass]/tabs-list:group-data-[variant=default]/tabs-list:ring-1 group-data-[glass]/tabs-list:group-data-[variant=default]/tabs-list:ring-white/75 dark:group-data-[glass]/tabs-list:group-data-[variant=default]/tabs-list:bg-white/18 dark:group-data-[glass]/tabs-list:group-data-[variant=default]/tabs-list:ring-white/25 dark:group-data-[glass]/tabs-list:group-data-[variant=default]/tabs-list:shadow-[0_6px_18px_-4px_oklch(0_0_0/0.5)]",
        // Line mode sliding indicator
        "group-data-[variant=line]/tabs-list:rounded-full group-data-[variant=line]/tabs-list:bg-foreground",
        "group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:top-auto group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:bottom-0 group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:h-0.5 group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:w-(--active-tab-width) group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:translate-x-(--active-tab-left)",
        "group-data-vertical/tabs:group-data-[variant=line]/tabs-list:right-0 group-data-vertical/tabs:group-data-[variant=line]/tabs-list:left-auto group-data-vertical/tabs:group-data-[variant=line]/tabs-list:h-(--active-tab-height) group-data-vertical/tabs:group-data-[variant=line]/tabs-list:w-0.5 group-data-vertical/tabs:group-data-[variant=line]/tabs-list:translate-y-(--active-tab-top)",
        className
      )}
      {...props}
    />
  )
}

function TabsList({
  className,
  variant = "default",
  glass,
  children,
  onPointerDown,
  ...props
}: TabsPrimitive.List.Props &
  VariantProps<typeof tabsListVariants> &
  LiquidGlassProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "control",
    glassClassName: "border rounded-xl",
  })
  const indicatorRef = React.useRef<HTMLSpanElement>(null)

  const handlePointerDown: TabsPrimitive.List.Props["onPointerDown"] = (
    event
  ) => {
    const tab = (event.target as HTMLElement | null)?.closest(
      '[data-slot="tabs-trigger"]'
    )
    if (tab && !tab.hasAttribute("data-active") && indicatorRef.current) {
      const el = indicatorRef.current
      el.setAttribute(
        "data-liquid-stretch",
        el.getAttribute("data-liquid-stretch") === "a" ? "b" : "a"
      )
    }
    onPointerDown?.(event)
  }

  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      data-glass={resolvedGlass.dataGlass}
      onPointerDown={handlePointerDown}
      className={cn(
        tabsListVariants({ variant }),
        resolvedGlass.className,
        className
      )}
      {...props}
    >
      {children}
      <TabsIndicator ref={indicatorRef} />
    </TabsPrimitive.List>
  )
}

function TabsTrigger({
  className,
  glass,
  ...props
}: TabsPrimitive.Tab.Props & LiquidGlassProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "control",
    glassClassName: "border",
  })

  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      data-glass={resolvedGlass.dataGlass}
      className={cn(
        "relative z-1 inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent bg-transparent px-2 py-0.5 text-sm font-medium whitespace-nowrap text-foreground/60 transition-[color,transform,scale,opacity] duration-220 ease-[var(--ease-liquid)] group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring motion-safe:active:scale-[0.96] disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "data-active:text-foreground dark:data-active:text-foreground",
        "group-data-[glass]/tabs-list:rounded-lg",
        resolvedGlass.className,
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn("flex-1 text-sm outline-none liquid-panel-enter", className)}
      {...props}
    />
  )
}

export {
  Tabs,
  TabsList,
  TabsIndicator,
  TabsTrigger,
  TabsContent,
  tabsListVariants,
}
