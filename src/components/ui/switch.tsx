"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn } from "cn"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

function Switch({
  className,
  size = "default",
  glass,
  ...props
}: SwitchPrimitive.Root.Props &
  LiquidGlassProps & {
    size?: "sm" | "default"
  }) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "control",
    solidClassName:
      "border-transparent data-checked:bg-primary data-unchecked:bg-input dark:data-unchecked:bg-input/80",
    glassClassName:
      "border data-checked:bg-primary/85 data-checked:glass-sheen",
  })

  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      data-glass={resolvedGlass.dataGlass}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full border transition-all outline-none group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 pointer-coarse:after:-inset-3 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=default]:h-[18.4px] data-[size=default]:w-[32px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px] dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        resolvedGlass.className,
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block rounded-full bg-background shadow-[0_1px_3px_oklch(0_0_0/0.2)] ring-0 transition-[transform,width,background-color,box-shadow] duration-250 ease-[var(--ease-spring)] motion-reduce:transition-none group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 motion-safe:group-active/switch:group-data-[size=default]/switch:w-[1.15rem] motion-safe:group-active/switch:bg-white/85 motion-safe:group-active/switch:shadow-[0_2px_8px_oklch(0_0_0/0.24)] group-data-[size=default]/switch:data-checked:translate-x-[calc(100%-2px)] rtl:group-data-[size=default]/switch:data-checked:-translate-x-[calc(100%-2px)] group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)] rtl:group-data-[size=sm]/switch:data-checked:-translate-x-[calc(100%-2px)] dark:data-checked:bg-primary-foreground group-data-[size=default]/switch:data-unchecked:translate-x-0 group-data-[size=sm]/switch:data-unchecked:translate-x-0 dark:data-unchecked:bg-foreground",
          resolvedGlass.enabled &&
            "glass-sheen bg-white/95 shadow-[0_2px_6px_oklch(0_0_0/0.22)] dark:bg-white/90"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
