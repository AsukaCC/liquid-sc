"use client"

import * as React from "react"
import { cn } from "cn"
import { XIcon } from "lucide-react"

import { useLiquidLocale } from "@/components/ui/locale"
import { Spinner } from "@/components/ui/spinner"
import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

type TextareaProps = React.ComponentProps<"textarea"> &
  LiquidGlassProps & {
    /** Show an inline clear button whenever the textarea has a value and is editable. */
    clearable?: boolean
    /** Callback invoked after the clear button empties the textarea. */
    onClear?: () => void
    /** Show a live character counter (`length/maxLength` or `length`). */
    showCount?: boolean
    /** Show a compact inline loading indicator. */
    loading?: boolean
    /** Automatically grow height to fit content (includes fallback for browsers without CSS `field-sizing: content`). */
    autoResize?: boolean
    /** Extra classes forwarded to the inner `<textarea>` element when decorated. */
    textareaClassName?: string
  }

function Textarea({
  className,
  textareaClassName,
  glass,
  clearable = false,
  onClear,
  showCount = false,
  loading,
  autoResize = false,
  value,
  defaultValue,
  onChange,
  disabled,
  readOnly,
  maxLength,
  dir,
  style,
  hidden,
  ref,
  ...props
}: TextareaProps) {
  const { messages } = useLiquidLocale()
  const textareaRef = React.useRef<HTMLTextAreaElement | null>(null)

  const { "data-slot": dataSlot, ...restProps } = props as typeof props & {
    "data-slot"?: string
  }

  const hasDecorations = clearable || showCount || loading !== undefined
  const isControlled = value !== undefined
  const [internalLength, setInternalLength] = React.useState(() =>
    defaultValue != null ? String(defaultValue).length : 0
  )
  const valueLength = isControlled
    ? value != null
      ? String(value).length
      : 0
    : internalLength

  const showClearButton = Boolean(
    clearable && !disabled && !readOnly && valueLength > 0
  )

  const syncHeight = React.useCallback(
    (node: HTMLTextAreaElement | null) => {
      if (!autoResize || !node) return
      if (
        typeof CSS !== "undefined" &&
        typeof CSS.supports === "function" &&
        CSS.supports("field-sizing", "content")
      ) {
        return
      }
      node.style.height = "auto"
      node.style.height = `${node.scrollHeight}px`
    },
    [autoResize]
  )

  const mergedRef = React.useCallback(
    (node: HTMLTextAreaElement | null) => {
      textareaRef.current = node
      syncHeight(node)
      if (typeof ref === "function") {
        ref(node)
      } else if (ref) {
        ref.current = node
      }
    },
    [ref, syncHeight]
  )

  React.useEffect(() => {
    syncHeight(textareaRef.current)
  }, [value, syncHeight])

  React.useEffect(() => {
    if (isControlled || (!clearable && !showCount)) return
    const textarea = textareaRef.current
    const form = textarea?.form
    if (!form) return

    const handleReset = () => {
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          setInternalLength(textareaRef.current.value.length)
          syncHeight(textareaRef.current)
        }
      })
    }

    form.addEventListener("reset", handleReset)
    return () => form.removeEventListener("reset", handleReset)
  }, [isControlled, clearable, showCount, syncHeight])

  const handleChange = React.useCallback(
    (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      if (!isControlled) {
        setInternalLength(event.target.value.length)
      }
      syncHeight(event.target)
      onChange?.(event)
    },
    [isControlled, onChange, syncHeight]
  )

  const handleClear = React.useCallback(() => {
    const textarea = textareaRef.current
    if (textarea) {
      const nativeSetter = Object.getOwnPropertyDescriptor(
        window.HTMLTextAreaElement.prototype,
        "value"
      )?.set
      if (nativeSetter) {
        nativeSetter.call(textarea, "")
      } else {
        textarea.value = ""
      }
      textarea.dispatchEvent(new Event("input", { bubbles: true }))
      if (!isControlled) {
        setInternalLength(0)
      }
      syncHeight(textarea)
      textarea.focus()
    } else if (!isControlled) {
      setInternalLength(0)
    }
    onClear?.()
  }, [isControlled, onClear, syncHeight])

  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "input",
    solidClassName:
      "border-input bg-transparent hover:border-foreground/25 disabled:bg-input/50 has-[[data-slot=textarea-control]:disabled]:bg-input/50 dark:bg-input/30 dark:disabled:bg-input/80 dark:has-[[data-slot=textarea-control]:disabled]:bg-input/80",
  })

  if (!hasDecorations) {
    return (
      <textarea
        ref={autoResize ? mergedRef : ref}
        dir={dir}
        style={style}
        hidden={hidden}
        disabled={disabled}
        readOnly={readOnly}
        maxLength={maxLength}
        onChange={autoResize ? handleChange : onChange}
        {...(isControlled ? { value } : {})}
        {...(defaultValue !== undefined ? { defaultValue } : {})}
        data-slot={dataSlot ?? "textarea"}
        data-glass={resolvedGlass.dataGlass}
        className={cn(
          "flex min-h-16 w-full rounded-lg border px-2.5 py-2 text-base transition-[color,background-color,border-color,box-shadow] duration-200 ease-[var(--ease-liquid)] outline-none placeholder:text-muted-foreground focus-visible:border-ring/65 focus-visible:shadow-focus disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive/70 aria-invalid:shadow-focus-destructive motion-reduce:transition-none md:text-sm dark:aria-invalid:border-destructive/60",
          autoResize && "field-sizing-content resize-none",
          resolvedGlass.className,
          className
        )}
        {...restProps}
      />
    )
  }

  const hasFooter = Boolean(loading) || showCount

  return (
    <div
      dir={dir}
      style={style}
      hidden={hidden}
      data-slot={dataSlot ?? "textarea"}
      data-glass={resolvedGlass.dataGlass}
      data-disabled={disabled ? "" : undefined}
      onClick={(event) => {
        if (disabled) return
        if ((event.target as HTMLElement).closest("button")) return
        textareaRef.current?.focus()
      }}
      className={cn(
        "group/textarea relative flex w-full min-w-0 flex-col rounded-lg border text-base transition-[color,background-color,border-color,box-shadow] duration-200 ease-[var(--ease-liquid)] outline-none has-[[data-slot=textarea-control]:disabled]:pointer-events-none has-[[data-slot=textarea-control]:disabled]:cursor-not-allowed has-[[data-slot=textarea-control]:disabled]:opacity-50 has-[[data-slot=textarea-control]:focus-visible]:border-ring/65 has-[[data-slot=textarea-control]:focus-visible]:shadow-focus has-[[data-slot=textarea-control][aria-invalid]:not([aria-invalid=false])]:border-destructive/70 has-[[data-slot=textarea-control][aria-invalid]:not([aria-invalid=false])]:shadow-focus-destructive motion-reduce:transition-none md:text-sm dark:has-[[data-slot=textarea-control][aria-invalid]:not([aria-invalid=false])]:border-destructive/60",
        resolvedGlass.className,
        className
      )}
    >
      <textarea
        ref={mergedRef}
        dir={dir}
        disabled={disabled}
        readOnly={readOnly}
        maxLength={maxLength}
        onChange={handleChange}
        {...(isControlled ? { value } : {})}
        {...(defaultValue !== undefined ? { defaultValue } : {})}
        data-slot="textarea-control"
        className={cn(
          "flex min-h-16 w-full resize-y bg-transparent px-2.5 py-2 text-inherit outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed",
          autoResize && "field-sizing-content resize-none",
          showClearButton && "pe-8",
          hasFooter && "pb-1",
          textareaClassName
        )}
        {...restProps}
      />

      {showClearButton ? (
        <button
          type="button"
          data-slot="textarea-clear"
          aria-label={messages.clearInput}
          title={messages.clearInput}
          onMouseDown={(event) => event.preventDefault()}
          onClick={handleClear}
          className="absolute end-1.5 top-1.5 inline-flex size-6 liquid-press items-center justify-center rounded-[calc(var(--radius)-4px)] text-muted-foreground outline-none after:absolute after:-inset-1.5 hover:bg-foreground/8 hover:text-foreground focus-visible:text-foreground focus-visible:shadow-focus dark:hover:bg-foreground/12 pointer-coarse:size-8 [&_svg]:pointer-events-none [&_svg]:size-3.5 pointer-coarse:[&_svg]:size-4"
        >
          <XIcon aria-hidden="true" className="liquid-pop" />
        </button>
      ) : null}

      {hasFooter ? (
        <div
          data-slot="textarea-footer"
          className="flex items-center justify-end gap-1.5 px-2.5 pb-1.5 text-xs text-muted-foreground select-none"
        >
          {loading ? <Spinner className="size-3.5" /> : null}
          {showCount ? (
            <span
              data-slot="textarea-count"
              aria-hidden="true"
              className={cn(
                "tabular-nums",
                maxLength !== undefined && valueLength >= maxLength
                  ? "text-foreground"
                  : "text-muted-foreground"
              )}
            >
              {maxLength !== undefined
                ? `${valueLength}/${maxLength}`
                : valueLength}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

export { Textarea, type TextareaProps }
