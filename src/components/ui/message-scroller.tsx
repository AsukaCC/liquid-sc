"use client"

import * as React from "react"
import {
  MessageScroller as MessageScrollerPrimitive,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
} from "@shadcn/react/message-scroller"
import { cn } from "cn"
import { ArrowDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useLiquidLocale } from "@/components/ui/locale"
import type { LiquidGlassProps } from "@/lib/liquid-glass"

function MessageScrollerProvider(
  props: React.ComponentProps<typeof MessageScrollerPrimitive.Provider>
) {
  return <MessageScrollerPrimitive.Provider {...props} />
}

function MessageScroller({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Root>) {
  return (
    <MessageScrollerPrimitive.Root
      data-slot="message-scroller"
      className={cn(
        "group/message-scroller relative flex size-full min-h-0 flex-col overflow-hidden",
        className
      )}
      {...props}
    />
  )
}

function MessageScrollerViewport({
  className,
  fade = "bottom",
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Viewport> & {
  fade?: "bottom" | "both" | "none"
}) {
  const { messages } = useLiquidLocale()

  return (
    <MessageScrollerPrimitive.Viewport
      data-slot="message-scroller-viewport"
      aria-label={ariaLabel ?? messages.messages}
      className={cn(
        "scrollbar-thin size-full min-h-0 min-w-0 scrollbar-gutter-stable overflow-y-auto overscroll-contain contain-content data-autoscrolling:scrollbar-thumb-transparent data-autoscrolling:scrollbar-track-transparent data-pending-scroll:invisible",
        fade === "bottom" && "scroll-fade-b",
        fade === "both" && "scroll-fade-y",
        className
      )}
      {...props}
    />
  )
}

function MessageScrollerContent({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Content>) {
  return (
    <MessageScrollerPrimitive.Content
      data-slot="message-scroller-content"
      className={cn("flex h-max min-h-full flex-col gap-6", className)}
      {...props}
    />
  )
}

function MessageScrollerItem({
  className,
  scrollAnchor = false,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Item>) {
  return (
    <MessageScrollerPrimitive.Item
      data-slot="message-scroller-item"
      scrollAnchor={scrollAnchor}
      className={cn(
        "min-w-0 shrink-0 [contain-intrinsic-size:auto_10rem] [content-visibility:auto]",
        className
      )}
      {...props}
    />
  )
}

function MessageScrollerButton({
  direction = "end",
  className,
  children,
  render,
  variant = "outline",
  size = "icon-sm",
  glass = true,
  unreadCount,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Button> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size"> &
  LiquidGlassProps & {
    /** Optional unread message count pill shown alongside the scroll icon. */
    unreadCount?: number
  }) {
  const { messages } = useLiquidLocale()
  const hasUnread = typeof unreadCount === "number" && unreadCount > 0
  const resolvedSize = hasUnread ? "sm" : size
  const formattedUnread =
    hasUnread && unreadCount > 99 ? "99+" : hasUnread ? unreadCount : null

  return (
    <MessageScrollerPrimitive.Button
      data-slot="message-scroller-button"
      data-direction={direction}
      data-variant={variant}
      data-size={resolvedSize}
      direction={direction}
      className={cn(
        "absolute inset-s-1/2 rounded-full transition-[transform,translate,scale,opacity,background-color,border-color,box-shadow,filter] duration-220 ease-[var(--ease-liquid-spring)] data-[active=false]:pointer-events-none data-[active=false]:opacity-0 data-[active=false]:duration-180 data-[active=false]:ease-[var(--ease-liquid)] data-[active=true]:[transform:translateX(-50%)] data-[active=true]:opacity-100 data-[direction=end]:bottom-4 data-[direction=end]:data-[active=false]:[transform:translateX(-50%)_translateY(100%)_scale(0.94)] data-[direction=start]:top-4 data-[direction=start]:data-[active=false]:[transform:translateX(-50%)_translateY(-100%)_scale(0.94)] motion-reduce:transition-none rtl:data-[active=true]:[transform:translateX(50%)] rtl:data-[direction=end]:data-[active=false]:[transform:translateX(50%)_translateY(100%)_scale(0.94)] rtl:data-[direction=start]:data-[active=false]:[transform:translateX(50%)_translateY(-100%)_scale(0.94)] data-[direction=start]:[&_svg]:rotate-180",
        hasUnread && "w-auto gap-1 px-2.5",
        className
      )}
      render={
        render ?? <Button variant={variant} size={resolvedSize} glass={glass} />
      }
      {...props}
    >
      {children ?? (
        <>
          <ArrowDownIcon aria-hidden="true" />
          {formattedUnread !== null ? (
            <span
              aria-live="polite"
              className="liquid-pop text-xs font-medium tabular-nums"
            >
              {formattedUnread}
            </span>
          ) : null}
          <span className="sr-only">
            {direction === "end"
              ? messages.scrollToEnd
              : messages.scrollToStart}
          </span>
        </>
      )}
    </MessageScrollerPrimitive.Button>
  )
}

export {
  MessageScrollerProvider,
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
}
