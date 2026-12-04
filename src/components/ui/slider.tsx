import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "cn"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  glass,
  ...props
}: SliderPrimitive.Root.Props & LiquidGlassProps) {
  const _values = Array.isArray(value)
    ? value
    : Array.isArray(defaultValue)
      ? defaultValue
      : [min, max]
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "control",
  })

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
        {Array.from({ length: _values.length }, (_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            className={cn(
              "relative block size-4 shrink-0 rounded-full ring-ring/50 transition-[color,background-color,box-shadow,transform] duration-200 ease-[var(--ease-spring)] motion-reduce:transition-none select-none after:absolute after:-inset-3.5 hover:ring-3 motion-safe:hover:scale-110 focus-visible:ring-3 focus-visible:outline-hidden active:ring-3 motion-safe:active:scale-120 active:bg-white/85 supports-backdrop-filter:active:backdrop-blur-xs disabled:pointer-events-none disabled:opacity-50",
              resolvedGlass.enabled
                ? cn(
                    "size-4.5 border",
                    resolvedGlass.className
                  )
                : "border border-black/5 bg-white shadow-[0_1px_2px_oklch(0_0_0/0.12),0_2px_6px_oklch(0_0_0/0.16)]"
            )}
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
