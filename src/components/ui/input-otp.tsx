"use client"

import * as React from "react"
import { cn } from "cn"
import {
  OTPInput,
  OTPInputContext,
  REGEXP_ONLY_CHARS,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
} from "input-otp"
import { MinusIcon } from "lucide-react"

import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string
}) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn(
        "cn-input-otp flex items-center has-disabled:opacity-50",
        containerClassName
      )}
      spellCheck={false}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    />
  )
}

const InputOTPGlassContext = React.createContext<
  LiquidGlassProps["glass"] | undefined
>(undefined)

function InputOTPGroup({
  className,
  glass,
  ...props
}: React.ComponentProps<"div"> & LiquidGlassProps) {
  return (
    <InputOTPGlassContext.Provider value={glass}>
      <div
        data-slot="input-otp-group"
        className={cn("flex items-center rounded-lg", className)}
        {...props}
      />
    </InputOTPGlassContext.Provider>
  )
}

function InputOTPSlot({
  index,
  size = "default",
  mask,
  className,
  glass,
  ...props
}: React.ComponentProps<"div"> &
  LiquidGlassProps & {
    index: number
    size?: "sm" | "default" | "lg"
    /** Mask entered characters (pass `true` for `"•"` or a custom character). */
    mask?: boolean | string
  }) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const groupGlass = React.useContext(InputOTPGlassContext)
  const { char, placeholderChar, hasFakeCaret, isActive } =
    inputOTPContext?.slots[index] ?? {}
  const resolvedGlass = resolveLiquidGlass(glass ?? groupGlass, {
    surface: "input",
    solidClassName: "border-input dark:bg-input/30",
  })

  const displayChar = char
    ? mask
      ? typeof mask === "string"
        ? mask
        : "•"
      : char
    : null

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      data-size={size}
      data-glass={resolvedGlass.dataGlass}
      className={cn(
        "relative -ms-px flex items-center justify-center border text-sm transition-[color,background-color,border-color,box-shadow] duration-200 ease-[var(--ease-liquid)] outline-none first:ms-0 first:rounded-s-lg last:rounded-e-lg aria-invalid:border-destructive/70 data-[active=true]:z-10 data-[active=true]:border-ring/65 data-[active=true]:shadow-focus data-[active=true]:aria-invalid:border-destructive/70 data-[active=true]:aria-invalid:shadow-focus-destructive data-[size=default]:size-8 data-[size=lg]:size-10 data-[size=lg]:text-base data-[size=sm]:size-7 data-[size=sm]:text-xs motion-reduce:transition-none dark:aria-invalid:border-destructive/60 dark:data-[active=true]:aria-invalid:border-destructive/60 data-[size=default]:pointer-coarse:size-10 data-[size=lg]:pointer-coarse:size-11 data-[size=sm]:pointer-coarse:size-9",
        resolvedGlass.className,
        className
      )}
      {...props}
    >
      {displayChar ? (
        <span key={char} className="liquid-pop">
          {displayChar}
        </span>
      ) : placeholderChar ? (
        <span className="text-muted-foreground/80">{placeholderChar}</span>
      ) : null}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-px animate-caret-blink bg-foreground duration-1000 motion-reduce:animate-none" />
        </div>
      )}
    </div>
  )
}

function InputOTPSeparator({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-separator"
      className={cn(
        "flex items-center [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      role="separator"
      {...props}
    >
      <MinusIcon aria-hidden="true" />
    </div>
  )
}

export {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
  REGEXP_ONLY_CHARS,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
}
