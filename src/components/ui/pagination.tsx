"use client"

import * as React from "react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { useLiquidLocale } from "@/components/ui/locale"
import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
} from "lucide-react"

function Pagination({
  className,
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<"nav">) {
  const { messages } = useLiquidLocale()

  return (
    <nav
      aria-label={ariaLabel ?? messages.pagination}
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  )
}

function PaginationContent({
  className,
  glass,
  ...props
}: React.ComponentProps<"ul"> & LiquidGlassProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "bar",
    glassClassName: "rounded-xl border border-transparent p-1",
  })

  return (
    <ul
      data-slot="pagination-content"
      data-glass={resolvedGlass.dataGlass}
      className={cn(
        "flex items-center gap-0.5",
        resolvedGlass.className,
        className
      )}
      {...props}
    />
  )
}

function PaginationItem({ ...props }: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />
}

type PaginationLinkProps = {
  isActive?: boolean
  disabled?: boolean
} & Pick<React.ComponentProps<typeof Button>, "size" | "glass"> &
  React.ComponentProps<"a">

function PaginationLink({
  className,
  isActive,
  disabled = false,
  size = "icon",
  glass,
  onClick,
  tabIndex,
  ...props
}: PaginationLinkProps) {
  return (
    <Button
      variant={isActive ? "default" : "ghost"}
      size={size}
      glass={glass}
      disabled={disabled}
      className={cn(
        isActive
          ? "font-semibold shadow-xs hover:bg-primary/90 hover:text-primary-foreground"
          : "text-muted-foreground hover:text-foreground",
        disabled && "pointer-events-none opacity-50",
        className
      )}
      nativeButton={false}
      render={
        <a
          aria-current={isActive ? "page" : undefined}
          aria-disabled={disabled || undefined}
          tabIndex={disabled ? -1 : tabIndex}
          data-slot="pagination-link"
          data-active={isActive}
          data-disabled={disabled ? "" : undefined}
          onClick={(event) => {
            if (disabled) {
              event.preventDefault()
              return
            }
            onClick?.(event)
          }}
          {...props}
        />
      }
    />
  )
}

function PaginationPrevious({
  className,
  text,
  ...props
}: React.ComponentProps<typeof PaginationLink> & { text?: string }) {
  const { messages } = useLiquidLocale()

  return (
    <PaginationLink
      aria-label={messages.previousPageLabel}
      size="default"
      className={cn("ps-1.5!", className)}
      {...props}
    >
      <ChevronLeftIcon data-icon="inline-start" className="rtl:rotate-180" />
      <span className="hidden sm:block">{text ?? messages.previous}</span>
    </PaginationLink>
  )
}

function PaginationNext({
  className,
  text,
  ...props
}: React.ComponentProps<typeof PaginationLink> & { text?: string }) {
  const { messages } = useLiquidLocale()

  return (
    <PaginationLink
      aria-label={messages.nextPageLabel}
      size="default"
      className={cn("pe-1.5!", className)}
      {...props}
    >
      <span className="hidden sm:block">{text ?? messages.next}</span>
      <ChevronRightIcon data-icon="inline-end" className="rtl:rotate-180" />
    </PaginationLink>
  )
}

function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  const { messages } = useLiquidLocale()

  return (
    <span
      data-slot="pagination-ellipsis"
      className={cn(
        "flex size-8 items-center justify-center [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <MoreHorizontalIcon aria-hidden="true" />
      <span className="sr-only">{messages.morePages}</span>
    </span>
  )
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
}
