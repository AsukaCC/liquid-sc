"use client"

import * as React from "react"
import { cn } from "cn"
import {
  DayPicker,
  getDefaultClassNames,
  type DayButton,
  type Locale,
} from "react-day-picker"

import { Button, buttonVariants } from "@/components/ui/button"
import { useLiquidLocale } from "@/components/ui/locale"
import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"
import { LIQUID_LOCALE_TAG } from "@/lib/locale"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronDownIcon,
} from "lucide-react"

const CalendarLocaleContext = React.createContext<Partial<Locale> | undefined>(
  undefined
)

function CalendarRoot({
  className,
  rootRef,
  ...props
}: React.ComponentProps<"div"> & { rootRef?: React.Ref<HTMLDivElement> }) {
  return (
    <div
      data-slot="calendar"
      ref={rootRef}
      className={cn(className)}
      {...props}
    />
  )
}

function CalendarChevron({
  className,
  orientation,
  ...props
}: React.ComponentProps<"svg"> & { orientation?: string }) {
  if (orientation === "left") {
    return (
      <ChevronLeftIcon
        aria-hidden="true"
        className={cn("size-4", className)}
        {...props}
      />
    )
  }

  if (orientation === "right") {
    return (
      <ChevronRightIcon
        aria-hidden="true"
        className={cn("size-4", className)}
        {...props}
      />
    )
  }

  return (
    <ChevronDownIcon
      aria-hidden="true"
      className={cn("size-4", className)}
      {...props}
    />
  )
}

function CalendarWeekNumber({
  children,
  ...props
}: React.ComponentProps<"td">) {
  return (
    <td {...props}>
      <div className="flex size-full items-center justify-center text-center">
        {children}
      </div>
    </td>
  )
}

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  glass,
  locale,
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> &
  LiquidGlassProps & {
    buttonVariant?: React.ComponentProps<typeof Button>["variant"]
  }) {
  const defaultClassNames = getDefaultClassNames()
  const { locale: liquidLocale, dir, messages } = useLiquidLocale()
  const localeTag = locale?.code ?? LIQUID_LOCALE_TAG[liquidLocale]
  const resolvedGlass = resolveLiquidGlass(glass, {
    solidClassName:
      "bg-background in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent",
    glassClassName: "rounded-xl",
  })

  return (
    <CalendarLocaleContext.Provider value={locale}>
      <DayPicker
        dir={dir}
        showOutsideDays={showOutsideDays}
        data-glass={resolvedGlass.dataGlass}
        className={cn(
          "group/calendar p-2 [--cell-radius:var(--radius-md)] [--cell-size:--spacing(7)] pointer-coarse:[--cell-size:--spacing(10)]",
          resolvedGlass.className,
          String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
          String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
          className
        )}
        captionLayout={captionLayout}
        locale={locale}
        labels={{
          labelPrevious: () => messages.previousMonth,
          labelNext: () => messages.nextMonth,
          ...props.labels,
        }}
        formatters={{
          formatCaption: (date) =>
            date.toLocaleString(localeTag, { month: "long", year: "numeric" }),
          formatWeekdayName: (date) =>
            date.toLocaleString(localeTag, { weekday: "short" }),
          formatMonthDropdown: (date) =>
            date.toLocaleString(localeTag, { month: "short" }),
          ...formatters,
        }}
        classNames={{
          root: cn("w-fit max-w-full", defaultClassNames.root),
          months: cn(
            "relative flex flex-col gap-4 md:flex-row md:flex-wrap",
            defaultClassNames.months
          ),
          month: cn(
            "@container/month flex max-w-full min-w-0 grow flex-col gap-4",
            props.showWeekNumber
              ? "w-[calc(var(--cell-size)*8)]"
              : "w-[calc(var(--cell-size)*7)]",
            defaultClassNames.month
          ),
          nav: cn(
            "absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1",
            defaultClassNames.nav
          ),
          button_previous: cn(
            buttonVariants({ variant: buttonVariant }),
            "size-(--cell-size) liquid-press p-0 select-none aria-disabled:opacity-50 pointer-coarse:size-(--cell-size) pointer-coarse:p-0",
            defaultClassNames.button_previous
          ),
          button_next: cn(
            buttonVariants({ variant: buttonVariant }),
            "size-(--cell-size) liquid-press p-0 select-none aria-disabled:opacity-50 pointer-coarse:size-(--cell-size) pointer-coarse:p-0",
            defaultClassNames.button_next
          ),
          month_caption: cn(
            "flex min-h-(--cell-size) w-full items-center justify-center px-(--cell-size) text-center",
            defaultClassNames.month_caption
          ),
          dropdowns: cn(
            "flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium",
            defaultClassNames.dropdowns
          ),
          dropdown_root: cn(
            "relative rounded-(--cell-radius) border border-transparent px-1.5 py-0.5 transition-[border-color,background-color,box-shadow] duration-200 ease-[var(--ease-liquid)] hover:bg-muted/60 has-[:focus-visible]:border-ring/65 has-[:focus-visible]:shadow-focus motion-reduce:transition-none",
            defaultClassNames.dropdown_root
          ),
          dropdown: cn(
            "absolute inset-0 cursor-pointer bg-[Canvas] text-[CanvasText] opacity-0",
            defaultClassNames.dropdown
          ),
          caption_label: cn(
            "font-medium select-none",
            captionLayout === "label"
              ? "text-sm"
              : "flex items-center gap-1 rounded-(--cell-radius) text-sm [&>svg]:size-3.5 [&>svg]:text-muted-foreground",
            defaultClassNames.caption_label
          ),
          month_grid: cn(
            "w-full table-fixed border-collapse",
            defaultClassNames.month_grid
          ),
          weekdays: cn("flex", defaultClassNames.weekdays),
          weekday: cn(
            "min-w-0 flex-1 rounded-(--cell-radius) font-normal text-muted-foreground select-none",
            props.showWeekNumber
              ? "text-[length:min(0.8rem,5.75cqi)]"
              : "text-[length:min(0.8rem,6.6cqi)]",
            defaultClassNames.weekday
          ),
          week: cn("mt-2 flex w-full", defaultClassNames.week),
          week_number_header: cn(
            "min-w-0 flex-1 select-none",
            defaultClassNames.week_number_header
          ),
          week_number: cn(
            "min-w-0 flex-1 text-[length:min(0.8rem,7cqi)] text-muted-foreground select-none",
            defaultClassNames.week_number
          ),
          day: cn(
            "group/day relative grid aspect-square min-w-0 flex-1 grid-cols-1 place-items-center rounded-(--cell-radius) p-0 text-center text-[length:min(0.875rem,7.5cqi)] select-none [&:last-child[data-selected=true]_button]:rounded-e-(--cell-radius)",
            props.showWeekNumber
              ? "[&:nth-child(2)[data-selected=true]_button]:rounded-s-(--cell-radius)"
              : "[&:first-child[data-selected=true]_button]:rounded-s-(--cell-radius)",
            defaultClassNames.day
          ),
          range_start: cn(
            "relative isolate z-0 rounded-s-(--cell-radius) bg-primary/12 after:absolute after:inset-y-0 after:end-0 after:w-1/2 after:bg-primary/12 dark:bg-primary/18 dark:after:bg-primary/18",
            String.raw`[&.rdp-range\_end]:after:hidden`,
            defaultClassNames.range_start
          ),
          range_middle: cn("rounded-none", defaultClassNames.range_middle),
          range_end: cn(
            "relative isolate z-0 rounded-e-(--cell-radius) bg-primary/12 after:absolute after:inset-y-0 after:start-0 after:w-1/2 after:bg-primary/12 dark:bg-primary/18 dark:after:bg-primary/18",
            String.raw`[&.rdp-range\_start]:after:hidden`,
            defaultClassNames.range_end
          ),
          today: cn(
            "rounded-(--cell-radius) bg-primary/10 font-semibold text-link ring-1 ring-primary/25 ring-inset data-[selected=true]:rounded-none data-[selected=true]:ring-0",
            defaultClassNames.today
          ),
          outside: cn(
            "text-muted-foreground aria-selected:text-muted-foreground",
            defaultClassNames.outside
          ),
          disabled: cn(
            "text-muted-foreground opacity-50",
            defaultClassNames.disabled
          ),
          hidden: cn("invisible", defaultClassNames.hidden),
          ...classNames,
        }}
        components={{
          Root: CalendarRoot,
          Chevron: CalendarChevron,
          DayButton: CalendarDayButton,
          WeekNumber: CalendarWeekNumber,
          ...components,
        }}
        {...props}
      />
    </CalendarLocaleContext.Provider>
  )
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  locale,
  ...props
}: React.ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }) {
  const defaultClassNames = getDefaultClassNames()
  const contextLocale = React.useContext(CalendarLocaleContext)
  const { locale: liquidLocale } = useLiquidLocale()
  const localeTag =
    (locale ?? contextLocale)?.code ?? LIQUID_LOCALE_TAG[liquidLocale]

  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      glass={false}
      data-day={day.date.toLocaleDateString(localeTag)}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        "relative isolate z-10 flex aspect-square size-auto w-full min-w-0 flex-col gap-1 border-0 text-[length:min(0.875rem,7.5cqi)] leading-none font-normal group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:shadow-focus focus-visible:shadow-none data-[range-end=true]:rounded-(--cell-radius) data-[range-end=true]:rounded-e-(--cell-radius) data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-end=true]:hover:bg-(--primary-hover) data-[range-end=true]:hover:text-primary-foreground data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-primary/12 data-[range-middle=true]:text-foreground data-[range-middle=true]:hover:bg-primary/20 data-[range-start=true]:rounded-(--cell-radius) data-[range-start=true]:rounded-s-(--cell-radius) data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-start=true]:hover:bg-(--primary-hover) data-[range-start=true]:hover:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:font-medium data-[selected-single=true]:text-primary-foreground data-[selected-single=true]:shadow-xs data-[selected-single=true]:hover:bg-(--primary-hover) data-[selected-single=true]:hover:text-primary-foreground motion-safe:active:scale-95 dark:data-[range-middle=true]:bg-primary/18 dark:data-[range-middle=true]:hover:bg-primary/26 pointer-coarse:size-auto pointer-coarse:w-full [&>span]:text-xs [&>span]:opacity-80",
        defaultClassNames.day,
        className
      )}
      {...props}
    />
  )
}

export { Calendar, CalendarDayButton }
