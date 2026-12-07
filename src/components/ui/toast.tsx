"use client"

import * as React from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { useLiquidLocale } from "@/components/ui/locale"
import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"
import {
  XIcon,
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
  OctagonXIcon,
  Loader2Icon,
} from "lucide-react"

const baseToast = ToastPrimitive.createToastManager()
type ToastAddOptions = Parameters<typeof baseToast.add>[0]

const toast = Object.assign(baseToast, {
  success: (options: Omit<ToastAddOptions, "type">) =>
    baseToast.add({ ...options, type: "success" }),
  info: (options: Omit<ToastAddOptions, "type">) =>
    baseToast.add({ ...options, type: "info" }),
  warning: (options: Omit<ToastAddOptions, "type">) =>
    baseToast.add({ ...options, type: "warning" }),
  error: (options: Omit<ToastAddOptions, "type">) =>
    baseToast.add({ ...options, type: "error" }),
  loading: (options: Omit<ToastAddOptions, "type">) =>
    baseToast.add({ ...options, type: "loading" }),
})

function ToastProvider({ ...props }: ToastPrimitive.Provider.Props) {
  return <ToastPrimitive.Provider {...props} />
}

function ToastPortal({ ...props }: ToastPrimitive.Portal.Props) {
  return <ToastPrimitive.Portal data-slot="toast-portal" {...props} />
}

type ToastPosition =
  | "bottom-end"
  | "bottom-start"
  | "bottom-center"
  | "top-end"
  | "top-start"
  | "top-center"

const TOAST_VIEWPORT_POSITION: Record<ToastPosition, string> = {
  "bottom-end":
    "bottom-[calc(1rem+env(safe-area-inset-bottom))] sm:start-auto sm:end-4 sm:mx-0",
  "bottom-start":
    "bottom-[calc(1rem+env(safe-area-inset-bottom))] sm:start-4 sm:end-auto sm:mx-0",
  "bottom-center":
    "bottom-[calc(1rem+env(safe-area-inset-bottom))] sm:inset-x-0 sm:mx-auto",
  "top-end":
    "top-[calc(1rem+env(safe-area-inset-top))] sm:start-auto sm:end-4 sm:mx-0",
  "top-start":
    "top-[calc(1rem+env(safe-area-inset-top))] sm:start-4 sm:end-auto sm:mx-0",
  "top-center":
    "top-[calc(1rem+env(safe-area-inset-top))] sm:inset-x-0 sm:mx-auto",
}

function ToastViewport({
  className,
  position = "bottom-end",
  ...props
}: ToastPrimitive.Viewport.Props & {
  position?: ToastPosition
}) {
  const { messages, dir } = useLiquidLocale()

  return (
    <ToastPrimitive.Viewport
      data-slot="toast-viewport"
      data-position={position}
      dir={dir}
      aria-label={messages.notifications}
      className={cn(
        "pointer-events-none fixed inset-x-3 z-50 mx-auto w-auto max-w-sm outline-none sm:w-full",
        TOAST_VIEWPORT_POSITION[position],
        className
      )}
      {...props}
    />
  )
}

function Toast({
  className,
  glass = true,
  swipeDirection,
  ...props
}: ToastPrimitive.Root.Props & LiquidGlassProps) {
  const { dir } = useLiquidLocale()
  const resolvedGlass = resolveLiquidGlass(glass, {
    defaultGlass: true,
    solidClassName: "bg-popover shadow-md ring-1 ring-foreground/10",
  })
  const resolvedSwipeDirection =
    swipeDirection ?? (dir === "rtl" ? ["down", "left"] : ["down", "right"])

  return (
    <ToastPrimitive.Root
      data-slot="toast"
      data-glass={resolvedGlass.dataGlass}
      swipeDirection={resolvedSwipeDirection}
      className={cn(
        "group/toast pointer-events-auto absolute end-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full origin-bottom rounded-2xl text-popover-foreground will-change-transform outline-none select-none focus-visible:border-ring/65 focus-visible:shadow-focus",
        resolvedGlass.className,
        "[--gap:0.75rem] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))]",
        "h-(--height) [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] [transition:transform_500ms_cubic-bezier(0.22,1,0.36,1),opacity_500ms,height_150ms] motion-reduce:transition-none",
        "after:absolute after:inset-x-0 after:top-full after:h-[calc(var(--gap)+1px)] after:content-['']",
        "data-expanded:h-(--toast-height) data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))]",
        "data-limited:opacity-0 data-starting-style:[transform:translateY(150%)]",
        "[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)]",
        "data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
        "data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))]",
        "data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]",
        "data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
        "data-expanded:data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
        "data-expanded:data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))]",
        "data-expanded:data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]",
        "data-expanded:data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
        className
      )}
      {...props}
    />
  )
}

function ToastContent({ className, ...props }: ToastPrimitive.Content.Props) {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className={cn(
        "flex h-full items-center gap-3 overflow-hidden p-4 transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] data-behind:opacity-0 data-expanded:opacity-100 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function ToastTitle({ className, ...props }: ToastPrimitive.Title.Props) {
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      className={cn("text-sm font-medium", className)}
      {...props}
    />
  )
}

function ToastDescription({
  className,
  ...props
}: ToastPrimitive.Description.Props) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function ToastAction({
  className,
  render = <Button variant="outline" size="sm" />,
  ...props
}: ToastPrimitive.Action.Props) {
  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      render={render}
      className={cn("shrink-0", className)}
      {...props}
    />
  )
}

function ToastClose({
  className,
  children,
  render = <Button variant="ghost" size="icon-sm" />,
  ...props
}: ToastPrimitive.Close.Props) {
  const { messages } = useLiquidLocale()

  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label={messages.closeToast}
      render={render}
      className={cn(
        "relative shrink-0 text-muted-foreground hover:text-foreground",
        className
      )}
      {...props}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </ToastPrimitive.Close>
  )
}

function ToastIcon({
  type,
  announceType = true,
}: {
  type: string | undefined
  announceType?: boolean
}) {
  const { messages } = useLiquidLocale()
  let icon: React.ReactNode = null
  let label: string | undefined

  if (type === "success") {
    icon = <CircleCheckIcon className="text-success" aria-hidden="true" />
    label = messages.toastSuccess
  }

  if (type === "info") {
    icon = <InfoIcon className="text-info" aria-hidden="true" />
    label = messages.toastInfo
  }

  if (type === "warning") {
    icon = <TriangleAlertIcon className="text-warning" aria-hidden="true" />
    label = messages.toastWarning
  }

  if (type === "error") {
    icon = <OctagonXIcon className="text-destructive" aria-hidden="true" />
    label = messages.toastError
  }

  if (type === "loading") {
    icon = (
      <Loader2Icon
        className="animate-spin text-muted-foreground motion-reduce:animate-[spin_1.8s_linear_infinite]"
        aria-hidden="true"
      />
    )
    label = messages.toastLoading
  }

  if (!icon) {
    return null
  }

  return (
    <span
      data-slot="toast-icon"
      className="shrink-0 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4"
    >
      {icon}
      {announceType && label ? <span className="sr-only">{label}</span> : null}
    </span>
  )
}

function defaultToastTitle(
  type: string | undefined,
  messages: ReturnType<typeof useLiquidLocale>["messages"]
) {
  if (type === "success") return messages.toastSuccess
  if (type === "info") return messages.toastInfo
  if (type === "warning") return messages.toastWarning
  if (type === "error") return messages.toastError
  if (type === "loading") return messages.toastLoading
  return undefined
}

function ToastList({ glass = true }: LiquidGlassProps) {
  const { toasts } = ToastPrimitive.useToastManager()
  const { messages } = useLiquidLocale()

  return toasts.map((toastItem) => {
    const fallbackTitle = !toastItem.title
      ? defaultToastTitle(toastItem.type, messages)
      : undefined
    return (
      <Toast key={toastItem.id} toast={toastItem} glass={glass}>
        <ToastContent>
          <ToastIcon
            type={toastItem.type}
            announceType={Boolean(toastItem.title)}
          />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <ToastTitle>{toastItem.title ?? fallbackTitle}</ToastTitle>
            <ToastDescription />
          </div>
          <ToastAction />
          <ToastClose />
        </ToastContent>
      </Toast>
    )
  })
}

function Toaster({
  children,
  toastManager = toast,
  position = "bottom-end",
  glass = true,
  ...props
}: ToastPrimitive.Provider.Props &
  LiquidGlassProps & {
    position?: ToastPosition
  }) {
  return (
    <ToastProvider toastManager={toastManager} {...props}>
      {children}
      <ToastPortal>
        <ToastViewport position={position}>
          <ToastList glass={glass} />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  )
}

const createToastManager = ToastPrimitive.createToastManager
const useToastManager = ToastPrimitive.useToastManager

export {
  Toaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  createToastManager,
  toast,
  useToastManager,
}
