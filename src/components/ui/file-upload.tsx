"use client"

import * as React from "react"
import { FileIcon, UploadCloudIcon, XIcon } from "lucide-react"
import { cn } from "cn"

import { useLiquidLocale } from "@/components/ui/locale"
import { resolveLiquidGlass, type LiquidGlassProps } from "@/lib/liquid-glass"

export type FileRejectionReason =
  "file-too-large" | "too-many-files" | "invalid-type"

export interface FileRejection {
  file: File
  reason: FileRejectionReason
}

interface FileUploadContextValue {
  files: File[]
  disabled: boolean
  multiple: boolean
  accept?: string
  dragging: boolean
  setDragging: React.Dispatch<React.SetStateAction<boolean>>
  inputRef: React.RefObject<HTMLInputElement | null>
  openPicker: () => void
  addFiles: (incoming: FileList | File[]) => void
  removeFile: (index: number) => void
  clearFiles: () => void
}

const FileUploadContext = React.createContext<FileUploadContextValue | null>(
  null
)

function useFileUpload() {
  const ctx = React.useContext(FileUploadContext)
  if (!ctx) {
    throw new Error("FileUpload components must be used within <FileUpload />")
  }
  return ctx
}

function matchesAccept(file: File, accept?: string) {
  if (!accept) return true
  const tokens = accept
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean)
  if (tokens.length === 0) return true
  const fileName = file.name.toLowerCase()
  const mime = file.type.toLowerCase()

  return tokens.some((token) => {
    if (token.startsWith(".")) return fileName.endsWith(token)
    if (token.endsWith("/*")) return mime.startsWith(token.slice(0, -1))
    return mime === token
  })
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export interface FileUploadProps extends React.ComponentProps<"div"> {
  files?: File[]
  defaultFiles?: File[]
  onFilesChange?: (files: File[]) => void
  onReject?: (rejections: FileRejection[]) => void
  accept?: string
  multiple?: boolean
  maxFiles?: number
  maxSize?: number
  disabled?: boolean
}

function FileUpload({
  files,
  defaultFiles = [],
  onFilesChange,
  onReject,
  accept,
  multiple = true,
  maxFiles,
  maxSize,
  disabled = false,
  className,
  children,
  ...props
}: FileUploadProps) {
  const inputRef = React.useRef<HTMLInputElement | null>(null)
  const [dragging, setDragging] = React.useState(false)
  const [uncontrolled, setUncontrolled] = React.useState<File[]>(defaultFiles)
  const isControlled = files !== undefined
  const currentFiles = isControlled ? files : uncontrolled

  const updateFiles = React.useCallback(
    (next: File[]) => {
      if (!isControlled) setUncontrolled(next)
      onFilesChange?.(next)
    },
    [isControlled, onFilesChange]
  )

  const addFiles = React.useCallback(
    (incoming: FileList | File[]) => {
      if (disabled) return
      const candidates = Array.from(incoming)
      const accepted: File[] = []
      const rejected: FileRejection[] = []
      const base = multiple ? currentFiles : []

      for (const file of candidates) {
        if (!matchesAccept(file, accept)) {
          rejected.push({ file, reason: "invalid-type" })
          continue
        }
        if (maxSize !== undefined && file.size > maxSize) {
          rejected.push({ file, reason: "file-too-large" })
          continue
        }
        if (
          maxFiles !== undefined &&
          base.length + accepted.length >= maxFiles
        ) {
          rejected.push({ file, reason: "too-many-files" })
          continue
        }
        accepted.push(file)
        if (!multiple) break
      }

      if (rejected.length > 0) onReject?.(rejected)
      if (accepted.length > 0) updateFiles([...base, ...accepted])
    },
    [
      accept,
      currentFiles,
      disabled,
      maxFiles,
      maxSize,
      multiple,
      onReject,
      updateFiles,
    ]
  )

  const removeFile = React.useCallback(
    (index: number) => {
      updateFiles(currentFiles.filter((_, idx) => idx !== index))
    },
    [currentFiles, updateFiles]
  )

  const clearFiles = React.useCallback(() => {
    updateFiles([])
  }, [updateFiles])

  const openPicker = React.useCallback(() => {
    if (disabled) return
    inputRef.current?.click()
  }, [disabled])

  const value = React.useMemo<FileUploadContextValue>(
    () => ({
      files: currentFiles,
      disabled,
      multiple,
      accept,
      dragging,
      setDragging,
      inputRef,
      openPicker,
      addFiles,
      removeFile,
      clearFiles,
    }),
    [
      accept,
      addFiles,
      clearFiles,
      currentFiles,
      disabled,
      dragging,
      multiple,
      openPicker,
      removeFile,
    ]
  )

  return (
    <FileUploadContext.Provider value={value}>
      <div
        data-slot="file-upload"
        data-disabled={disabled ? "" : undefined}
        className={cn("flex w-full flex-col gap-3", className)}
        {...props}
      >
        <input
          ref={inputRef}
          type="file"
          tabIndex={-1}
          aria-hidden="true"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          className="sr-only"
          onChange={(event) => {
            if (event.target.files && event.target.files.length > 0) {
              addFiles(event.target.files)
            }
            event.target.value = ""
          }}
        />
        {children}
      </div>
    </FileUploadContext.Provider>
  )
}

function FileUploadDropzone({
  className,
  glass,
  children,
  onClick,
  onKeyDown,
  onDragEnter,
  onDragOver,
  onDragLeave,
  onDrop,
  ...props
}: React.ComponentProps<"div"> & LiquidGlassProps) {
  const { disabled, dragging, setDragging, openPicker, addFiles } =
    useFileUpload()
  const dragDepth = React.useRef(0)

  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "input",
    solidClassName:
      "border-input bg-muted/25 hover:border-foreground/25 hover:bg-muted/40",
  })

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      data-slot="file-upload-dropzone"
      data-dragging={dragging ? "true" : undefined}
      data-glass={resolvedGlass.dataGlass}
      onClick={(event) => {
        openPicker()
        onClick?.(event)
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          openPicker()
        }
        onKeyDown?.(event)
      }}
      onDragEnter={(event) => {
        event.preventDefault()
        if (disabled) return
        dragDepth.current += 1
        setDragging(true)
        onDragEnter?.(event)
      }}
      onDragOver={(event) => {
        event.preventDefault()
        if (disabled) return
        event.dataTransfer.dropEffect = "copy"
        onDragOver?.(event)
      }}
      onDragLeave={(event) => {
        event.preventDefault()
        dragDepth.current = Math.max(0, dragDepth.current - 1)
        if (dragDepth.current === 0) setDragging(false)
        onDragLeave?.(event)
      }}
      onDrop={(event) => {
        event.preventDefault()
        dragDepth.current = 0
        setDragging(false)
        if (!disabled && event.dataTransfer.files?.length) {
          addFiles(event.dataTransfer.files)
        }
        onDrop?.(event)
      }}
      className={cn(
        "group/dropzone relative flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-6 text-center transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-[var(--ease-liquid)] outline-none focus-visible:border-ring/65 focus-visible:shadow-focus aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[dragging=true]:border-primary data-[dragging=true]:bg-primary/[0.06] data-[dragging=true]:shadow-focus motion-safe:data-[dragging=true]:scale-[1.01] motion-reduce:transition-none",
        resolvedGlass.className,
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <div className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-transform duration-200 ease-[var(--ease-liquid)] group-data-[dragging=true]/dropzone:scale-110 group-data-[dragging=true]/dropzone:bg-primary/12 group-data-[dragging=true]/dropzone:text-link">
            <UploadCloudIcon aria-hidden="true" className="size-5" />
          </div>
          <div className="space-y-0.5 text-sm">
            <p className="font-medium text-foreground">
              Drop files here or click to upload
            </p>
            <p className="text-xs text-muted-foreground">
              Drag and drop from Finder or browse your device
            </p>
          </div>
        </>
      )}
    </div>
  )
}

function FileUploadTrigger({
  className,
  onClick,
  ...props
}: React.ComponentProps<"button">) {
  const { disabled, openPicker } = useFileUpload()
  return (
    <button
      type="button"
      data-slot="file-upload-trigger"
      disabled={disabled || props.disabled}
      onClick={(event) => {
        openPicker()
        onClick?.(event)
      }}
      className={className}
      {...props}
    />
  )
}

function FileUploadList({
  className,
  children,
  ...props
}: React.ComponentProps<"ul">) {
  const { files } = useFileUpload()
  if (files.length === 0 && !children) return null
  return (
    <ul
      data-slot="file-upload-list"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    >
      {children ??
        files.map((file, index) => (
          <FileUploadItem
            key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
            file={file}
            index={index}
          />
        ))}
    </ul>
  )
}

function FileUploadItem({
  file,
  index,
  glass,
  className,
  ...props
}: React.ComponentProps<"li"> &
  LiquidGlassProps & {
    file: File
    index: number
  }) {
  const { removeFile, disabled } = useFileUpload()
  const { messages } = useLiquidLocale()
  const resolvedGlass = resolveLiquidGlass(glass, {
    surface: "control",
    solidClassName: "border-border bg-card",
  })

  return (
    <li
      data-slot="file-upload-item"
      data-glass={resolvedGlass.dataGlass}
      className={cn(
        "flex liquid-enter items-center gap-2.5 rounded-xl border px-3 py-2 text-sm",
        resolvedGlass.className,
        className
      )}
      {...props}
    >
      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
        <FileIcon aria-hidden="true" className="size-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-foreground">{file.name}</p>
        <p className="text-xs text-muted-foreground tabular-nums">
          {formatFileSize(file.size)}
        </p>
      </div>
      <button
        type="button"
        disabled={disabled}
        aria-label={`${messages.remove} ${file.name}`}
        onClick={() => removeFile(index)}
        className="relative inline-flex size-6 shrink-0 liquid-press items-center justify-center rounded-full text-muted-foreground outline-none after:absolute after:-inset-1.5 hover:bg-foreground/[0.08] hover:text-foreground focus-visible:shadow-focus disabled:pointer-events-none disabled:opacity-40 dark:hover:bg-white/[0.12]"
      >
        <XIcon aria-hidden="true" className="size-3.5" />
      </button>
    </li>
  )
}

function FileUploadClear({
  className,
  onClick,
  ...props
}: React.ComponentProps<"button">) {
  const { files, disabled, clearFiles } = useFileUpload()
  if (files.length === 0) return null
  return (
    <button
      type="button"
      data-slot="file-upload-clear"
      disabled={disabled || props.disabled}
      onClick={(event) => {
        clearFiles()
        onClick?.(event)
      }}
      className={className}
      {...props}
    />
  )
}

export {
  FileUpload,
  FileUploadDropzone,
  FileUploadTrigger,
  FileUploadList,
  FileUploadItem,
  FileUploadClear,
  useFileUpload,
}
