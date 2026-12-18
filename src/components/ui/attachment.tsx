"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useLiquidLocale } from "@/components/ui/locale"
import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

const attachmentVariants = cva(
  "group/attachment relative flex w-fit max-w-full min-w-0 shrink-0 flex-wrap overflow-hidden rounded-xl text-card-foreground transition-[color,background-color,border-color,box-shadow,transform] duration-150 ease-[var(--ease-liquid)] has-[>a:focus-visible,>button:focus-visible]:border-ring/65 has-[>a:focus-visible,>button:focus-visible]:shadow-focus motion-reduce:transition-none",
  {
    variants: {
      size: {
        default:
          "gap-2 text-sm has-data-[slot=attachment-content]:px-2.5 has-data-[slot=attachment-content]:py-2 has-data-[slot=attachment-media]:p-2",
        sm: "gap-2.5 text-xs has-data-[slot=attachment-content]:px-2 has-data-[slot=attachment-content]:py-1.5 has-data-[slot=attachment-media]:p-1.5",
        xs: "gap-1.5 rounded-lg text-xs has-data-[slot=attachment-content]:px-1.5 has-data-[slot=attachment-content]:py-1 has-data-[slot=attachment-media]:p-1",
      },
      orientation: {
        horizontal: "min-w-40 items-center",
        vertical: "w-24 flex-col has-data-[slot=attachment-content]:w-30",
      },
    },
  }
)

function Attachment({
  className,
  state = "done",
  size = "default",
  orientation = "horizontal",
  progress,
  glass,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof attachmentVariants> &
  LiquidGlassProps & {
    state?: "idle" | "uploading" | "processing" | "error" | "done"
    /** Optional determinate upload progress (0–100) displayed as a bottom hairline bar. */
    progress?: number
  }) {
  const { messages } = useLiquidLocale()
  const resolvedGlass = resolveLiquidGlass(glass, {
    solidClassName:
      "border bg-card has-[>a,>button]:hover:bg-muted/50 data-[state=error]:border-destructive/30 data-[state=idle]:border-dashed",
    glassClassName:
      "has-[>a,>button]:hover:bg-(--glass-control-hover-fill) data-[state=error]:[--glass-edge:color-mix(in_oklch,var(--destructive)_35%,transparent)]",
  })
  const clampedProgress =
    typeof progress === "number"
      ? Math.min(100, Math.max(0, progress))
      : undefined
  const showIndeterminate =
    state === "processing" ||
    (state === "uploading" && clampedProgress === undefined)

  return (
    <div
      data-slot="attachment"
      data-state={state}
      data-size={size}
      data-orientation={orientation}
      data-glass={resolvedGlass.dataGlass}
      aria-busy={state === "uploading" || state === "processing" || undefined}
      className={cn(
        resolvedGlass.className,
        attachmentVariants({ size, orientation }),
        className
      )}
      {...props}
    >
      {children}
      {(clampedProgress !== undefined && state === "uploading") ||
      showIndeterminate ? (
        <span
          role="progressbar"
          aria-label={messages.loading}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={clampedProgress}
          data-slot="attachment-progress"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 overflow-hidden bg-muted/60"
        >
          <span
            style={
              clampedProgress !== undefined
                ? { width: `${clampedProgress}%` }
                : undefined
            }
            className={cn(
              "block h-full bg-primary transition-[width] duration-200 ease-[var(--ease-liquid)] motion-reduce:transition-none",
              showIndeterminate && "liquid-progress-indeterminate"
            )}
          />
        </span>
      ) : null}
    </div>
  )
}

const attachmentMediaVariants = cva(
  "relative flex aspect-square w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted text-foreground group-data-[orientation=vertical]/attachment:w-full group-data-[size=sm]/attachment:w-8 group-data-[size=xs]/attachment:w-7 group-data-[size=xs]/attachment:rounded-md group-data-[state=error]/attachment:bg-destructive/10 group-data-[state=error]/attachment:text-destructive group-data-[orientation=vertical]/attachment:*:data-[slot=spinner]:size-6! [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 group-data-[orientation=vertical]/attachment:[&_svg:not([class*='size-'])]:size-6 group-data-[size=xs]/attachment:[&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      variant: {
        icon: "",
        image:
          "opacity-60 transition-opacity duration-200 ease-[var(--ease-liquid)] group-data-[state=done]/attachment:opacity-100 group-data-[state=idle]/attachment:opacity-100 motion-reduce:transition-none *:[img]:aspect-square *:[img]:w-full *:[img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "icon",
    },
  }
)

function AttachmentMedia({
  className,
  variant = "icon",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof attachmentMediaVariants>) {
  return (
    <div
      data-slot="attachment-media"
      data-variant={variant}
      className={cn(attachmentMediaVariants({ variant }), className)}
      {...props}
    />
  )
}

function AttachmentContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-content"
      className={cn(
        "max-w-full min-w-0 flex-1 leading-tight group-data-[orientation=vertical]/attachment:px-1",
        className
      )}
      {...props}
    />
  )
}

function AttachmentTitle({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="attachment-title"
      className={cn(
        "block max-w-full min-w-0 truncate font-medium group-data-[state=processing]/attachment:shimmer group-data-[state=uploading]/attachment:shimmer",
        className
      )}
      {...props}
    />
  )
}

function AttachmentDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="attachment-description"
      className={cn(
        "mt-0.5 block max-w-full min-w-0 truncate text-xs text-muted-foreground group-data-[state=error]/attachment:text-destructive",
        className
      )}
      {...props}
    />
  )
}

function AttachmentActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-actions"
      className={cn(
        "relative z-20 flex shrink-0 items-center group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:end-3 group-data-[orientation=vertical]/attachment:top-3 group-data-[orientation=vertical]/attachment:gap-1",
        className
      )}
      {...props}
    />
  )
}

function AttachmentAction({
  className,
  variant,
  size = "icon-xs",
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="attachment-action"
      variant={variant ?? "ghost"}
      size={size}
      className={cn(className)}
      {...props}
    />
  )
}

function AttachmentRemove({
  className,
  variant = "ghost",
  size = "icon-xs",
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { messages } = useLiquidLocale()

  return (
    <Button
      data-slot="attachment-remove"
      variant={variant}
      size={size}
      aria-label={ariaLabel ?? messages.remove}
      className={cn(
        "relative group-data-[orientation=vertical]/attachment:glass-control group-data-[orientation=vertical]/attachment:rounded-full group-data-[orientation=vertical]/attachment:border after:absolute after:-inset-2",
        className
      )}
      {...props}
    >
      <XIcon aria-hidden="true" />
    </Button>
  )
}

function AttachmentTrigger({
  className,
  render,
  type,
  ...props
}: useRender.ComponentProps<"button">) {
  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        type: render ? type : (type ?? "button"),
        className: cn("absolute inset-0 z-10 outline-none", className),
      },
      props
    ),
    render,
    state: {
      slot: "attachment-trigger",
    },
  })
}

function AttachmentGroup({
  className,
  layout = "scroll",
  ...props
}: React.ComponentProps<"div"> & {
  layout?: "scroll" | "wrap"
}) {
  return (
    <div
      data-slot="attachment-group"
      data-layout={layout}
      className={cn(
        layout === "wrap"
          ? "flex min-w-0 flex-wrap gap-2.5 py-2"
          : "no-scrollbar flex min-w-0 scroll-fade-x snap-x snap-mandatory scroll-px-1 gap-3 overflow-x-auto overscroll-x-contain py-2 *:data-[slot=attachment]:flex-none *:data-[slot=attachment]:snap-start",
        className
      )}
      {...props}
    />
  )
}

export {
  Attachment,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
  AttachmentActions,
  AttachmentAction,
  AttachmentRemove,
  AttachmentTrigger,
  attachmentVariants,
  attachmentMediaVariants,
}
