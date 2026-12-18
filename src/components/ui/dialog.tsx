"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { useLiquidLocale } from "@/components/ui/locale"
import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"
import {
  consumeLiquidDialogOffset,
  recordLiquidOrigin,
} from "@/lib/liquid-motion"
import { XIcon } from "lucide-react"

function Dialog({ ...props }: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger({
  onPointerDown,
  ...props
}: DialogPrimitive.Trigger.Props) {
  return (
    <DialogPrimitive.Trigger
      data-slot="dialog-trigger"
      onPointerDown={(event) => {
        if (event.isPrimary && event.button === 0) {
          recordLiquidOrigin(event.currentTarget, event.clientX, event.clientY)
        }
        onPointerDown?.(event)
      }}
      {...props}
    />
  )
}

function DialogPortal({ ...props }: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

function DialogClose({ ...props }: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

function DialogOverlay({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-(--overlay-scrim) liquid-overlay glass-scrim",
        className
      )}
      {...props}
    />
  )
}

const DIALOG_SIZE_CLASS = {
  sm: "sm:max-w-xs",
  default: "sm:max-w-sm",
  md: "sm:max-w-md",
  lg: "sm:max-w-lg",
  xl: "sm:max-w-2xl",
  full: "sm:max-w-[calc(100vw-2rem)]",
} as const

function DialogContent({
  className,
  children,
  size = "default",
  showCloseButton = true,
  glass = true,
  style,
  ...props
}: DialogPrimitive.Popup.Props &
  LiquidGlassProps & {
    size?: keyof typeof DIALOG_SIZE_CLASS
    showCloseButton?: boolean
  }) {
  const { messages } = useLiquidLocale()
  const resolvedGlass = resolveLiquidGlass(glass, {
    defaultGlass: true,
    defaultVariant: "thick",
    solidClassName: "bg-popover shadow-lg ring-1 ring-foreground/10",
  })

  // The content can mount long before the trigger is pressed.
  const mergedStyle: DialogPrimitive.Popup.Props["style"] = (state) => {
    const customStyle = typeof style === "function" ? style(state) : style
    if (state.transitionStatus !== "starting") return customStyle ?? {}
    const { x, y } = consumeLiquidDialogOffset()
    return {
      "--liquid-from-x": `${x}px`,
      "--liquid-from-y": `${y}px`,
      ...customStyle,
    } as React.CSSProperties
  }

  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        data-size={size}
        data-has-close={showCloseButton ? "" : undefined}
        data-glass={resolvedGlass.dataGlass}
        style={mergedStyle}
        className={cn(
          "group/dialog-content liquid-dialog fixed top-1/2 left-1/2 z-50 grid max-h-[calc(100dvh-2rem)] w-full max-w-[calc(100%-2rem)] grid-cols-1 gap-4 overflow-x-hidden overflow-y-auto overscroll-contain rounded-2xl p-4 text-sm text-popover-foreground outline-none has-data-[slot=dialog-body]:flex has-data-[slot=dialog-body]:flex-col has-data-[slot=dialog-body]:overflow-hidden",
          DIALOG_SIZE_CLASS[size],
          resolvedGlass.className,
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            render={
              <Button
                variant="ghost"
                glass={resolvedGlass.enabled ? "regular" : false}
                className="absolute end-2 top-2 after:absolute after:-inset-1 pointer-coarse:after:-inset-1.5"
                size="icon-sm"
              />
            }
          >
            <XIcon aria-hidden="true" />
            <span className="sr-only">{messages.close}</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  )
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn(
        "flex shrink-0 flex-col gap-1 wrap-anywhere group-data-[has-close]/dialog-content:pe-9 pointer-coarse:group-data-[has-close]/dialog-content:pe-11",
        className
      )}
      {...props}
    />
  )
}

function DialogBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-body"
      className={cn(
        "min-h-0 flex-1 overflow-y-auto overscroll-contain",
        className
      )}
      {...props}
    />
  )
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean
}) {
  const { messages } = useLiquidLocale()

  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-2xl border-t bg-muted/40 p-4 group-data-[glass]/dialog-content:bg-muted/20 group-data-[glass=off]/dialog-content:bg-muted/40 sm:flex-row sm:flex-wrap sm:justify-end",
        className
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close render={<Button variant="outline" />}>
          {messages.close}
        </DialogPrimitive.Close>
      )}
    </div>
  )
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(
        "font-heading text-base leading-snug font-medium",
        className
      )}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
