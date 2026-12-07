"use client"

import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Loader2Icon } from "lucide-react"

import { useLiquidLocale } from "@/components/ui/locale"

const spinnerVariants = cva(
  "animate-spin motion-reduce:animate-[spin_1.8s_linear_infinite]",
  {
    variants: {
      size: {
        xs: "size-3",
        sm: "size-3.5",
        default: "size-4",
        lg: "size-5",
        xl: "size-6",
      },
      variant: {
        default: "text-current",
        primary: "text-primary",
        muted: "text-muted-foreground",
      },
    },
    defaultVariants: {
      size: "default",
      variant: "default",
    },
  }
)

function Spinner({
  className,
  size = "default",
  variant = "default",
  ...props
}: React.ComponentProps<"svg"> & VariantProps<typeof spinnerVariants>) {
  const { messages } = useLiquidLocale()

  return (
    <Loader2Icon
      data-slot="spinner"
      data-size={size}
      role="status"
      aria-label={messages.loading}
      className={cn(spinnerVariants({ size, variant }), className)}
      {...props}
    />
  )
}

export { Spinner, spinnerVariants }
