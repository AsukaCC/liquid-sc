"use client"

import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { cva, type VariantProps } from "class-variance-authority"
import { MinusIcon, PlusIcon } from "lucide-react"
import { cn } from "cn"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

const numberInputGroupVariants = cva(
  "group/number-input inline-flex w-full items-center overflow-hidden rounded-lg border transition-[color,background-color,border-color,box-shadow] duration-200 ease-[var(--ease-liquid)] focus-within:border-ring/65 focus-within:shadow-focus has-aria-invalid:border-destructive/70 has-aria-invalid:shadow-focus-destructive motion-reduce:transition-none data-disabled:pointer-events-none data-disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "h-7 text-xs pointer-coarse:h-9",
        default: "h-8 text-sm pointer-coarse:h-10",
        lg: "h-9 text-sm pointer-coarse:h-11",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

export interface NumberInputProps
  extends
    Omit<NumberFieldPrimitive.Root.Props, "children">,
    VariantProps<typeof numberInputGroupVariants>,
    LiquidGlassProps {
  placeholder?: string
  inputClassName?: string
  groupClassName?: string
  decrementLabel?: string
  incrementLabel?: string
  showStepper?: boolean
  "aria-label"?: string
  "aria-labelledby"?: string
  "aria-describedby"?: string
  "aria-invalid"?: boolean | "true" | "false" | "grammar" | "spelling"
}

function NumberInput({
  className,
  groupClassName,
  inputClassName,
  size = "default",
  glass,
  placeholder,
  decrementLabel = "Decrease",
  incrementLabel = "Increase",
  showStepper = true,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: NumberInputProps) {
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "input",
    solidClassName:
      "border-input bg-transparent hover:border-foreground/25 dark:bg-input/30 dark:hover:border-foreground/30",
  })

  return (
    <NumberFieldPrimitive.Root
      data-slot="number-input"
      className={cn("inline-flex w-full max-w-44 flex-col", className)}
      {...props}
    >
      <NumberFieldPrimitive.Group
        data-slot="number-input-group"
        data-glass={resolvedGlass.dataGlass}
        className={cn(
          numberInputGroupVariants({ size }),
          resolvedGlass.className,
          groupClassName
        )}
      >
        {showStepper ? (
          <NumberFieldPrimitive.Decrement
            data-slot="number-input-decrement"
            aria-label={decrementLabel}
            className="inline-flex aspect-square h-full shrink-0 liquid-press items-center justify-center border-e border-border/60 text-muted-foreground outline-none select-none hover:bg-foreground/[0.06] hover:text-foreground disabled:pointer-events-none disabled:opacity-40 dark:hover:bg-white/[0.08]"
          >
            <MinusIcon aria-hidden="true" className="size-3.5" />
          </NumberFieldPrimitive.Decrement>
        ) : null}

        <NumberFieldPrimitive.Input
          data-slot="number-input-field"
          placeholder={placeholder}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={ariaDescribedBy}
          aria-invalid={ariaInvalid}
          className={cn(
            "h-full w-full min-w-0 flex-1 bg-transparent px-2.5 text-center font-medium tabular-nums outline-none placeholder:text-muted-foreground",
            !showStepper && "text-start",
            inputClassName
          )}
        />

        {showStepper ? (
          <NumberFieldPrimitive.Increment
            data-slot="number-input-increment"
            aria-label={incrementLabel}
            className="inline-flex aspect-square h-full shrink-0 liquid-press items-center justify-center border-s border-border/60 text-muted-foreground outline-none select-none hover:bg-foreground/[0.06] hover:text-foreground disabled:pointer-events-none disabled:opacity-40 dark:hover:bg-white/[0.08]"
          >
            <PlusIcon aria-hidden="true" className="size-3.5" />
          </NumberFieldPrimitive.Increment>
        ) : null}
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
}

const NumberInputRoot = NumberFieldPrimitive.Root
const NumberInputGroup = NumberFieldPrimitive.Group
const NumberInputField = NumberFieldPrimitive.Input
const NumberInputIncrement = NumberFieldPrimitive.Increment
const NumberInputDecrement = NumberFieldPrimitive.Decrement
const NumberInputScrubArea = NumberFieldPrimitive.ScrubArea
const NumberInputScrubAreaCursor = NumberFieldPrimitive.ScrubAreaCursor

export {
  NumberInput,
  NumberInputRoot,
  NumberInputGroup,
  NumberInputField,
  NumberInputIncrement,
  NumberInputDecrement,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
  numberInputGroupVariants,
}
