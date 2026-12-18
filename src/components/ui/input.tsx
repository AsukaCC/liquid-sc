"use client"

import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"
import { EyeIcon, EyeOffIcon, XIcon } from "lucide-react"

import { useLiquidLocale } from "@/components/ui/locale"
import { Spinner } from "@/components/ui/spinner"
import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

type InputProps = React.ComponentProps<"input"> &
  LiquidGlassProps & {
    /** Show an inline clear button whenever the input has a value and is editable. */
    clearable?: boolean
    /** Callback invoked after the clear button empties the input. */
    onClear?: () => void
    /**
     * Show an inline visibility toggle button for `type="password"` inputs.
     * Enabled by default when `type="password"`; pass `false` to opt out.
     */
    passwordToggle?: boolean
    /** Controlled plaintext visibility state for `type="password"` inputs. */
    passwordVisible?: boolean
    /** Callback invoked when password visibility is toggled. */
    onPasswordVisibleChange?: (visible: boolean) => void
    /** Leading inline content rendered inside the input (e.g. an icon or prefix). */
    startAddon?: React.ReactNode
    /** Trailing inline content rendered inside the input (e.g. a unit or shortcut badge). */
    endAddon?: React.ReactNode
    /** Show a compact inline loading indicator at the end of the input. */
    loading?: boolean
    /** Show a live character counter (`length/maxLength` or `length`). */
    showCount?: boolean
    /** Extra classes forwarded to the inner `<input>` element when decorated. */
    inputClassName?: string
  }

const INPUT_ACTION_BUTTON_CLASS =
  "relative inline-flex size-6 shrink-0 items-center justify-center rounded-[calc(var(--radius)-4px)] text-muted-foreground liquid-press outline-none after:absolute after:-inset-1.5 hover:bg-foreground/8 hover:text-foreground focus-visible:text-foreground focus-visible:shadow-focus disabled:pointer-events-none disabled:opacity-50 pointer-coarse:size-8 pointer-coarse:after:-inset-1.5 dark:hover:bg-foreground/12 [&_svg]:pointer-events-none [&_svg]:size-3.5 pointer-coarse:[&_svg]:size-4"

function Input({
  className,
  inputClassName,
  type,
  glass,
  clearable = false,
  onClear,
  passwordToggle,
  passwordVisible,
  onPasswordVisibleChange,
  startAddon,
  endAddon,
  loading,
  showCount = false,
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
}: InputProps) {
  const { messages } = useLiquidLocale()
  const inputRef = React.useRef<HTMLInputElement | null>(null)

  const { "data-slot": dataSlot, ...restProps } = props as typeof props & {
    "data-slot"?: string
  }

  const isPassword = type === "password"
  const hasPasswordToggle = isPassword && (passwordToggle ?? true)
  const hasDecorations =
    hasPasswordToggle ||
    clearable ||
    loading !== undefined ||
    showCount ||
    startAddon != null ||
    endAddon != null

  const isControlled = value !== undefined
  const [internalLength, setInternalLength] = React.useState(() =>
    defaultValue != null ? String(defaultValue).length : 0
  )
  const valueLength = isControlled
    ? value != null
      ? String(value).length
      : 0
    : internalLength

  const [hasToggledPassword, setHasToggledPassword] = React.useState(false)
  const [internalPasswordVisible, setInternalPasswordVisible] =
    React.useState(false)
  const isPasswordControlled = passwordVisible !== undefined
  const isPasswordVisible = isPasswordControlled
    ? passwordVisible
    : internalPasswordVisible

  const resolvedType = hasPasswordToggle && isPasswordVisible ? "text" : type

  const showClearButton = Boolean(
    clearable && !disabled && !readOnly && valueLength > 0
  )

  const mergedRef = React.useCallback(
    (node: HTMLInputElement | null) => {
      inputRef.current = node
      if (typeof ref === "function") {
        ref(node)
      } else if (ref) {
        ref.current = node
      }
    },
    [ref]
  )

  React.useEffect(() => {
    if (isControlled || (!clearable && !showCount)) return
    const input = inputRef.current
    const form = input?.form
    if (!form) return

    const handleReset = () => {
      requestAnimationFrame(() => {
        if (inputRef.current) {
          setInternalLength(inputRef.current.value.length)
        }
      })
    }

    form.addEventListener("reset", handleReset)
    return () => form.removeEventListener("reset", handleReset)
  }, [isControlled, clearable, showCount])

  const handleChange = React.useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) {
        setInternalLength(event.target.value.length)
      }
      onChange?.(event)
    },
    [isControlled, onChange]
  )

  const handleClear = React.useCallback(() => {
    const input = inputRef.current
    if (input) {
      const nativeSetter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        "value"
      )?.set
      if (nativeSetter) {
        nativeSetter.call(input, "")
      } else {
        input.value = ""
      }
      input.dispatchEvent(new Event("input", { bubbles: true }))
      if (!isControlled) {
        setInternalLength(0)
      }
      input.focus()
    } else if (!isControlled) {
      setInternalLength(0)
    }
    onClear?.()
  }, [isControlled, onClear])

  const handleTogglePassword = React.useCallback(() => {
    const next = !isPasswordVisible
    const input = inputRef.current
    const wasFocused = input !== null && document.activeElement === input
    const selectionStart = wasFocused ? input.selectionStart : null
    const selectionEnd = wasFocused ? input.selectionEnd : null

    setHasToggledPassword(true)
    if (!isPasswordControlled) {
      setInternalPasswordVisible(next)
    }
    onPasswordVisibleChange?.(next)

    if (wasFocused && input) {
      requestAnimationFrame(() => {
        input.focus()
        if (selectionStart !== null && selectionEnd !== null) {
          try {
            input.setSelectionRange(selectionStart, selectionEnd)
          } catch {
            // Ignore input types that do not support selection ranges.
          }
        }
      })
    }
  }, [isPasswordControlled, isPasswordVisible, onPasswordVisibleChange])

  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "input",
    solidClassName:
      "border-input bg-transparent hover:border-foreground/25 disabled:bg-input/50 has-[[data-slot=input-control]:disabled]:bg-input/50 dark:bg-input/30 dark:disabled:bg-input/80 dark:has-[[data-slot=input-control]:disabled]:bg-input/80",
  })

  if (!hasDecorations) {
    return (
      <InputPrimitive
        ref={ref}
        type={type}
        dir={dir}
        style={style}
        hidden={hidden}
        disabled={disabled}
        readOnly={readOnly}
        maxLength={maxLength}
        onChange={onChange}
        {...(isControlled ? { value } : {})}
        {...(defaultValue !== undefined ? { defaultValue } : {})}
        data-slot={dataSlot ?? "input"}
        data-glass={resolvedGlass.dataGlass}
        className={cn(
          "h-8 w-full min-w-0 rounded-lg border px-2.5 py-1 text-base transition-[color,background-color,border-color,box-shadow] duration-200 ease-[var(--ease-liquid)] outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring/65 focus-visible:shadow-focus disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive/70 aria-invalid:shadow-focus-destructive motion-reduce:transition-none md:text-sm dark:aria-invalid:border-destructive/60 pointer-coarse:h-10",
          resolvedGlass.className,
          className
        )}
        {...restProps}
      />
    )
  }

  const hasEndActionButtons = showClearButton || hasPasswordToggle
  const hasTrailing =
    hasEndActionButtons || Boolean(loading) || showCount || endAddon != null

  return (
    <div
      dir={dir}
      style={style}
      hidden={hidden}
      data-slot={dataSlot ?? "input"}
      data-glass={resolvedGlass.dataGlass}
      data-disabled={disabled ? "" : undefined}
      onClick={(event) => {
        if (disabled) return
        if ((event.target as HTMLElement).closest("button")) return
        inputRef.current?.focus()
      }}
      className={cn(
        "group/input relative flex h-8 w-full min-w-0 items-center gap-1.5 rounded-lg border ps-2.5 text-base transition-[color,background-color,border-color,box-shadow] duration-200 ease-[var(--ease-liquid)] outline-none has-[[data-slot=input-control]:disabled]:pointer-events-none has-[[data-slot=input-control]:disabled]:cursor-not-allowed has-[[data-slot=input-control]:disabled]:opacity-50 has-[[data-slot=input-control]:focus-visible]:border-ring/65 has-[[data-slot=input-control]:focus-visible]:shadow-focus has-[[data-slot=input-control][aria-invalid]:not([aria-invalid=false])]:border-destructive/70 has-[[data-slot=input-control][aria-invalid]:not([aria-invalid=false])]:shadow-focus-destructive motion-reduce:transition-none md:text-sm dark:has-[[data-slot=input-control][aria-invalid]:not([aria-invalid=false])]:border-destructive/60 pointer-coarse:h-10",
        endAddon == null && hasEndActionButtons ? "pe-1" : "pe-2.5",
        resolvedGlass.className,
        className
      )}
    >
      {startAddon != null ? (
        <span
          data-slot="input-start-addon"
          className="flex shrink-0 items-center text-muted-foreground select-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
        >
          {startAddon}
        </span>
      ) : null}

      <InputPrimitive
        ref={mergedRef}
        type={resolvedType}
        dir={dir}
        disabled={disabled}
        readOnly={readOnly}
        maxLength={maxLength}
        onChange={handleChange}
        {...(isControlled ? { value } : {})}
        {...(defaultValue !== undefined ? { defaultValue } : {})}
        data-slot="input-control"
        className={cn(
          "h-full w-full min-w-0 flex-1 bg-transparent py-1 text-inherit outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed",
          hasPasswordToggle && "[&::-ms-clear]:hidden [&::-ms-reveal]:hidden",
          clearable &&
            "[&::-ms-clear]:hidden [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden",
          inputClassName
        )}
        {...restProps}
      />

      {hasTrailing ? (
        <div
          data-slot="input-actions"
          className="flex shrink-0 items-center gap-0.5"
        >
          {showClearButton ? (
            <button
              type="button"
              data-slot="input-clear"
              aria-label={messages.clearInput}
              title={messages.clearInput}
              onMouseDown={(event) => event.preventDefault()}
              onClick={handleClear}
              className={INPUT_ACTION_BUTTON_CLASS}
            >
              <XIcon aria-hidden="true" className="liquid-pop" />
            </button>
          ) : null}

          {loading ? (
            <span
              data-slot="input-loading"
              className="flex size-6 shrink-0 items-center justify-center text-muted-foreground"
            >
              <Spinner className="size-3.5" />
            </span>
          ) : null}

          {showCount ? (
            <span
              data-slot="input-count"
              aria-hidden="true"
              className={cn(
                "shrink-0 px-1 text-xs tabular-nums select-none",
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

          {hasPasswordToggle ? (
            <button
              type="button"
              data-slot="input-password-toggle"
              disabled={disabled}
              aria-label={
                isPasswordVisible
                  ? messages.hidePassword
                  : messages.showPassword
              }
              aria-pressed={isPasswordVisible}
              title={
                isPasswordVisible
                  ? messages.hidePassword
                  : messages.showPassword
              }
              onMouseDown={(event) => event.preventDefault()}
              onClick={handleTogglePassword}
              className={INPUT_ACTION_BUTTON_CLASS}
            >
              {isPasswordVisible ? (
                <EyeOffIcon
                  key="hide"
                  aria-hidden="true"
                  className={hasToggledPassword ? "liquid-pop" : undefined}
                />
              ) : (
                <EyeIcon
                  key="show"
                  aria-hidden="true"
                  className={hasToggledPassword ? "liquid-pop" : undefined}
                />
              )}
            </button>
          ) : null}

          {endAddon != null ? (
            <span
              data-slot="input-end-addon"
              className={cn(
                "flex shrink-0 items-center text-muted-foreground select-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
                (hasEndActionButtons || loading || showCount) && "ms-1"
              )}
            >
              {endAddon}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

export { Input, type InputProps }
