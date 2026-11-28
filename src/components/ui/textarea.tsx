import * as React from "react"
import { cn } from "cn"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

function Textarea({
  className,
  glass,
  ...props
}: React.ComponentProps<"textarea"> & LiquidGlassProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "input",
    solidClassName: "border-input bg-transparent dark:bg-input/30",
  })

  return (
    <textarea
      data-slot="textarea"
      data-glass={resolvedGlass.dataGlass}
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-lg border px-2.5 py-2 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        resolvedGlass.className,
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
