"use client"

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

function Accordion({
  className,
  glass,
  ...props
}: AccordionPrimitive.Root.Props & LiquidGlassProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    glassClassName: "rounded-2xl px-4",
  })

  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      data-glass={resolvedGlass.dataGlass}
      className={cn("flex w-full flex-col", resolvedGlass.className, className)}
      {...props}
    />
  )
}

function AccordionItem({
  className,
  glass,
  ...props
}: AccordionPrimitive.Item.Props & LiquidGlassProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    solidClassName: "not-last:border-b",
    glassClassName: "rounded-xl px-4 not-last:mb-2",
  })

  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      data-glass={resolvedGlass.dataGlass}
      className={cn(resolvedGlass.className, className)}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger relative flex flex-1 items-start justify-between rounded-lg border border-transparent py-2.5 text-start text-sm font-medium transition-[color,background-color,border-color,box-shadow] duration-150 ease-[var(--ease-liquid)] outline-none hover:underline focus-visible:border-ring/65 focus-visible:shadow-focus aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:mt-0.5 **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:text-muted-foreground motion-reduce:transition-none pointer-coarse:py-3",
          className
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon
          aria-hidden="true"
          data-slot="accordion-trigger-icon"
          className="pointer-events-none shrink-0 transition-transform duration-250 ease-[var(--ease-liquid)] group-aria-expanded/accordion-trigger:rotate-180 motion-reduce:transition-none"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="h-(--accordion-panel-height) overflow-hidden text-sm transition-[height,opacity] duration-260 ease-[var(--ease-liquid)] data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0 motion-reduce:transition-none"
      {...props}
    >
      <div
        className={cn(
          "pt-0 pb-2.5 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
