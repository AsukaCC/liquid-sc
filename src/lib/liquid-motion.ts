import type * as React from "react"

export type LiquidOrigin = {
  x: number
  y: number
  timestamp: number
}

let lastLiquidOrigin: LiquidOrigin | null = null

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
        timestamp: Date.now(),
      }
      return
    }
  }
  if (typeof clientX === "number" && typeof clientY === "number") {
    lastLiquidOrigin = { x: clientX, y: clientY, timestamp: Date.now() }
  }
}

/**
 * Computes a clamped offset (px) from the viewport center toward the last
 * trigger interaction (valid within 800ms), used by Dialog/AlertDialog to
 * bloom from the clicked button like iOS 26 Liquid Glass.
 */
export function consumeLiquidDialogOffset(): { x: number; y: number } {
  if (typeof window === "undefined" || !lastLiquidOrigin) {
    return { x: 0, y: 24 }
  }
  if (Date.now() - lastLiquidOrigin.timestamp > 800) {
    return { x: 0, y: 24 }
  }
  const cx = window.innerWidth / 2
  const cy = window.innerHeight / 2
  const rawX = (lastLiquidOrigin.x - cx) * 0.42
  const rawY = (lastLiquidOrigin.y - cy) * 0.42
  const maxOffset = Math.min(window.innerWidth, window.innerHeight) * 0.24
  const clamp = (value: number) =>
    Math.max(-maxOffset, Math.min(maxOffset, Math.round(value)))

  return {
    x: clamp(rawX),
    y: clamp(rawY),
  }
}

function updatePointerCoords(
  el: HTMLElement,
  clientX: number,
  clientY: number,
  pullStrength = 1.5
) {
  const rect = el.getBoundingClientRect()
  if (rect.width <= 0 || rect.height <= 0) return
  const x = clientX - rect.left
  const y = clientY - rect.top
  el.style.setProperty("--liquid-x", `${x.toFixed(1)}px`)
  el.style.setProperty("--liquid-y", `${y.toFixed(1)}px`)

  // Subtle surface-tension pull toward the touch/cursor point (max ~1.5px)
  const nx = Math.max(-1, Math.min(1, (x / rect.width - 0.5) * 2))
  const ny = Math.max(-1, Math.min(1, (y / rect.height - 0.5) * 2))
  el.style.setProperty("--liquid-tx", `${(nx * pullStrength).toFixed(2)}px`)
  el.style.setProperty("--liquid-ty", `${(ny * (pullStrength * 0.75)).toFixed(2)}px`)
}

function resetLiquidPull(el: HTMLElement) {
  el.style.setProperty("--liquid-tx", "0px")
  el.style.setProperty("--liquid-ty", "0px")
}

function toggleAttr(el: HTMLElement, attr: string) {
  const next = el.getAttribute(attr) === "a" ? "b" : "a"
  el.setAttribute(attr, next)
}

export interface LiquidPointerHandlers<T extends HTMLElement = HTMLElement> {
  onPointerMove?: React.PointerEventHandler<T>
  onPointerDown?: React.PointerEventHandler<T>
  onPointerUp?: React.PointerEventHandler<T>
  onPointerLeave?: React.PointerEventHandler<T>
  onPointerCancel?: React.PointerEventHandler<T>
  onBlur?: React.FocusEventHandler<T>
}

/**
 * Composes zero-re-render Apple iOS 26 Liquid Glass pointer handlers:
 * - Cursor specular refraction lens & subtle surface-tension pull (`--liquid-x/y/tx/ty`)
 * - Soft feathered caustic illumination flow on touch (`data-liquid-ripple`)
 * - Natural isotropic liquid swell on press & critically-damped fluid settle (`data-liquid-settle`)
 * - Modal origin capture for button -> dialog liquid bloom
 */
export function createLiquidPointerHandlers<T extends HTMLElement>(
  enabled: boolean,
  handlers: LiquidPointerHandlers<T>
): LiquidPointerHandlers<T> {
  return {
    onPointerMove: (event) => {
      if (enabled && event.pointerType === "mouse") {
        updatePointerCoords(
          event.currentTarget,
          event.clientX,
          event.clientY,
          1.4
        )
      }
      handlers.onPointerMove?.(event)
    },
    onPointerDown: (event) => {
      recordLiquidOrigin(event.currentTarget, event.clientX, event.clientY)
      if (enabled) {
        const el = event.currentTarget
        updatePointerCoords(el, event.clientX, event.clientY, 1.8)
        el.removeAttribute("data-liquid-settle")
        el.setAttribute("data-liquid-pressed", "true")
        toggleAttr(el, "data-liquid-ripple")
      }
      handlers.onPointerDown?.(event)
    },
    onPointerUp: (event) => {
      if (enabled) {
        const el = event.currentTarget
        const wasPressed = el.getAttribute("data-liquid-pressed") === "true"
        el.removeAttribute("data-liquid-pressed")
        if (wasPressed) {
          toggleAttr(el, "data-liquid-settle")
        }
        if (event.pointerType !== "mouse") {
          resetLiquidPull(el)
        }
      }
      handlers.onPointerUp?.(event)
    },
    onPointerLeave: (event) => {
      if (enabled) {
        const el = event.currentTarget
        el.removeAttribute("data-liquid-pressed")
        el.removeAttribute("data-liquid-settle")
        resetLiquidPull(el)
      }
      handlers.onPointerLeave?.(event)
    },
    onPointerCancel: (event) => {
      if (enabled) {
        const el = event.currentTarget
        el.removeAttribute("data-liquid-pressed")
        el.removeAttribute("data-liquid-settle")
        resetLiquidPull(el)
      }
      handlers.onPointerCancel?.(event)
    },
    onBlur: (event) => {
      if (enabled) {
        const el = event.currentTarget
        el.removeAttribute("data-liquid-pressed")
        el.removeAttribute("data-liquid-settle")
        resetLiquidPull(el)
      }
      handlers.onBlur?.(event)
    },
  }
}
