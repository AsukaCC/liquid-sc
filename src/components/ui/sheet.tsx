"use client"

import * as React from "react"
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { useLiquidLocale } from "@/components/ui/locale"
import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"
import { XIcon } from "lucide-react"

function Sheet({ ...props }: SheetPrimitive.Root.Props) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({ ...props }: SheetPrimitive.Trigger.Props) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({ ...props }: SheetPrimitive.Close.Props) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({ ...props }: SheetPrimitive.Portal.Props) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({ className, ...props }: SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      data-slot="sheet-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-(--overlay-scrim) liquid-overlay glass-scrim",
        className
      )}
      {...props}
    />
  )
}

const SHEET_SIDE_SIZE_CLASS = {
  sm: "w-[min(85vw,20rem)] sm:max-w-xs",
  default: "w-[min(85vw,24rem)] sm:max-w-sm",
  md: "w-[min(90vw,28rem)] sm:max-w-md",
  lg: "w-[min(92vw,32rem)] sm:max-w-lg",
  xl: "w-[min(95vw,42rem)] sm:max-w-2xl",
  full: "w-screen sm:max-w-none",
} as const

function SheetContent({
  className,
  children,
  side = "right",
  size = "default",
  showCloseButton = true,
  glass = true,
  ...props
}: SheetPrimitive.Popup.Props &
  LiquidGlassProps & {
    side?: "top" | "right" | "bottom" | "left"
    size?: keyof typeof SHEET_SIDE_SIZE_CLASS
    showCloseButton?: boolean
  }) {
  const { messages } = useLiquidLocale()
  const resolvedGlass = resolveLiquidGlass(glass, {
    defaultGlass: true,
    defaultVariant: "thick",
    solidClassName:
      "bg-popover shadow-lg data-[side=bottom]:border-t data-[side=left]:border-r data-[side=right]:border-l data-[side=top]:border-b",
  })
  const isHorizontalSide = side === "left" || side === "right"

  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        data-side={side}
        data-has-close={showCloseButton ? "" : undefined}
        data-size={size}
        data-glass={resolvedGlass.dataGlass}
        className={cn(
          "group/sheet-content fixed z-50 flex flex-col gap-4 overflow-y-auto overscroll-contain bg-clip-padding text-sm text-popover-foreground transition-[translate,transform,opacity] duration-360 ease-[var(--ease-apple)] outline-none has-data-[slot=sheet-body]:overflow-hidden data-ending-style:opacity-0 data-ending-style:duration-220 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:max-h-[90dvh] data-[side=bottom]:rounded-t-2xl data-[side=bottom]:pb-[env(safe-area-inset-bottom)] data-[side=bottom]:data-ending-style:translate-y-full data-[side=bottom]:data-starting-style:translate-y-full data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-dvh data-[side=left]:pt-[env(safe-area-inset-top)] data-[side=left]:pb-[env(safe-area-inset-bottom)] data-[side=left]:data-ending-style:-translate-x-full data-[side=left]:data-starting-style:-translate-x-full data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-dvh data-[side=right]:pt-[env(safe-area-inset-top)] data-[side=right]:pb-[env(safe-area-inset-bottom)] data-[side=right]:data-ending-style:translate-x-full data-[side=right]:data-starting-style:translate-x-full data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:max-h-[90dvh] data-[side=top]:rounded-b-2xl data-[side=top]:pt-[env(safe-area-inset-top)] data-[side=top]:data-ending-style:-translate-y-full data-[side=top]:data-starting-style:-translate-y-full motion-reduce:transition-none",
          isHorizontalSide && SHEET_SIDE_SIZE_CLASS[size],
          resolvedGlass.className,
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close
            data-slot="sheet-close"
            render={
              <Button
                variant="ghost"
                glass={resolvedGlass.enabled ? "regular" : false}
                className={cn(
                  "absolute end-3 after:absolute after:-inset-1 pointer-coarse:end-2 pointer-coarse:after:-inset-1.5",
                  side === "bottom"
                    ? "top-3 pointer-coarse:top-2"
                    : "top-[calc(0.75rem+env(safe-area-inset-top))] pointer-coarse:top-[calc(0.5rem+env(safe-area-inset-top))]"
                )}
                size="icon-sm"
              />
            }
          >
            <XIcon aria-hidden="true" />
            <span className="sr-only">{messages.close}</span>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Popup>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn(
        "flex shrink-0 flex-col gap-1 p-4 wrap-anywhere group-data-[has-close]/sheet-content:pe-14 [&:has(+_:not([data-slot=sheet-close]))]:pb-0",
        className
      )}
      {...props}
    />
  )
}

function SheetBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-body"
      className={cn(
        "min-h-0 flex-1 overflow-y-auto overscroll-contain px-4",
        className
      )}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn(
        "mt-auto flex shrink-0 flex-col gap-2 p-4 not-first:pt-0",
        className
      )}
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn(
        "font-heading text-base font-medium text-foreground",
        className
      )}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: SheetPrimitive.Description.Props) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetBody,
  SheetOverlay,
  SheetPortal,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
