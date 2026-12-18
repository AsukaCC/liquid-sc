"use client"

import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { cn } from "cn"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

function RadioGroup({
  className,
  orientation = "vertical",
  ...props
}: RadioGroupPrimitive.Props & {
  orientation?: "vertical" | "horizontal"
}) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      data-orientation={orientation}
      aria-orientation={orientation}
      className={cn(
        orientation === "horizontal"
          ? "flex flex-wrap items-center gap-4"
          : "grid w-full gap-2",
        className
      )}
      {...props}
    />
  )
}

function RadioGroupItem({
  className,
  glass,
  ...props
}: RadioPrimitive.Root.Props & LiquidGlassProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "control",
    solidClassName:
      "border-input hover:border-foreground/30 group-has-[:focus-visible]/field-label:not-data-checked:border-input dark:bg-input/30",
    glassClassName: "data-checked:glass-sheen",
  })

  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      data-glass={resolvedGlass.dataGlass}
      className={cn(
        "group/radio-group-item peer relative flex aspect-square size-4 shrink-0 items-center justify-center rounded-full border transition-[color,background-color,border-color,box-shadow,scale] duration-150 ease-[var(--ease-liquid)] outline-none group-has-[:focus-visible]/field-label:shadow-none group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring/65 focus-visible:shadow-focus aria-invalid:border-destructive/70 aria-invalid:shadow-focus-destructive aria-invalid:aria-checked:border-primary motion-safe:active:scale-90 motion-reduce:transition-none dark:aria-invalid:border-destructive/60 pointer-coarse:after:-inset-3.5 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary dark:data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-50",
        resolvedGlass.className,
        className
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="flex liquid-pop items-center justify-center"
      >
        <span className="size-2 rounded-full bg-primary-foreground" />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  )
}

export { RadioGroup, RadioGroupItem }
