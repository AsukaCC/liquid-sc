import * as React from "react"

export function useCopyToClipboard() {
  const [isCopied, setIsCopied] = React.useState(false)

  const copyToClipboard = React.useCallback(async (value: string) => {
    await navigator.clipboard.writeText(value)
    setIsCopied(true)
    window.setTimeout(() => setIsCopied(false), 2000)
  }, [])

  return { copyToClipboard, isCopied }
}
