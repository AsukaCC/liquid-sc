"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn } from "cn"

import { Spinner } from "@/components/ui/spinner"
import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

function Switch({
  className,
  size = "default",
  loading = false,
  disabled,
  glass,
  ...props
}: SwitchPrimitive.Root.Props &
  LiquidGlassProps & {
    size?: "sm" | "default"
    /** Show a compact spinner inside the thumb and disable interaction. */
    loading?: boolean
  }) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "control",
    solidClassName:
      "border-transparent data-checked:bg-primary data-unchecked:bg-foreground/22 dark:data-unchecked:bg-foreground/26",
    glassClassName:
      "border data-checked:border-primary data-checked:bg-primary data-checked:glass-sheen",
  })

  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      data-glass={resolvedGlass.dataGlass}
      data-loading={loading ? "" : undefined}
      aria-busy={loading || undefined}
      disabled={Boolean(disabled || loading)}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full border p-0.5 transition-[background-color,border-color,box-shadow] duration-200 ease-[var(--ease-liquid)] outline-none group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:shadow-none group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring/65 focus-visible:shadow-focus aria-invalid:border-destructive/70 aria-invalid:shadow-focus-destructive data-[size=default]:h-5 data-[size=default]:w-9 data-[size=sm]:h-4 data-[size=sm]:w-7 motion-reduce:transition-none dark:aria-invalid:border-destructive/60 pointer-coarse:after:-inset-3.5 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        resolvedGlass.className,
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none flex items-center justify-center rounded-full shadow-xs ring-0 transition-[translate,scale,background-color,border-color,box-shadow,backdrop-filter] duration-240 ease-[var(--ease-liquid-spring)] group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 motion-safe:group-not-data-disabled/switch:group-active/switch:scale-x-120 motion-safe:group-not-data-disabled/switch:group-active/switch:liquid-thumb-glass motion-reduce:transition-none data-checked:origin-right data-checked:translate-x-[calc(100%-2px)] rtl:data-checked:origin-left rtl:data-checked:-translate-x-[calc(100%-2px)] data-unchecked:origin-left data-unchecked:translate-x-0 rtl:data-unchecked:origin-right",
          resolvedGlass.enabled
            ? "bg-primary-foreground shadow-sm"
            : "bg-card dark:data-checked:bg-primary-foreground dark:data-unchecked:bg-foreground"
        )}
      >
        {loading ? (
          <Spinner
            aria-hidden="true"
            className="size-2.5 text-muted-foreground group-data-[size=sm]/switch:size-2"
          />
        ) : null}
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  )
}

export { Switch }
