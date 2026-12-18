"use client"

import * as React from "react"

/**
 * Tracks whether the window or a given scroll container has scrolled past `threshold` pixels.
 * Pair with `data-scrolled={scrolled}` on a `glass-bar` to keep navigation bars clear at rest
 * and smoothly reveal Apple Liquid Glass once content scrolls underneath.
 */
export function useScrolled(
  threshold = 4,
  targetRef?: React.RefObject<HTMLElement | null>
) {
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const target = targetRef?.current ?? window

    const update = () => {
      const top =
        target instanceof Window
          ? target.scrollY
          : (target as HTMLElement).scrollTop
      const next = top > threshold
      setScrolled((prev) => (prev === next ? prev : next))
    }

    update()
    target.addEventListener("scroll", update, { passive: true })
    return () => {
      target.removeEventListener("scroll", update)
    }
  }, [threshold, targetRef])

  return scrolled
}
