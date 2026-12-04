import * as React from "react"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> &
  LiquidGlassProps & {
    size?: "sm" | "default"
  }

function NativeSelect({
  className,
  size = "default",
  glass,
  ...props
}: NativeSelectProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "input",
    solidClassName: "border-input bg-transparent dark:bg-input/30 dark:hover:bg-input/50",
  })

  return (
    <div
      className={cn(
        "group/native-select relative w-fit has-[select:disabled]:opacity-50",
        className
      )}
      data-slot="native-select-wrapper"
      data-size={size}
      data-glass={resolvedGlass.dataGlass}
    >
      <select
        data-slot="native-select"
        data-size={size}
        data-glass={resolvedGlass.dataGlass}
        className={cn(
          "h-8 w-full min-w-0 appearance-none rounded-lg border py-1 pe-8 ps-2.5 text-sm transition-colors outline-none select-none pointer-coarse:h-10 selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=sm]:h-7 data-[size=sm]:pointer-coarse:h-9 data-[size=sm]:rounded-[min(var(--radius-md),10px)] data-[size=sm]:py-0.5 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
          resolvedGlass.className
        )}
        {...props}
      />
      <ChevronDownIcon className="pointer-events-none absolute top-1/2 end-2.5 size-4 -translate-y-1/2 text-muted-foreground select-none" aria-hidden="true" data-slot="native-select-icon" />
    </div>
  )
}

function NativeSelectOption({
  className,
  ...props
}: React.ComponentProps<"option">) {
  return (
    <option
      data-slot="native-select-option"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  )
}

function NativeSelectOptGroup({
  className,
  ...props
}: React.ComponentProps<"optgroup">) {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  )
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption }
