"use client"

import * as React from "react"
import { CalendarIcon, XIcon } from "lucide-react"
import type { DateRange } from "react-day-picker"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { useLiquidLocale } from "@/components/ui/locale"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import type { LiquidGlassProps } from "@/lib/liquid-glass"
import { LIQUID_LOCALE_TAG } from "@/lib/locale"

function defaultFormatDate(date: Date, localeTag: string) {
  return new Intl.DateTimeFormat(localeTag, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date)
}

export interface DatePickerProps extends LiquidGlassProps {
  value?: Date
  defaultValue?: Date
  onValueChange?: (date: Date | undefined) => void
  placeholder?: string
  formatDate?: (date: Date) => string
  clearable?: boolean
  closeOnSelect?: boolean
  disabled?: boolean
  id?: string
  className?: string
  contentClassName?: string
  popoverGlass?: LiquidGlassProps["glass"]
  align?: "start" | "center" | "end"
  calendarProps?: Omit<
    React.ComponentProps<typeof Calendar>,
    "mode" | "selected" | "onSelect"
  >
}

function DatePicker({
  value,
  defaultValue,
  onValueChange,
  placeholder = "Pick a date",
  formatDate,
  clearable = false,
  closeOnSelect = true,
  disabled = false,
  id,
  glass,
  popoverGlass = true,
  align = "start",
  className,
  contentClassName,
  calendarProps,
}: DatePickerProps) {
  const { locale, messages } = useLiquidLocale()
  const tag = LIQUID_LOCALE_TAG[locale]
  const [open, setOpen] = React.useState(false)
  const [uncontrolled, setUncontrolled] = React.useState<Date | undefined>(
    defaultValue
  )
  const isControlled = value !== undefined
  const selected = isControlled ? value : uncontrolled

  const setSelected = React.useCallback(
    (next: Date | undefined) => {
      if (!isControlled) setUncontrolled(next)
      onValueChange?.(next)
    },
    [isControlled, onValueChange]
  )

  const label = selected
    ? formatDate
      ? formatDate(selected)
      : defaultFormatDate(selected, tag)
    : placeholder

  return (
    <div
      data-slot="date-picker"
      className={cn("relative inline-flex w-fit items-center", className)}
    >
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              id={id}
              type="button"
              variant="outline"
              glass={glass}
              disabled={disabled}
              data-slot="date-picker-trigger"
              data-empty={!selected || undefined}
              className={cn(
                "w-full min-w-52 justify-start gap-2 font-normal tabular-nums data-empty:text-muted-foreground",
                clearable && selected && "pe-8"
              )}
            >
              <CalendarIcon
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground"
              />
              <span className="truncate">{label}</span>
            </Button>
          }
        />
        <PopoverContent
          align={align}
          glass={popoverGlass}
          data-slot="date-picker-content"
          className={cn("w-auto p-1", contentClassName)}
        >
          <Calendar
            mode="single"
            selected={selected}
            onSelect={(next) => {
              setSelected(next)
              if (closeOnSelect && next) setOpen(false)
            }}
            {...calendarProps}
          />
        </PopoverContent>
      </Popover>

      {clearable && selected && !disabled ? (
        <button
          type="button"
          data-slot="date-picker-clear"
          aria-label={messages.clearInput}
          onClick={() => setSelected(undefined)}
          className="absolute end-2 inline-flex size-5 liquid-press items-center justify-center rounded-full text-muted-foreground outline-none after:absolute after:-inset-1.5 hover:bg-foreground/[0.08] hover:text-foreground focus-visible:shadow-focus dark:hover:bg-white/[0.12]"
        >
          <XIcon aria-hidden="true" className="size-3.5" />
        </button>
      ) : null}
    </div>
  )
}

export interface DateRangePickerProps extends LiquidGlassProps {
  value?: DateRange
  defaultValue?: DateRange
  onValueChange?: (range: DateRange | undefined) => void
  placeholder?: string
  formatDate?: (date: Date) => string
  clearable?: boolean
  closeOnSelect?: boolean
  disabled?: boolean
  numberOfMonths?: number
  id?: string
  className?: string
  contentClassName?: string
  popoverGlass?: LiquidGlassProps["glass"]
  align?: "start" | "center" | "end"
  calendarProps?: Omit<
    React.ComponentProps<typeof Calendar>,
    "mode" | "selected" | "onSelect" | "numberOfMonths"
  >
}

function DateRangePicker({
  value,
  defaultValue,
  onValueChange,
  placeholder = "Pick a date range",
  formatDate,
  clearable = false,
  closeOnSelect = true,
  disabled = false,
  numberOfMonths = 2,
  id,
  glass,
  popoverGlass = true,
  align = "start",
  className,
  contentClassName,
  calendarProps,
}: DateRangePickerProps) {
  const { locale, messages } = useLiquidLocale()
  const tag = LIQUID_LOCALE_TAG[locale]
  const [open, setOpen] = React.useState(false)
  const [uncontrolled, setUncontrolled] = React.useState<DateRange | undefined>(
    defaultValue
  )
  const isControlled = value !== undefined
  const selected = isControlled ? value : uncontrolled

  const setSelected = React.useCallback(
    (next: DateRange | undefined) => {
      if (!isControlled) setUncontrolled(next)
      onValueChange?.(next)
    },
    [isControlled, onValueChange]
  )

  const format = (date: Date) =>
    formatDate ? formatDate(date) : defaultFormatDate(date, tag)

  const hasValue = Boolean(selected?.from)
  const label = selected?.from
    ? selected.to
      ? `${format(selected.from)} – ${format(selected.to)}`
      : format(selected.from)
    : placeholder

  return (
    <div
      data-slot="date-range-picker"
      className={cn("relative inline-flex w-fit items-center", className)}
    >
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              id={id}
              type="button"
              variant="outline"
              glass={glass}
              disabled={disabled}
              data-slot="date-range-picker-trigger"
              data-empty={!hasValue || undefined}
              className={cn(
                "w-full min-w-64 justify-start gap-2 font-normal tabular-nums data-empty:text-muted-foreground",
                clearable && hasValue && "pe-8"
              )}
            >
              <CalendarIcon
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground"
              />
              <span className="truncate">{label}</span>
            </Button>
          }
        />
        <PopoverContent
          align={align}
          glass={popoverGlass}
          data-slot="date-range-picker-content"
          className={cn("w-auto p-1", contentClassName)}
        >
          <Calendar
            mode="range"
            numberOfMonths={numberOfMonths}
            selected={selected}
            onSelect={(next) => {
              setSelected(next)
              if (
                closeOnSelect &&
                next?.from &&
                next?.to &&
                next.from.getTime() !== next.to.getTime()
              ) {
                setOpen(false)
              }
            }}
            {...calendarProps}
          />
        </PopoverContent>
      </Popover>

      {clearable && hasValue && !disabled ? (
        <button
          type="button"
          data-slot="date-range-picker-clear"
          aria-label={messages.clearInput}
          onClick={() => setSelected(undefined)}
          className="absolute end-2 inline-flex size-5 liquid-press items-center justify-center rounded-full text-muted-foreground outline-none after:absolute after:-inset-1.5 hover:bg-foreground/[0.08] hover:text-foreground focus-visible:shadow-focus dark:hover:bg-white/[0.12]"
        >
          <XIcon aria-hidden="true" className="size-3.5" />
        </button>
      ) : null}
    </div>
  )
}

export { DatePicker, DateRangePicker }
