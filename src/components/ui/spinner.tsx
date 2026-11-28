"use client"

import { cn } from "cn"
import { Loader2Icon } from "lucide-react"

import { useLiquidLocale } from "@/components/ui/locale"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  const { messages } = useLiquidLocale()

  return (
    <Loader2Icon
      data-slot="spinner"
      role="status"
      aria-label={messages.loading}
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  )
}

export { Spinner }
