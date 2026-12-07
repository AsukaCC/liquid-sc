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
      orientation={orientation}
      className={cn(
        "group/tabs flex gap-2 data-horizontal:flex-col",
        className
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list relative isolate no-scrollbar inline-flex w-fit max-w-full items-center justify-center overflow-x-auto rounded-lg p-[3px] text-muted-foreground group-data-horizontal/tabs:h-8 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none group-data-horizontal/tabs:pointer-coarse:h-10",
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
        // Default capsule mode (concentric inner radius: R_outer - 3px padding; raised pill in both light & dark)
        "group-data-[variant=default]/tabs-list:h-(--active-tab-height) group-data-[variant=default]/tabs-list:w-(--active-tab-width) group-data-[variant=default]/tabs-list:translate-x-(--active-tab-left) group-data-[variant=default]/tabs-list:translate-y-(--active-tab-top) group-data-[variant=default]/tabs-list:rounded-[calc(var(--radius-lg)-3px)] group-data-[variant=default]/tabs-list:bg-card group-data-[variant=default]/tabs-list:shadow-xs group-data-[variant=default]/tabs-list:ring-1 group-data-[variant=default]/tabs-list:ring-foreground/8 dark:group-data-[variant=default]/tabs-list:bg-white/[0.16] dark:group-data-[variant=default]/tabs-list:ring-white/15",
        // Liquid Glass luminous lens pill when TabsList has glass enabled
        "group-data-[glass]/tabs-list:group-data-[variant=default]/tabs-list:rounded-[calc(var(--radius-xl)-3px)] group-data-[glass]/tabs-list:group-data-[variant=default]/tabs-list:bg-(--glass-tab-pill-fill) group-data-[glass]/tabs-list:group-data-[variant=default]/tabs-list:glass-sheen group-data-[glass]/tabs-list:group-data-[variant=default]/tabs-list:shadow-(--glass-tab-pill-shadow) group-data-[glass]/tabs-list:group-data-[variant=default]/tabs-list:ring-1 group-data-[glass]/tabs-list:group-data-[variant=default]/tabs-list:ring-(--glass-tab-pill-ring)",
        // Line mode sliding indicator
        "group-data-[variant=line]/tabs-list:rounded-full group-data-[variant=line]/tabs-list:bg-foreground",
        "group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:top-auto group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:bottom-0 group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:h-0.5 group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:w-(--active-tab-width) group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:translate-x-(--active-tab-left)",
        "group-data-vertical/tabs:group-data-[variant=line]/tabs-list:start-auto group-data-vertical/tabs:group-data-[variant=line]/tabs-list:end-0 group-data-vertical/tabs:group-data-[variant=line]/tabs-list:h-(--active-tab-height) group-data-vertical/tabs:group-data-[variant=line]/tabs-list:w-0.5 group-data-vertical/tabs:group-data-[variant=line]/tabs-list:translate-y-(--active-tab-top)",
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
  const resolvedGlass = resolveLiquidGlass(
    variant === "line" ? undefined : glass,
    {
      surface: "control",
      glassClassName: "border rounded-xl",
    }
  )
  const indicatorRef = React.useRef<HTMLSpanElement>(null)

  const handlePointerDown: TabsPrimitive.List.Props["onPointerDown"] = (
    event
  ) => {
    const tab = (event.target as HTMLElement | null)?.closest(
      '[data-slot="tabs-trigger"]'
    )
    if (
      tab &&
      !tab.hasAttribute("data-active") &&
      !tab.hasAttribute("data-disabled") &&
      tab.getAttribute("aria-disabled") !== "true" &&
      indicatorRef.current
    ) {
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
        "relative z-1 inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-[calc(var(--radius-lg)-3px)] border border-transparent bg-transparent px-2 py-0.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-[color,opacity] duration-220 ease-[var(--ease-liquid)] group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring/65 focus-visible:shadow-focus disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pe-1 has-data-[icon=inline-start]:ps-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "data-active:text-foreground dark:data-active:text-foreground",
        "group-data-[glass]/tabs-list:rounded-[calc(var(--radius-xl)-3px)]",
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
      className={cn(
        "flex-1 liquid-panel-enter text-sm outline-none",
        className
      )}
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
