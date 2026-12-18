"use client"

import * as React from "react"
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"
import {
  consumeLiquidDialogOffset,
  recordLiquidOrigin,
} from "@/lib/liquid-motion"

function AlertDialog({ ...props }: AlertDialogPrimitive.Root.Props) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />
}

function AlertDialogTrigger({
  onPointerDown,
  ...props
}: AlertDialogPrimitive.Trigger.Props) {
  return (
    <AlertDialogPrimitive.Trigger
      data-slot="alert-dialog-trigger"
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

function AlertDialogPortal({ ...props }: AlertDialogPrimitive.Portal.Props) {
  return (
    <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
  )
}

function AlertDialogClose({ ...props }: AlertDialogPrimitive.Close.Props) {
  return (
    <AlertDialogPrimitive.Close data-slot="alert-dialog-close" {...props} />
  )
}

function AlertDialogOverlay({
  className,
  ...props
}: AlertDialogPrimitive.Backdrop.Props) {
  return (
    <AlertDialogPrimitive.Backdrop
      data-slot="alert-dialog-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-(--overlay-scrim) liquid-overlay glass-scrim",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogContent({
  className,
  size = "default",
  glass = true,
  style,
  ...props
}: AlertDialogPrimitive.Popup.Props &
  LiquidGlassProps & {
    size?: "default" | "sm"
  }) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    defaultGlass: true,
    defaultVariant: "thick",
    solidClassName: "bg-popover shadow-lg ring-1 ring-foreground/10",
  })

  // The content can mount long before the trigger is pressed.
  const mergedStyle: AlertDialogPrimitive.Popup.Props["style"] = (state) => {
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
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Popup
        data-slot="alert-dialog-content"
        data-size={size}
        data-glass={resolvedGlass.dataGlass}
        style={mergedStyle}
        className={cn(
          "group/alert-dialog-content liquid-dialog fixed top-1/2 left-1/2 z-50 grid max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] grid-cols-1 gap-4 overflow-x-hidden overflow-y-auto overscroll-contain rounded-2xl p-4 text-sm text-popover-foreground outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-sm",
          resolvedGlass.className,
          className
        )}
        {...props}
      />
    </AlertDialogPortal>
  )
}

function AlertDialogHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn(
        "grid place-items-center gap-1 text-center wrap-anywhere has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-start sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-cols-[auto_1fr]",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(
        "-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-2xl border-t bg-muted/40 p-4 *:h-auto *:min-h-8 *:max-w-full *:py-1 *:text-balance *:wrap-anywhere *:whitespace-normal group-data-[glass]/alert-dialog-content:bg-muted/20 group-data-[glass=off]/alert-dialog-content:bg-muted/40 group-data-[size=sm]/alert-dialog-content:flex-row group-data-[size=sm]/alert-dialog-content:flex-wrap group-data-[size=sm]/alert-dialog-content:*:grow sm:flex-row sm:flex-wrap sm:justify-end pointer-coarse:*:h-auto pointer-coarse:*:min-h-10",
        className
      )}
      {...props}
    />
  )
}

const ALERT_DIALOG_MEDIA_VARIANT = {
  default:
    "bg-muted text-foreground group-data-[glass]/alert-dialog-content:bg-foreground/6 group-data-[glass=off]/alert-dialog-content:bg-muted dark:group-data-[glass]/alert-dialog-content:bg-foreground/10",
  destructive: "bg-destructive/12 text-destructive dark:bg-destructive/20",
  warning: "bg-warning/12 text-warning dark:bg-warning/20",
  info: "bg-info/12 text-info dark:bg-info/20",
  success: "bg-success/12 text-success dark:bg-success/20",
} as const

function AlertDialogMedia({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & {
  variant?: keyof typeof ALERT_DIALOG_MEDIA_VARIANT
}) {
  return (
    <div
      data-slot="alert-dialog-media"
      data-variant={variant}
      className={cn(
        "mb-2 inline-flex size-10 items-center justify-center rounded-md sm:group-data-[size=default]/alert-dialog-content:row-span-2 sm:group-data-[size=default]/alert-dialog-content:mb-0 *:[svg:not([class*='size-'])]:size-6",
        ALERT_DIALOG_MEDIA_VARIANT[variant],
        className
      )}
      {...props}
    />
  )
}

function AlertDialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Title>) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cn(
        "font-heading text-base leading-snug font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Description>) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn(
        "text-sm text-balance text-muted-foreground sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2 md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogAction(props: React.ComponentProps<typeof Button>) {
  const action = <Button data-slot="alert-dialog-action" {...props} />

  // Custom actions and forms control dismissal after validation or async work.
  if (props.onClick || props.type === "submit" || props.type === "reset") {
    return action
  }

  return (
    <AlertDialogPrimitive.Close
      disabled={props.disabled || props.loading}
      render={action}
    />
  )
}

function AlertDialogCancel({
  className,
  variant = "outline",
  size = "default",
  ...props
}: AlertDialogPrimitive.Close.Props &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size">) {
  return (
    <AlertDialogPrimitive.Close
      data-slot="alert-dialog-cancel"
      className={cn(className)}
      render={<Button variant={variant} size={size} />}
      {...props}
    />
  )
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
}
