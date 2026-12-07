"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "cn"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

type SliderMark = {
  value: number
  label?: React.ReactNode
}

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  glass,
  marks,
  showTooltip = false,
  tooltipFormatter,
  onValueChange,
  ...props
}: SliderPrimitive.Root.Props &
  LiquidGlassProps & {
    /** Optional tick marks displayed along the horizontal track. */
    marks?: SliderMark[]
    /** Show a floating value label above each thumb on hover/focus/drag (`true` or `"always"`). */
    showTooltip?: boolean | "always"
    /** Custom formatter for the floating value tooltip. */
    tooltipFormatter?: (value: number) => React.ReactNode
  }) {
  const thumbCount = Array.isArray(value)
    ? value.length
    : Array.isArray(defaultValue)
      ? defaultValue.length
      : 1

  const [internalValues, setInternalValues] = React.useState<number[]>(() => {
    if (Array.isArray(value)) return [...value]
    if (typeof value === "number") return [value]
    if (Array.isArray(defaultValue)) return [...defaultValue]
    if (typeof defaultValue === "number") return [defaultValue]
    return [min]
  })

  const activeValues = Array.isArray(value)
    ? value
    : typeof value === "number"
      ? [value]
      : internalValues

  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "control",
  })

  const rangeSpan = max - min || 1

  return (
    <SliderPrimitive.Root
      className={cn("data-horizontal:w-full data-vertical:h-full", className)}
      data-slot="slider"
      data-glass={resolvedGlass.dataGlass}
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      onValueChange={(next, details) => {
        if (value === undefined) {
          setInternalValues(Array.isArray(next) ? [...next] : [next])
        }
        onValueChange?.(next, details)
      }}
      {...props}
    >
      <SliderPrimitive.Control className="relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className={cn(
            "relative grow overflow-hidden rounded-full select-none data-horizontal:h-1 data-horizontal:w-full data-vertical:h-full data-vertical:w-1",
            resolvedGlass.enabled
              ? cn(
                  "data-horizontal:h-1.5 data-vertical:w-1.5",
                  resolvedGlass.className
                )
              : "bg-muted"
          )}
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className={cn(
              "bg-primary select-none data-horizontal:h-full data-vertical:w-full",
              resolvedGlass.enabled && "glass-sheen"
            )}
          />
        </SliderPrimitive.Track>
        {Array.from({ length: thumbCount }, (_, index) => {
          const thumbValue = activeValues[index] ?? min
          return (
            <SliderPrimitive.Thumb
              data-slot="slider-thumb"
              key={index}
              className={cn(
                "group/thumb relative block size-4 shrink-0 rounded-full ring-ring/35 transition-[color,background-color,box-shadow,transform] duration-200 ease-[var(--ease-spring)] select-none after:absolute after:-inset-3.5 hover:ring-3 focus-visible:shadow-focus focus-visible:outline-hidden active:bg-white/85 active:ring-3 supports-backdrop-filter:active:backdrop-blur-xs motion-safe:hover:scale-110 motion-safe:active:scale-120 motion-reduce:transition-none data-disabled:pointer-events-none data-disabled:opacity-50",
                resolvedGlass.enabled
                  ? cn("size-4.5 border", resolvedGlass.className)
                  : "border border-black/5 bg-white shadow-[0_1px_2px_oklch(0_0_0/0.12),0_2px_6px_oklch(0_0_0/0.16)]"
              )}
            >
              {showTooltip ? (
                <span
                  data-slot="slider-tooltip"
                  className={cn(
                    "pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 rounded-md bg-foreground px-1.5 py-0.5 text-[11px] leading-none font-medium text-background tabular-nums shadow-xs transition-opacity duration-150 motion-reduce:transition-none",
                    showTooltip === "always"
                      ? "opacity-100"
                      : "opacity-0 group-hover/thumb:opacity-100 group-focus-visible/thumb:opacity-100 group-active/thumb:opacity-100"
                  )}
                >
                  {tooltipFormatter ? tooltipFormatter(thumbValue) : thumbValue}
                </span>
              ) : null}
            </SliderPrimitive.Thumb>
          )
        })}
      </SliderPrimitive.Control>

      {marks && marks.length > 0 ? (
        <div
          data-slot="slider-marks"
          className="relative mt-2 h-4 w-full select-none"
        >
          {marks.map((mark) => {
            const pct = Math.min(
              100,
              Math.max(0, ((mark.value - min) / rangeSpan) * 100)
            )
            return (
              <span
                key={mark.value}
                style={{ insetInlineStart: `${pct}%` }}
                className="absolute -translate-x-1/2 text-[11px] leading-none text-muted-foreground tabular-nums rtl:translate-x-1/2"
              >
                {mark.label ?? mark.value}
              </span>
            )
          })}
        </div>
      ) : null}
    </SliderPrimitive.Root>
  )
}

export { Slider, type SliderMark }
