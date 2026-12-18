"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

function InputGroup({
  className,
  glass,
  ...props
}: React.ComponentProps<"div"> & LiquidGlassProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "input",
    solidClassName:
      "border-input hover:border-foreground/25 has-[[data-slot=input-group-control]:disabled]:bg-input/50 has-[[data-slot=input-control]:disabled]:bg-input/50 has-[[data-slot=textarea-control]:disabled]:bg-input/50 dark:bg-input/30 dark:has-[[data-slot=input-group-control]:disabled]:bg-input/80 dark:has-[[data-slot=input-control]:disabled]:bg-input/80 dark:has-[[data-slot=textarea-control]:disabled]:bg-input/80",
  })

  return (
    <div
      data-slot="input-group"
      data-glass={resolvedGlass.dataGlass}
      role="group"
      className={cn(
        "group/input-group relative flex h-8 w-full min-w-0 items-center rounded-lg border transition-[color,background-color,border-color,box-shadow] duration-200 ease-[var(--ease-liquid)] outline-none in-data-[slot=combobox-content]:focus-within:border-inherit! in-data-[slot=combobox-content]:focus-within:shadow-none! in-data-[slot=combobox-content]:focus-within:ring-0! has-[[data-slot=input-control]:disabled]:opacity-50 has-[[data-slot=input-group-control]_[data-slot=input-control]:focus-visible]:border-ring/65 has-[[data-slot=input-group-control]_[data-slot=input-control]:focus-visible]:shadow-focus has-[[data-slot=input-group-control]_[data-slot=textarea-control]:focus-visible]:border-ring/65 has-[[data-slot=input-group-control]_[data-slot=textarea-control]:focus-visible]:shadow-focus has-[[data-slot=input-group-control]:disabled]:opacity-50 has-[[data-slot=input-group-control]:focus-visible]:border-ring/65 has-[[data-slot=input-group-control]:focus-visible]:shadow-focus has-[[data-slot=textarea-control]:disabled]:opacity-50 has-[[data-slot][aria-invalid=true]]:border-destructive/70 has-[[data-slot][aria-invalid=true]]:shadow-focus-destructive has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-slot=input-group-control]>[data-slot=textarea-control]]:h-auto has-[>textarea]:h-auto motion-reduce:transition-none dark:has-[[data-slot][aria-invalid=true]]:border-destructive/60 pointer-coarse:h-10 has-[>[data-align=block-end]]:[&>[data-slot=input-group-control]]:pt-3 has-[>[data-align=block-start]]:[&>[data-slot=input-group-control]]:pb-3 has-[>[data-align=inline-end]]:[&>[data-slot=input-group-control]]:pe-1.5 has-[>[data-align=inline-start]]:[&>[data-slot=input-group-control]]:ps-1.5 has-[>[data-align=inline-end]]:[&>input]:pe-1.5 has-[>[data-align=inline-start]]:[&>input]:ps-1.5",
        resolvedGlass.className,
        className
      )}
      {...props}
    />
  )
}

const inputGroupAddonVariants = cva(
  "flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      align: {
        "inline-start":
          "order-first py-0 ps-2 has-[>button]:ps-1 has-[>kbd]:ms-[-0.15rem]",
        "inline-end":
          "order-last py-0 pe-2 has-[>button]:pe-1 has-[>kbd]:me-[-0.15rem]",
        "block-start":
          "order-first w-full justify-start px-2.5 pt-2 group-has-[>input]/input-group:pt-2 [.border-b]:pb-2",
        "block-end":
          "order-last w-full justify-start px-2.5 pb-2 group-has-[>input]/input-group:pb-2 [.border-t]:pt-2",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  }
)

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) {
          return
        }
        e.currentTarget.parentElement
          ?.querySelector<HTMLElement>("input, textarea")
          ?.focus()
      }}
      {...props}
    />
  )
}

const inputGroupButtonVariants = cva(
  "flex items-center gap-2 text-sm shadow-none",
  {
    variants: {
      size: {
        xs: "h-6 gap-1 rounded-[calc(var(--radius)-3px)] px-1.5 [&>svg:not([class*='size-'])]:size-3.5",
        sm: "",
        "icon-xs":
          "rounded-[calc(var(--radius)-3px)] [&_svg:not([class*='size-'])]:size-3.5",
        "icon-sm": "",
      },
    },
    defaultVariants: {
      size: "xs",
    },
  }
)

function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size" | "type"> &
  VariantProps<typeof inputGroupButtonVariants> & {
    type?: "button" | "submit" | "reset"
  }) {
  return (
    <Button
      type={type}
      size={size ?? "xs"}
      data-size={size}
      variant={variant}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  )
}

function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="input-group-text"
      className={cn(
        "flex items-center gap-2 text-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function InputGroupInput({
  className,
  passwordToggle = false,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input
      data-slot="input-group-control"
      passwordToggle={passwordToggle}
      className={cn(
        "flex-1 rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:shadow-none focus-visible:ring-0 disabled:bg-transparent has-[[data-slot=input-control]:disabled]:bg-transparent has-[[data-slot=input-control]:focus-visible]:shadow-none has-[[data-slot=input-control]:focus-visible]:ring-0 has-[[data-slot=input-control][aria-invalid=true]]:shadow-none has-[[data-slot=input-control][aria-invalid=true]]:ring-0 aria-invalid:shadow-none aria-invalid:ring-0 dark:bg-transparent dark:disabled:bg-transparent dark:has-[[data-slot=input-control]:disabled]:bg-transparent",
        className
      )}
      {...props}
    />
  )
}

function InputGroupTextarea({
  className,
  ...props
}: React.ComponentProps<typeof Textarea>) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(
        "flex-1 resize-none rounded-none border-0 bg-transparent py-2 shadow-none ring-0 focus-visible:shadow-none focus-visible:ring-0 disabled:bg-transparent has-[[data-slot=textarea-control]:disabled]:bg-transparent has-[[data-slot=textarea-control]:focus-visible]:shadow-none has-[[data-slot=textarea-control][aria-invalid=true]]:shadow-none aria-invalid:shadow-none aria-invalid:ring-0 dark:bg-transparent dark:disabled:bg-transparent dark:has-[[data-slot=textarea-control]:disabled]:bg-transparent",
        className
      )}
      {...props}
    />
  )
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
}
