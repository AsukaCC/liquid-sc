import type * as React from "react"

export type LiquidOrigin = {
  x: number
  y: number
  timestamp: number
}

let lastLiquidOrigin: LiquidOrigin | null = null

function now() {
  return typeof performance !== "undefined" ? performance.now() : Date.now()
}

/**
 * Records the viewport center (or pointer point) of the most recently
 * activated trigger element so modals can bloom organically from it.
 */
export function recordLiquidOrigin(
  target?: HTMLElement | null,
  clientX?: number,
  clientY?: number
) {
  if (typeof window === "undefined") return
  if (target) {
    const rect = target.getBoundingClientRect()
    if (rect.width > 0 && rect.height > 0) {
      lastLiquidOrigin = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        timestamp: now(),
      }
      return
    }
  }
  if (typeof clientX === "number" && typeof clientY === "number") {
    lastLiquidOrigin = { x: clientX, y: clientY, timestamp: now() }
  }
}

/**
 * Computes and consumes a clamped offset (px) from the viewport center toward
 * the last trigger interaction (valid within 800ms), used by Dialog/AlertDialog
 * to bloom from the clicked button like iOS 26 Liquid Glass.
 */
export function consumeLiquidDialogOffset(): { x: number; y: number } {
  if (typeof window === "undefined" || !lastLiquidOrigin) {
    return { x: 0, y: 12 }
  }
  const origin = lastLiquidOrigin
  lastLiquidOrigin = null
  if (now() - origin.timestamp > 800) {
    return { x: 0, y: 12 }
  }
  const cx = window.innerWidth / 2
  const cy = window.innerHeight / 2
  const rawX = (origin.x - cx) * 0.18
  const rawY = (origin.y - cy) * 0.18
  const maxOffset = Math.min(
    48,
    window.innerWidth * 0.1,
    window.innerHeight * 0.1
  )
  const clamp = (value: number) =>
    Math.max(-maxOffset, Math.min(maxOffset, Math.round(value)))

  return {
    x: clamp(rawX),
    y: clamp(rawY),
  }
}

const cachedRects = new WeakMap<HTMLElement, DOMRect>()
const pendingFrames = new WeakMap<HTMLElement, number>()

function applyPointerCoords(
  el: HTMLElement,
  rect: DOMRect,
  clientX: number,
  clientY: number,
  pullStrength: number
) {
  if (rect.width <= 0 || rect.height <= 0) return
  const x = clientX - rect.left
  const y = clientY - rect.top
  el.style.setProperty("--liquid-x", `${x.toFixed(1)}px`)
  el.style.setProperty("--liquid-y", `${y.toFixed(1)}px`)

  // Subtle surface-tension pull toward the touch/cursor point
  const nx = Math.max(-1, Math.min(1, (x / rect.width - 0.5) * 2))
  const ny = Math.max(-1, Math.min(1, (y / rect.height - 0.5) * 2))
  el.style.setProperty("--liquid-tx", `${(nx * pullStrength).toFixed(2)}px`)
  el.style.setProperty(
    "--liquid-ty",
    `${(ny * (pullStrength * 0.75)).toFixed(2)}px`
  )
}

function updatePointerCoords(
  el: HTMLElement,
  clientX: number,
  clientY: number,
  pullStrength: number,
  fresh = false
) {
  const rect =
    fresh || !cachedRects.has(el)
      ? el.getBoundingClientRect()
      : cachedRects.get(el)!
  cachedRects.set(el, rect)
  applyPointerCoords(el, rect, clientX, clientY, pullStrength)
}

function schedulePointerCoords(
  el: HTMLElement,
  clientX: number,
  clientY: number,
  pullStrength: number
) {
  const prev = pendingFrames.get(el)
  if (prev !== undefined && typeof cancelAnimationFrame === "function") {
    cancelAnimationFrame(prev)
  }
  if (typeof requestAnimationFrame !== "function") {
    updatePointerCoords(el, clientX, clientY, pullStrength)
    return
  }
  const id = requestAnimationFrame(() => {
    pendingFrames.delete(el)
    updatePointerCoords(el, clientX, clientY, pullStrength)
  })
  pendingFrames.set(el, id)
}

// Reuse the live query instead of allocating one on every mouse move.
const motionPreferences = new WeakMap<Window, MediaQueryList>()

function canAnimate(el: HTMLElement) {
  if (el.matches(':disabled, [data-disabled], [aria-disabled="true"]'))
    return false
  const view = el.ownerDocument.defaultView
  if (!view?.matchMedia) return true
  let preference = motionPreferences.get(view)
  if (!preference) {
    preference = view.matchMedia("(prefers-reduced-motion: reduce)")
    motionPreferences.set(view, preference)
  }
  return !preference.matches
}

function resetLiquidPull(el: HTMLElement) {
  const prev = pendingFrames.get(el)
  if (prev !== undefined && typeof cancelAnimationFrame === "function") {
    cancelAnimationFrame(prev)
    pendingFrames.delete(el)
  }
  cachedRects.delete(el)
  el.removeAttribute("data-liquid-pressed")
  el.style.setProperty("--liquid-tx", "0px")
  el.style.setProperty("--liquid-ty", "0px")
}

function toggleAttr(el: HTMLElement, attr: string) {
  const next = el.getAttribute(attr) === "a" ? "b" : "a"
  el.setAttribute(attr, next)
}

export interface LiquidPointerHandlers<T extends HTMLElement = HTMLElement> {
  onPointerEnter?: React.PointerEventHandler<T>
  onPointerMove?: React.PointerEventHandler<T>
  onPointerDown?: React.PointerEventHandler<T>
  onPointerUp?: React.PointerEventHandler<T>
  onPointerLeave?: React.PointerEventHandler<T>
  onPointerCancel?: React.PointerEventHandler<T>
  onBlur?: React.FocusEventHandler<T>
}

/** Compose pointer feedback without re-rendering the control on every move. */
export function createLiquidPointerHandlers<T extends HTMLElement>(
  enabled: boolean,
  handlers: LiquidPointerHandlers<T>
): LiquidPointerHandlers<T> {
  return {
    onPointerEnter: (event) => {
      const el = event.currentTarget
      if (enabled && event.pointerType === "mouse" && canAnimate(el)) {
        cachedRects.set(el, el.getBoundingClientRect())
      }
      handlers.onPointerEnter?.(event)
    },
    onPointerMove: (event) => {
      const el = event.currentTarget
      if (enabled && event.pointerType === "mouse" && canAnimate(el)) {
        schedulePointerCoords(el, event.clientX, event.clientY, 0.75)
      }
      handlers.onPointerMove?.(event)
    },
    onPointerDown: (event) => {
      const el = event.currentTarget
      if (event.isPrimary && event.button === 0 && canAnimate(el)) {
        recordLiquidOrigin(el, event.clientX, event.clientY)
        if (enabled) {
          updatePointerCoords(
            el,
            event.clientX,
            event.clientY,
            event.pointerType === "touch" ? 1.2 : 0.75,
            true
          )
          // Keep the wave at the press point as the hover highlight moves.
          el.style.setProperty(
            "--liquid-press-x",
            el.style.getPropertyValue("--liquid-x")
          )
          el.style.setProperty(
            "--liquid-press-y",
            el.style.getPropertyValue("--liquid-y")
          )
          el.setAttribute("data-liquid-pressed", "true")
          toggleAttr(el, "data-liquid-ripple")
        }
      }
      handlers.onPointerDown?.(event)
    },
    onPointerUp: (event) => {
      if (
        event.isPrimary &&
        event.currentTarget.hasAttribute("data-liquid-pressed")
      ) {
        const el = event.currentTarget
        if (event.pointerType === "mouse")
          el.removeAttribute("data-liquid-pressed")
        else resetLiquidPull(el)
      }
      handlers.onPointerUp?.(event)
    },
    onPointerLeave: (event) => {
      if (event.isPrimary) resetLiquidPull(event.currentTarget)
      handlers.onPointerLeave?.(event)
    },
    onPointerCancel: (event) => {
      if (event.isPrimary) {
        resetLiquidPull(event.currentTarget)
        event.currentTarget.removeAttribute("data-liquid-ripple")
      }
      handlers.onPointerCancel?.(event)
    },
    onBlur: (event) => {
      resetLiquidPull(event.currentTarget)
      handlers.onBlur?.(event)
    },
  }
}
