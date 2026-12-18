"use client"

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card"
import { cn } from "cn"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

function HoverCard({ ...props }: PreviewCardPrimitive.Root.Props) {
  return <PreviewCardPrimitive.Root data-slot="hover-card" {...props} />
}

function HoverCardTrigger({
  delay = 280,
  closeDelay = 120,
  ...props
}: PreviewCardPrimitive.Trigger.Props) {
  return (
    <PreviewCardPrimitive.Trigger
      data-slot="hover-card-trigger"
      delay={delay}
      closeDelay={closeDelay}
      {...props}
    />
  )
}

function HoverCardContent({
  className,
  side = "bottom",
  sideOffset = 6,
  align = "center",
  alignOffset = 0,
  glass = true,
  showArrow = false,
  children,
  ...props
}: PreviewCardPrimitive.Popup.Props &
  LiquidGlassProps &
  Pick<
    PreviewCardPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  > & {
    showArrow?: boolean
  }) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    defaultGlass: true,
    solidClassName: "bg-popover shadow-md ring-1 ring-foreground/10",
  })

  return (
    <PreviewCardPrimitive.Portal data-slot="hover-card-portal">
      <PreviewCardPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <PreviewCardPrimitive.Popup
          data-slot="hover-card-content"
          data-glass={resolvedGlass.dataGlass}
          className={cn(
            "z-50 max-h-(--available-height) w-64 max-w-[calc(100vw-2rem)] origin-(--transform-origin) liquid-popup overflow-y-auto overscroll-contain rounded-xl p-2.5 text-sm text-popover-foreground outline-hidden",
            resolvedGlass.className,
            className
          )}
          {...props}
        >
          {children}
          {showArrow ? (
            <PreviewCardPrimitive.Arrow
              data-slot="hover-card-arrow"
              className={cn(
                "z-50 size-2.5 rotate-45 rounded-[2px] data-[side=bottom]:-top-1 data-[side=inline-end]:-left-1 data-[side=inline-start]:-right-1 data-[side=left]:-right-1 data-[side=right]:-left-1 data-[side=top]:-bottom-1",
                resolvedGlass.enabled
                  ? "border border-(--glass-edge) bg-(--glass-fill)"
                  : "border border-border bg-popover"
              )}
            />
          ) : null}
        </PreviewCardPrimitive.Popup>
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }
