import * as React from "react"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> &
  LiquidGlassProps & {
    size?: "sm" | "default" | "lg"
    /** Extra classes forwarded directly to the inner `<select>` element. */
    selectClassName?: string
  }

function NativeSelect({
  className,
  selectClassName,
  size = "default",
  glass,
  ...props
}: NativeSelectProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "input",
    solidClassName:
      "border-input bg-transparent hover:border-foreground/25 disabled:bg-input/50 dark:bg-input/30 dark:hover:bg-input/50 dark:disabled:bg-input/80",
  })

  return (
    <div
      className={cn(
        "group/native-select relative w-fit has-[select:disabled]:opacity-50",
        className
      )}
      data-slot="native-select-wrapper"
      data-size={size}
    >
      <select
        data-slot="native-select"
        data-size={size}
        data-glass={resolvedGlass.dataGlass}
        className={cn(
          "h-8 w-full min-w-0 appearance-none rounded-lg border py-1 ps-2.5 pe-8 text-sm transition-[color,background-color,border-color,box-shadow] duration-200 ease-[var(--ease-liquid)] outline-none select-none focus-visible:border-ring/65 focus-visible:shadow-focus disabled:pointer-events-none disabled:cursor-not-allowed aria-invalid:border-destructive/70 aria-invalid:shadow-focus-destructive data-[size=lg]:h-9 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] data-[size=sm]:py-0.5 motion-reduce:transition-none dark:aria-invalid:border-destructive/60 pointer-coarse:h-10 data-[size=lg]:pointer-coarse:h-11 data-[size=sm]:pointer-coarse:h-9",
          resolvedGlass.className,
          selectClassName
        )}
        {...props}
      />
      <ChevronDownIcon
        className="pointer-events-none absolute end-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground select-none"
        aria-hidden="true"
        data-slot="native-select-icon"
      />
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
