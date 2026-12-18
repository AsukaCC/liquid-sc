"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group"
import { cn } from "cn"
import { CheckIcon, MinusIcon } from "lucide-react"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

function CheckboxGroup({
  className,
  orientation = "vertical",
  ...props
}: CheckboxGroupPrimitive.Props & {
  orientation?: "vertical" | "horizontal"
}) {
  return (
    <CheckboxGroupPrimitive
      data-slot="checkbox-group"
      data-orientation={orientation}
      className={cn(
        orientation === "horizontal"
          ? "flex flex-wrap items-center gap-4"
          : "flex flex-col gap-2.5",
        className
      )}
      {...props}
    />
  )
}

function Checkbox({
  className,
  glass,
  indeterminate,
  ...props
}: CheckboxPrimitive.Root.Props & LiquidGlassProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "control",
    solidClassName:
      "border-input hover:border-foreground/30 group-has-[:focus-visible]/field-label:not-data-checked:not-data-indeterminate:border-input dark:bg-input/30",
    glassClassName: "data-checked:glass-sheen data-indeterminate:glass-sheen",
  })

  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      data-glass={resolvedGlass.dataGlass}
      indeterminate={indeterminate}
      className={cn(
        "group/checkbox peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border transition-[color,background-color,border-color,box-shadow,scale] duration-150 ease-[var(--ease-liquid)] outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:shadow-none group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring/65 focus-visible:shadow-focus aria-invalid:border-destructive/70 aria-invalid:shadow-focus-destructive aria-invalid:aria-checked:border-primary data-indeterminate:border-primary data-indeterminate:bg-primary data-indeterminate:text-primary-foreground motion-safe:active:scale-90 motion-reduce:transition-none dark:aria-invalid:border-destructive/60 dark:data-indeterminate:bg-primary pointer-coarse:after:-inset-3.5 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary dark:data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-50",
        resolvedGlass.className,
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid liquid-pop place-content-center text-current [&>svg]:size-3.5"
      >
        <MinusIcon
          aria-hidden="true"
          className="hidden group-data-indeterminate/checkbox:block"
        />
        <CheckIcon
          aria-hidden="true"
          className="group-data-indeterminate/checkbox:hidden"
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox, CheckboxGroup }
