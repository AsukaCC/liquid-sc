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
          "group/accordion-trigger relative flex flex-1 items-start justify-between rounded-lg border border-transparent py-2.5 text-start text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:after:border-ring aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:text-muted-foreground",
          className
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon
          data-slot="accordion-trigger-icon"
          className="pointer-events-none shrink-0 transition-transform duration-250 ease-[var(--ease-liquid)] group-aria-expanded/accordion-trigger:rotate-180"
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
      className="h-(--accordion-panel-height) overflow-hidden text-sm transition-[height,opacity] duration-260 ease-[var(--ease-liquid)] motion-reduce:transition-none data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0"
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
