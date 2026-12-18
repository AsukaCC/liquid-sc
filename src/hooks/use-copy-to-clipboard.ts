import * as React from "react"

export function useCopyToClipboard(timeout = 2000) {
  const [isCopied, setIsCopied] = React.useState(false)
  const timerRef = React.useRef<number | null>(null)

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  const copyToClipboard = React.useCallback(
    async (value: string) => {
      await navigator.clipboard.writeText(value)
      setIsCopied(true)
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => {
        setIsCopied(false)
        timerRef.current = null
      }, timeout)
    },
    [timeout]
  )

  return { copyToClipboard, isCopied }
}
