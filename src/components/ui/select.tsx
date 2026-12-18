"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { cn } from "cn"
import { ChevronDownIcon, CheckIcon, ChevronUpIcon } from "lucide-react"

import { Spinner } from "@/components/ui/spinner"
import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

const Select = SelectPrimitive.Root

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-1 p-1", className)}
      {...props}
    />
  )
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("flex flex-1 text-start", className)}
      {...props}
    />
  )
}

function SelectTrigger({
  className,
  size = "default",
  loading = false,
  glass,
  disabled,
  children,
  ...props
}: SelectPrimitive.Trigger.Props &
  LiquidGlassProps & {
    size?: "sm" | "default" | "lg"
    /** Show an inline spinner in place of the chevron and disable interaction. */
    loading?: boolean
  }) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "input",
    solidClassName:
      "border-input bg-transparent hover:border-foreground/25 dark:bg-input/30 dark:hover:bg-input/50",
  })

  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      data-glass={resolvedGlass.dataGlass}
      data-loading={loading ? "" : undefined}
      aria-busy={loading || undefined}
      disabled={Boolean(disabled || loading)}
      className={cn(
        "group/select-trigger flex w-fit items-center justify-between gap-1.5 rounded-lg border py-2 ps-2.5 pe-2 text-sm whitespace-nowrap transition-[color,background-color,border-color,box-shadow] duration-200 ease-[var(--ease-liquid)] outline-none select-none focus-visible:border-ring/65 focus-visible:shadow-focus disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive/70 aria-invalid:shadow-focus-destructive data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=lg]:h-9 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 motion-reduce:transition-none dark:aria-invalid:border-destructive/60 data-[size=default]:pointer-coarse:h-10 data-[size=lg]:pointer-coarse:h-11 data-[size=sm]:pointer-coarse:h-9 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        resolvedGlass.className,
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={
          loading ? (
            <Spinner
              aria-hidden="true"
              className="pointer-events-none size-3.5 text-muted-foreground"
            />
          ) : (
            <ChevronDownIcon
              aria-hidden="true"
              className="pointer-events-none size-4 text-muted-foreground transition-transform duration-200 ease-[var(--ease-liquid)] group-data-popup-open/select-trigger:rotate-180 motion-reduce:transition-none"
            />
          )
        }
      />
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  alignItemWithTrigger = true,
  glass = true,
  ...props
}: SelectPrimitive.Popup.Props &
  LiquidGlassProps &
  Pick<
    SelectPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
  >) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    defaultGlass: true,
    solidClassName: "bg-popover shadow-md ring-1 ring-foreground/10",
  })

  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className="isolate z-50"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          data-align-trigger={alignItemWithTrigger}
          data-glass={resolvedGlass.dataGlass}
          className={cn(
            "relative isolate z-50 max-h-(--available-height) w-(--anchor-width) max-w-[calc(100vw-1.5rem)] min-w-36 origin-(--transform-origin) liquid-popup overflow-x-hidden overflow-y-auto overscroll-contain rounded-xl text-popover-foreground data-[align-trigger=true]:data-ending-style:translate-y-0 data-[align-trigger=true]:data-starting-style:translate-y-0",
            resolvedGlass.className,
            className
          )}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({
  className,
  ...props
}: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn("px-1.5 py-1 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function SelectItem({
  className,
  children,
  ...props
}: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex w-full cursor-default items-center gap-1.5 rounded-lg py-1.5 ps-2 pe-8 text-sm outline-hidden transition-colors duration-150 ease-[var(--ease-liquid)] select-none focus:bg-(--glass-menu-hover) focus:text-accent-foreground data-highlighted:bg-(--glass-menu-hover) data-highlighted:text-accent-foreground motion-reduce:transition-none sm:py-1 pointer-coarse:py-2 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex flex-1 shrink-0 gap-2 whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute end-2 flex size-4 items-center justify-center text-link" />
        }
      >
        <CheckIcon
          aria-hidden="true"
          className="pointer-events-none liquid-pop"
        />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({
  className,
  ...props
}: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none -mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "sticky top-0 z-10 flex w-full cursor-default items-center justify-center bg-gradient-to-b from-popover/90 to-transparent py-1 text-muted-foreground [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronUpIcon aria-hidden="true" />
    </SelectPrimitive.ScrollUpArrow>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn(
        "sticky bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-gradient-to-t from-popover/90 to-transparent py-1 text-muted-foreground [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronDownIcon aria-hidden="true" />
    </SelectPrimitive.ScrollDownArrow>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
