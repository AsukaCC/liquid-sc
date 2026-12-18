import { cn } from "cn"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

function Kbd({
  className,
  glass,
  ...props
}: React.ComponentProps<"kbd"> & LiquidGlassProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "control",
    solidClassName: "bg-muted",
    glassClassName: "border text-foreground",
  })

  return (
    <kbd
      data-slot="kbd"
      data-glass={resolvedGlass.dataGlass}
      className={cn(
        "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm px-1 font-sans text-xs font-medium text-muted-foreground select-none in-data-[slot=tooltip-content]:bg-background/20 in-data-[slot=tooltip-content]:text-background in-data-[slot=tooltip-content]:in-data-[glass=clear]:bg-muted/75 in-data-[slot=tooltip-content]:in-data-[glass=clear]:text-popover-foreground in-data-[slot=tooltip-content]:in-data-[glass=regular]:bg-muted/75 in-data-[slot=tooltip-content]:in-data-[glass=regular]:text-popover-foreground in-data-[slot=tooltip-content]:in-data-[glass=thick]:bg-muted/75 in-data-[slot=tooltip-content]:in-data-[glass=thick]:text-popover-foreground dark:in-data-[slot=tooltip-content]:bg-background/10 dark:in-data-[slot=tooltip-content]:in-data-[glass=clear]:bg-muted/75 dark:in-data-[slot=tooltip-content]:in-data-[glass=regular]:bg-muted/75 dark:in-data-[slot=tooltip-content]:in-data-[glass=thick]:bg-muted/75 [&_svg:not([class*='size-'])]:size-3",
        resolvedGlass.className,
        className
      )}
      {...props}
    />
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

export { Kbd, KbdGroup }
