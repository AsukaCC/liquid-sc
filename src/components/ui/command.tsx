"use client"

import * as React from "react"
import { Command as CommandPrimitive } from "cmdk"
import { cn } from "cn"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group"
import { useLiquidLocale } from "@/components/ui/locale"
import { Spinner } from "@/components/ui/spinner"
import { SearchIcon, CheckIcon, XIcon } from "lucide-react"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

function Command({
  className,
  glass,
  ...props
}: React.ComponentProps<typeof CommandPrimitive> & LiquidGlassProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    solidClassName: "bg-popover in-data-[slot=dialog-content]:bg-transparent",
  })

  return (
    <CommandPrimitive
      data-slot="command"
      data-glass={resolvedGlass.dataGlass}
      className={cn(
        "flex size-full flex-col overflow-hidden rounded-xl! p-1 text-popover-foreground",
        resolvedGlass.className,
        className
      )}
      {...props}
    />
  )
}

function CommandDialog({
  title,
  description,
  children,
  className,
  showCloseButton = false,
  glass = true,
  ...props
}: Omit<React.ComponentProps<typeof Dialog>, "children"> &
  LiquidGlassProps & {
    title?: string
    description?: string
    className?: string
    showCloseButton?: boolean
    children: React.ReactNode
  }) {
  const { messages } = useLiquidLocale()

  return (
    <Dialog {...props}>
      <DialogContent
        glass={glass}
        className={cn(
          "top-[42%] max-h-[min(74dvh,calc(100dvh-2rem))] overflow-hidden rounded-2xl! p-0",
          className
        )}
        showCloseButton={showCloseButton}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{title ?? messages.commandPalette}</DialogTitle>
          <DialogDescription>
            {description ?? messages.commandSearchDescription}
          </DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({
  className,
  clearable = false,
  loading = false,
  onClear,
  value,
  onValueChange,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input> & {
  clearable?: boolean
  loading?: boolean
  onClear?: () => void
}) {
  const { messages } = useLiquidLocale()
  const inputRef = React.useRef<HTMLInputElement | null>(null)
  const [internalHasValue, setInternalHasValue] = React.useState(false)
  const isControlled = value !== undefined
  const hasValue = isControlled ? String(value).length > 0 : internalHasValue
  const showClear = clearable && hasValue && !props.disabled

  return (
    <div data-slot="command-input-wrapper" className="p-1 pb-0">
      <InputGroup className="rounded-lg! border-border/70 bg-foreground/4 focus-within:border-ring/65 focus-within:shadow-focus *:data-[slot=input-group-addon]:ps-2! dark:bg-foreground/6">
        <CommandPrimitive.Input
          ref={inputRef}
          data-slot="command-input"
          value={value}
          onValueChange={(next) => {
            if (!isControlled) setInternalHasValue(next.length > 0)
            onValueChange?.(next)
          }}
          className={cn(
            "w-full bg-transparent text-sm outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          {...props}
        />
        <InputGroupAddon>
          <SearchIcon
            aria-hidden="true"
            className="size-4 shrink-0 opacity-60"
          />
        </InputGroupAddon>
        {(loading || showClear) && (
          <InputGroupAddon align="inline-end">
            {showClear && (
              <button
                type="button"
                aria-label={messages.clearInput}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  const node = inputRef.current
                  if (node) {
                    const setter = Object.getOwnPropertyDescriptor(
                      window.HTMLInputElement.prototype,
                      "value"
                    )?.set
                    setter?.call(node, "")
                    node.dispatchEvent(new Event("input", { bubbles: true }))
                    node.focus()
                  }
                  if (!isControlled) setInternalHasValue(false)
                  onValueChange?.("")
                  onClear?.()
                }}
                className="relative inline-flex size-5 liquid-press items-center justify-center rounded-sm text-muted-foreground outline-none after:absolute after:-inset-2 hover:bg-foreground/8 hover:text-foreground focus-visible:shadow-focus"
              >
                <XIcon aria-hidden="true" className="size-3.5 liquid-pop" />
              </button>
            )}
            {loading && (
              <Spinner
                aria-hidden="true"
                className="size-3.5 text-muted-foreground"
              />
            )}
          </InputGroupAddon>
        )}
      </InputGroup>
    </div>
  )
}

function CommandLoading({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Loading>) {
  return (
    <CommandPrimitive.Loading
      data-slot="command-loading"
      className={cn(
        "py-6 text-center text-sm text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function CommandList({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        "scrollbar-thin max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto overscroll-contain outline-none",
        className
      )}
      {...props}
    />
  )
}

function CommandEmpty({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn("py-6 text-center text-sm", className)}
      {...props}
    />
  )
}

function CommandGroup({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "overflow-hidden p-1 text-foreground **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:py-1.5 **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:font-medium **:[[cmdk-group-heading]]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn("-mx-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function CommandItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "group/command-item relative flex cursor-default items-center gap-2 rounded-lg px-2 py-1.5 text-sm outline-hidden transition-colors duration-150 ease-[var(--ease-liquid)] select-none in-data-[slot=dialog-content]:rounded-lg! data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 motion-reduce:transition-none pointer-coarse:py-2 data-selected:bg-(--glass-menu-hover) data-selected:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-selected:*:[svg]:text-foreground",
        className
      )}
      {...props}
    >
      {children}
      <CheckIcon
        aria-hidden="true"
        className="ms-auto text-link opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:opacity-100"
      />
    </CommandPrimitive.Item>
  )
}

function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "ms-auto text-xs tracking-widest text-muted-foreground group-data-selected/command-item:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandLoading,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
}
