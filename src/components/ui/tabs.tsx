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
        "group/tabs flex min-w-0 gap-2 data-horizontal:flex-col",
        className
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list relative isolate no-scrollbar inline-flex w-fit max-w-full items-center justify-center-safe overflow-x-auto rounded-lg p-[3px] text-muted-foreground group-data-horizontal/tabs:h-8 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none group-data-horizontal/tabs:pointer-coarse:h-10",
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
        "pointer-events-none absolute top-0 left-0 z-0 liquid-tab-indicator",
        // Default capsule mode (concentric inner radius: R_outer - 3px padding; raised pill in both light & dark)
        "group-data-[variant=default]/tabs-list:h-(--active-tab-height) group-data-[variant=default]/tabs-list:w-(--active-tab-width) group-data-[variant=default]/tabs-list:translate-x-(--active-tab-left) group-data-[variant=default]/tabs-list:translate-y-(--active-tab-top) group-data-[variant=default]/tabs-list:rounded-[calc(var(--radius-lg)-3px)] group-data-[variant=default]/tabs-list:bg-card group-data-[variant=default]/tabs-list:shadow-xs group-data-[variant=default]/tabs-list:ring-1 group-data-[variant=default]/tabs-list:ring-foreground/8 dark:group-data-[variant=default]/tabs-list:bg-[color-mix(in_oklch,var(--foreground)_16%,var(--muted))] dark:group-data-[variant=default]/tabs-list:ring-white/15",
        // Liquid Glass luminous lens pill when TabsList has glass enabled
        "group-[.glass-control]/tabs-list:group-data-[variant=default]/tabs-list:rounded-[calc(var(--radius-xl)-3px)] group-[.glass-control]/tabs-list:group-data-[variant=default]/tabs-list:bg-(--glass-tab-pill-fill) group-[.glass-control]/tabs-list:group-data-[variant=default]/tabs-list:glass-sheen group-[.glass-control]/tabs-list:group-data-[variant=default]/tabs-list:shadow-(--glass-tab-pill-shadow) group-[.glass-control]/tabs-list:group-data-[variant=default]/tabs-list:ring-1 group-[.glass-control]/tabs-list:group-data-[variant=default]/tabs-list:ring-(--glass-tab-pill-ring) dark:group-[.glass-control]/tabs-list:group-data-[variant=default]/tabs-list:bg-(--glass-tab-pill-fill) dark:group-[.glass-control]/tabs-list:group-data-[variant=default]/tabs-list:ring-(--glass-tab-pill-ring)",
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
  ref,
  ...props
}: TabsPrimitive.List.Props &
  VariantProps<typeof tabsListVariants> &
  LiquidGlassProps) {
  const listRef = React.useRef<HTMLDivElement | null>(null)
  const [overflow, setOverflow] = React.useState({ start: false, end: false })

  const mergedRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      listRef.current = node
      if (typeof ref === "function") {
        ref(node)
      } else if (ref) {
        ref.current = node
      }
    },
    [ref]
  )

  React.useEffect(() => {
    const el = listRef.current
    if (!el) return

    const updateOverflow = () => {
      const maxScroll = el.scrollWidth - el.clientWidth
      if (maxScroll <= 2) {
        setOverflow((prev) =>
          prev.start || prev.end ? { start: false, end: false } : prev
        )
        return
      }
      const absLeft = Math.abs(el.scrollLeft)
      const start = absLeft > 2
      const end = absLeft < maxScroll - 2
      setOverflow((prev) =>
        prev.start === start && prev.end === end ? prev : { start, end }
      )
    }

    updateOverflow()
    el.addEventListener("scroll", updateOverflow, { passive: true })
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateOverflow)
        : null
    observer?.observe(el)

    return () => {
      el.removeEventListener("scroll", updateOverflow)
      observer?.disconnect()
    }
  }, [])

  const resolvedGlass = resolveLiquidGlass(
    variant === "line" ? undefined : glass,
    {
      surface: "control",
      glassClassName: "border rounded-xl",
    }
  )

  return (
    <TabsPrimitive.List
      ref={mergedRef}
      data-slot="tabs-list"
      data-variant={variant}
      data-glass={resolvedGlass.dataGlass}
      data-overflow-start={overflow.start ? "true" : undefined}
      data-overflow-end={overflow.end ? "true" : undefined}
      className={cn(
        tabsListVariants({ variant: resolvedGlass.enabled ? null : variant }),
        "tabs-overflow-fade",
        resolvedGlass.className,
        className
      )}
      {...props}
    >
      {children}
      <TabsIndicator />
    </TabsPrimitive.List>
  )
}

function TabsTrigger({
  className,
  glass,
  onClick,
  onFocus,
  ...props
}: TabsPrimitive.Tab.Props & LiquidGlassProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "control",
    solidClassName: "border-transparent bg-transparent",
  })

  const revealTab = React.useCallback((el: HTMLElement) => {
    if (typeof el.scrollIntoView !== "function") return
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    el.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "nearest",
      inline: "nearest",
    })
  }, [])

  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      data-glass={resolvedGlass.dataGlass}
      onClick={(event) => {
        revealTab(event.currentTarget)
        onClick?.(event)
      }}
      onFocus={(event) => {
        revealTab(event.currentTarget)
        onFocus?.(event)
      }}
      className={cn(
        "relative z-1 inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-[calc(var(--radius-lg)-3px)] border px-2 py-0.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-[color,opacity,background-color,border-color,box-shadow,scale] duration-150 ease-[var(--ease-liquid)] group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground not-data-active:hover:bg-foreground/[0.045] focus-visible:border-ring/65 focus-visible:shadow-focus disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pe-1 has-data-[icon=inline-start]:ps-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 motion-safe:active:scale-[0.97] motion-reduce:transition-none dark:not-data-active:hover:bg-white/[0.06] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "data-active:text-foreground",
        "group-[.glass-control]/tabs-list:rounded-[calc(var(--radius-xl)-3px)]",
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
        "min-w-0 flex-1 liquid-panel-enter rounded-lg text-sm outline-none focus-visible:shadow-focus",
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
