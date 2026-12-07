import * as React from "react"
import { cn } from "cn"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

function Table({
  className,
  containerClassName,
  striped = false,
  stickyHeader = false,
  density = "default",
  glass,
  ...props
}: React.ComponentProps<"table"> &
  LiquidGlassProps & {
    /** Extra classes applied to the scrollable outer container. */
    containerClassName?: string
    /** Alternate subtle row tinting in the table body. */
    striped?: boolean
    /** Keep the table header pinned to the top while scrolling. */
    stickyHeader?: boolean
    /** Row padding density preset. */
    density?: "compact" | "default" | "spacious"
  }) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    glassClassName: "rounded-xl",
  })

  return (
    <div
      data-slot="table-container"
      data-glass={resolvedGlass.dataGlass}
      data-striped={striped ? "" : undefined}
      data-sticky-header={stickyHeader ? "" : undefined}
      data-density={density}
      className={cn(
        "group/table relative w-full overflow-x-auto",
        resolvedGlass.className,
        containerClassName
      )}
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn(
        "group-data-sticky-header/table:sticky group-data-sticky-header/table:top-0 group-data-sticky-header/table:z-10 group-data-sticky-header/table:glass-bar [&_tr]:border-b",
        className
      )}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn(
        "[&_tr:last-child]:border-0 group-data-striped/table:[&_tr:nth-child(even)]:bg-muted/30",
        className
      )}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t bg-muted/50 font-medium group-data-[glass]/table:bg-muted/25 group-data-[glass=off]/table:bg-muted/50 [&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b transition-colors hover:bg-muted/50 in-[thead]:hover:bg-transparent has-aria-expanded:bg-muted/50 data-[state=selected]:bg-primary/8 dark:data-[state=selected]:bg-primary/14",
        className
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-10 px-2 text-start align-middle font-medium whitespace-nowrap text-foreground group-data-[density=compact]/table:h-8 group-data-[density=compact]/table:px-2 group-data-[density=compact]/table:text-xs group-data-[density=spacious]/table:h-12 group-data-[density=spacious]/table:px-3 [&:has([role=checkbox])]:pe-0",
        className
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "p-2 align-middle whitespace-nowrap group-data-[density=compact]/table:px-2 group-data-[density=compact]/table:py-1 group-data-[density=compact]/table:text-xs group-data-[density=spacious]/table:px-3 group-data-[density=spacious]/table:py-3 [&:has([role=checkbox])]:pe-0",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
