"use client"

import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cn } from "cn"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

const PROGRESS_SIZE_CLASS = {
  sm: "h-1",
  default: "h-1.5",
  lg: "h-2.5",
} as const

const PROGRESS_VARIANT_CLASS = {
  default: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
  info: "bg-info",
} as const

function Progress({
  className,
  trackClassName,
  indicatorClassName,
  children,
  value,
  size = "default",
  variant = "default",
  glass,
  ...props
}: ProgressPrimitive.Root.Props &
  LiquidGlassProps & {
    size?: keyof typeof PROGRESS_SIZE_CLASS
    variant?: keyof typeof PROGRESS_VARIANT_CLASS
    trackClassName?: string
    indicatorClassName?: string
  }) {
  const resolvedSheen = resolveLiquidGlass(glass, {
    surface: "sheen",
  })

  return (
    <ProgressPrimitive.Root
      value={value}
      data-slot="progress"
      data-size={size}
      data-variant={variant}
      className={cn("flex w-full flex-wrap gap-3", className)}
      {...props}
    >
      {children}
      <ProgressTrack
        glass={glass}
        className={cn(PROGRESS_SIZE_CLASS[size], trackClassName)}
      >
        <ProgressIndicator
          className={cn(
            PROGRESS_VARIANT_CLASS[variant],
            resolvedSheen.className,
            indicatorClassName
          )}
        />
      </ProgressTrack>
    </ProgressPrimitive.Root>
  )
}

function ProgressTrack({
  className,
  glass,
  ...props
}: ProgressPrimitive.Track.Props & LiquidGlassProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "control",
    solidClassName: "bg-muted",
    glassClassName: "border",
  })

  return (
    <ProgressPrimitive.Track
      className={cn(
        "relative flex h-1.5 w-full items-center overflow-x-hidden rounded-full",
        resolvedGlass.className,
        className
      )}
      data-slot="progress-track"
      data-glass={resolvedGlass.dataGlass}
      {...props}
    />
  )
}

function ProgressIndicator({
  className,
  ...props
}: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn(
        "h-full rounded-full bg-primary transition-[width,transform] duration-300 ease-[var(--ease-liquid)] data-indeterminate:liquid-progress-indeterminate motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      className={cn("text-sm font-medium", className)}
      data-slot="progress-label"
      {...props}
    />
  )
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      className={cn(
        "ms-auto text-sm text-muted-foreground tabular-nums",
        className
      )}
      data-slot="progress-value"
      {...props}
    />
  )
}

export {
  Progress,
  ProgressTrack,
  ProgressIndicator,
  ProgressLabel,
  ProgressValue,
}
