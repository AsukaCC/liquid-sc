import { cn } from "cn"

function Skeleton({
  className,
  variant = "default",
  animation = "pulse",
  ...props
}: React.ComponentProps<"div"> & {
  variant?: "default" | "circular" | "text"
  animation?: "pulse" | "shimmer" | "none"
}) {
  return (
    <div
      data-slot="skeleton"
      data-variant={variant}
      data-animation={animation}
      aria-hidden="true"
      className={cn(
        "bg-muted",
        variant === "circular"
          ? "rounded-full"
          : variant === "text"
            ? "h-4 rounded-sm"
            : "rounded-md",
        animation === "pulse" && "animate-pulse motion-reduce:animate-none",
        animation === "shimmer" && "liquid-shimmer",
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
