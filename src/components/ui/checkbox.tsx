"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { cn } from "cn"
import { CheckIcon } from "lucide-react"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

function Checkbox({
  className,
  glass,
  ...props
}: CheckboxPrimitive.Root.Props & LiquidGlassProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "control",
    solidClassName: "border-input dark:bg-input/30",
    glassClassName: "data-checked:glass-sheen",
  })

  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      data-glass={resolvedGlass.dataGlass}
      className={cn(
        "peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border transition-all duration-150 ease-[var(--ease-liquid)] motion-reduce:transition-none outline-none motion-safe:active:scale-90 group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-input after:absolute after:-inset-x-3 after:-inset-y-2 pointer-coarse:after:-inset-3.5 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary dark:data-checked:bg-primary",
        resolvedGlass.className,
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current liquid-pop [&>svg]:size-3.5"
      >
        <CheckIcon
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
