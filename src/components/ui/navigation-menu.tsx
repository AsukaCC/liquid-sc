"use client"

import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu"
import { cva } from "class-variance-authority"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

function NavigationMenu({
  align = "start",
  glass = true,
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Root.Props &
  LiquidGlassProps &
  Pick<NavigationMenuPrimitive.Positioner.Props, "align">) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      className={cn(
        "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
        className
      )}
      {...props}
    >
      {children}
      <NavigationMenuPositioner align={align} glass={glass} />
    </NavigationMenuPrimitive.Root>
  )
}

function NavigationMenuList({
  className,
  glass,
  ...props
}: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.List> &
  LiquidGlassProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "bar",
    glassClassName: "rounded-xl border border-transparent p-1",
  })

  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      data-glass={resolvedGlass.dataGlass}
      className={cn(
        "group flex flex-1 list-none items-center justify-center gap-0",
        resolvedGlass.className,
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuItem({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.Item>) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={cn("relative", className)}
      {...props}
    />
  )
}

const navigationMenuTriggerStyle = cva(
  "group/navigation-menu-trigger inline-flex h-9 w-max items-center justify-center rounded-lg px-2.5 py-1.5 text-sm font-medium transition-[color,background-color,box-shadow] duration-150 ease-[var(--ease-liquid)] outline-none hover:bg-(--glass-menu-hover) focus:bg-(--glass-menu-hover) focus-visible:shadow-focus disabled:pointer-events-none disabled:opacity-50 data-popup-open:bg-(--glass-menu-hover) motion-reduce:transition-none data-open:bg-(--glass-menu-hover)"
)

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Trigger.Props) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), "group", className)}
      {...props}
    >
      {children}{" "}
      <ChevronDownIcon
        className="relative top-px ms-1 size-3 transition duration-300 group-data-popup-open/navigation-menu-trigger:rotate-180 group-data-open/navigation-menu-trigger:rotate-180 motion-reduce:transition-none"
        aria-hidden="true"
      />
    </NavigationMenuPrimitive.Trigger>
  )
}

function NavigationMenuContent({
  className,
  ...props
}: NavigationMenuPrimitive.Content.Props) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        "h-full w-auto p-1 transition-[opacity,transform,translate] duration-[0.32s] ease-[var(--ease-liquid)] data-ending-style:opacity-0 data-instant:transition-none data-starting-style:opacity-0 data-ending-style:data-[activation-direction=left]:translate-x-[50%] data-starting-style:data-[activation-direction=left]:translate-x-[-50%] data-ending-style:data-[activation-direction=right]:translate-x-[-50%] data-starting-style:data-[activation-direction=right]:translate-x-[50%] motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuPositioner({
  className,
  side = "bottom",
  sideOffset = 8,
  align = "start",
  alignOffset = 0,
  glass = true,
  ...props
}: NavigationMenuPrimitive.Positioner.Props & LiquidGlassProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    defaultGlass: true,
    solidClassName: "bg-popover shadow-md ring-1 ring-foreground/10",
  })

  return (
    <NavigationMenuPrimitive.Portal>
      <NavigationMenuPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        className={cn(
          "isolate z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-[0.32s] ease-[var(--ease-liquid)] data-instant:transition-none data-[side=bottom]:before:absolute data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-[10px] data-[side=bottom]:before:content-[''] motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        <NavigationMenuPrimitive.Popup
          data-glass={resolvedGlass.dataGlass}
          className={cn(
            "relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-xl text-popover-foreground transition-[opacity,transform,width,height,scale,translate] duration-[0.28s] ease-[var(--ease-liquid-spring)] outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-150 data-ending-style:ease-[var(--ease-liquid)] data-instant:transition-none data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none",
            resolvedGlass.className
          )}
        >
          <NavigationMenuPrimitive.Viewport className="relative size-full overflow-hidden" />
        </NavigationMenuPrimitive.Popup>
      </NavigationMenuPrimitive.Positioner>
    </NavigationMenuPrimitive.Portal>
  )
}

function NavigationMenuLink({
  className,
  ...props
}: NavigationMenuPrimitive.Link.Props) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "flex items-center gap-2 rounded-lg p-2 text-sm transition-[color,background-color,box-shadow] duration-150 ease-[var(--ease-liquid)] outline-none hover:bg-(--glass-menu-hover) focus:bg-(--glass-menu-hover) focus-visible:shadow-focus in-data-[slot=navigation-menu-content]:rounded-lg motion-reduce:transition-none data-active:bg-primary/10 data-active:font-medium data-active:text-link data-active:hover:bg-primary/15 data-active:focus:bg-primary/15 dark:data-active:bg-primary/18 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuIndicator({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.Icon>) {
  return (
    <NavigationMenuPrimitive.Icon
      data-slot="navigation-menu-indicator"
      className={cn(
        "top-full z-1 flex h-1.5 items-end justify-center overflow-hidden transition-opacity duration-150 ease-[var(--ease-liquid)] motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <div className="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md" />
    </NavigationMenuPrimitive.Icon>
  )
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
  NavigationMenuPositioner,
}
