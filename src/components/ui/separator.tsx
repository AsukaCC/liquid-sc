import * as React from "react"
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { cn } from "cn"

function Separator({
  className,
  orientation = "horizontal",
  variant = "solid",
  label,
  labelPosition = "center",
  ...props
}: SeparatorPrimitive.Props & {
  variant?: "solid" | "dashed" | "dotted"
  /** Optional inline text/node rendered inside a horizontal separator. */
  label?: React.ReactNode
  labelPosition?: "start" | "center" | "end"
}) {
  const lineVariantClass =
    variant === "solid"
      ? "bg-border data-horizontal:h-px data-vertical:w-px"
      : cn(
          "border-border bg-transparent data-horizontal:h-0 data-horizontal:border-t data-vertical:w-0 data-vertical:border-s",
          variant === "dashed" ? "border-dashed" : "border-dotted"
        )

  if (label != null && orientation === "horizontal") {
    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        data-slot="separator"
        data-orientation="horizontal"
        data-variant={variant}
        className={cn(
          "flex w-full items-center gap-3 text-xs text-muted-foreground select-none",
          className
        )}
        {...(props as React.ComponentProps<"div">)}
      >
        {labelPosition !== "start" ? (
          <span
            aria-hidden="true"
            data-orientation="horizontal"
            className={cn("flex-1", lineVariantClass)}
          />
        ) : null}
        <span data-slot="separator-label" className="shrink-0">
          {label}
        </span>
        {labelPosition !== "end" ? (
          <span
            aria-hidden="true"
            data-orientation="horizontal"
            className={cn("flex-1", lineVariantClass)}
          />
        ) : null}
      </div>
    )
  }

  return (
    <SeparatorPrimitive
      data-slot="separator"
      data-variant={variant}
      orientation={orientation}
      className={cn(
        "shrink-0 data-horizontal:w-full data-vertical:self-stretch",
        lineVariantClass,
        className
      )}
      {...props}
    />
  )
}

export { Separator }
