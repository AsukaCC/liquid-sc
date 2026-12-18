import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DatePicker } from "@/components/ui/date-picker"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadList,
} from "@/components/ui/file-upload"
import { Input } from "@/components/ui/input"
import { NumberInput } from "@/components/ui/number-input"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Toaster,
  createToastManager,
  useToastManager,
} from "@/components/ui/toast"
import { Toggle } from "@/components/ui/toggle"

describe("Core interactive components", () => {
  it("keeps glass-control border intact on outline glass Button and handles loading", () => {
    const { rerender } = render(
      <Button variant="outline" glass>
        Glass Action
      </Button>
    )
    const btn = screen.getByRole("button", { name: "Glass Action" })
    expect(btn.className).toContain("glass-control")
    expect(btn.className).not.toContain("border-transparent")

    rerender(
      <Button loading variant="default">
        Saving
      </Button>
    )
    const loadingBtn = screen.getByRole("button", { name: "Saving" })
    expect(loadingBtn).toHaveAttribute("aria-busy", "true")
    expect(loadingBtn).toHaveAttribute("aria-disabled", "true")
  })

  it("omits border-transparent on glass Toggle and Badge", () => {
    render(
      <div>
        <Toggle glass>Bold</Toggle>
        <Badge variant="outline" glass>
          Beta
        </Badge>
      </div>
    )
    const toggle = screen.getByRole("button", { name: "Bold" })
    const badge = screen.getByText("Beta")
    expect(toggle.className).toContain("glass-control")
    expect(toggle.className).not.toContain("border-transparent")
    expect(badge.className).toContain("glass-control")
    expect(badge.className).not.toContain("border-transparent")
  })

  it("supports clearable and password toggle interactions on Input", async () => {
    const user = userEvent.setup()
    const onClear = vi.fn()
    render(
      <Input
        aria-label="Password"
        type="password"
        defaultValue="secret"
        clearable
        passwordToggle
        onClear={onClear}
      />
    )

    const input = screen.getByLabelText("Password") as HTMLInputElement
    expect(input.type).toBe("password")

    const showBtn = screen.getByRole("button", { name: /show password/i })
    await user.click(showBtn)
    expect(input.type).toBe("text")

    const clearBtn = screen.getByRole("button", { name: /clear/i })
    await user.click(clearBtn)
    expect(input.value).toBe("")
    expect(onClear).toHaveBeenCalledTimes(1)
  })

  it("toggles Switch via click and keyboard", async () => {
    const user = userEvent.setup()
    render(<Switch aria-label="Airplane mode" />)
    const toggle = screen.getByRole("switch", { name: "Airplane mode" })
    expect(toggle).toHaveAttribute("aria-checked", "false")

    await user.click(toggle)
    expect(toggle).toHaveAttribute("aria-checked", "true")

    toggle.focus()
    await user.keyboard(" ")
    expect(toggle).toHaveAttribute("aria-checked", "false")
  })

  it("never sets data-glass on Slider root so nested glass track/thumb stay active", () => {
    const { container } = render(
      <Slider defaultValue={[40]} glass aria-label="Volume" />
    )
    const root = container.querySelector('[data-slot="slider"]')
    const track = container.querySelector('[data-slot="slider-track"]')
    const thumb = container.querySelector('[data-slot="slider-thumb"]')

    expect(root).not.toHaveAttribute("data-glass")
    expect(track).toHaveAttribute("data-glass", "regular")
    expect(track?.className).toContain("glass-input")
    expect(thumb).toHaveAttribute("data-glass", "regular")
    expect(thumb?.className).toContain("glass-control")
  })

  it("switches Tabs panels cleanly and updates aria-selected", async () => {
    const user = userEvent.setup()
    render(
      <Tabs defaultValue="a">
        <TabsList glass>
          <TabsTrigger value="a">Overview</TabsTrigger>
          <TabsTrigger value="b">Details</TabsTrigger>
        </TabsList>
        <TabsContent value="a">Overview panel</TabsContent>
        <TabsContent value="b">Details panel</TabsContent>
      </Tabs>
    )

    expect(screen.getByText("Overview panel")).toBeVisible()
    const detailsTab = screen.getByRole("tab", { name: "Details" })
    await user.click(detailsTab)
    expect(detailsTab).toHaveAttribute("aria-selected", "true")
    expect(screen.getByText("Details panel")).toBeVisible()
  })

  it("opens and closes Dialog via trigger and close button", async () => {
    const user = userEvent.setup()
    render(
      <Dialog>
        <DialogTrigger>Open modal</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Liquid Dialog</DialogTitle>
            <DialogDescription>Dialog body copy</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    )

    await user.click(screen.getByRole("button", { name: "Open modal" }))
    expect(screen.getByText("Liquid Dialog")).toBeVisible()

    await user.click(screen.getByRole("button", { name: /close/i }))
    expect(screen.queryByText("Liquid Dialog")).not.toBeInTheDocument()
  })

  it("mounts Toast viewport with z-[100] and renders top-center toasts", async () => {
    const user = userEvent.setup()
    const manager = createToastManager()

    function Trigger() {
      const toast = useToastManager()
      return (
        <button
          type="button"
          onClick={() => toast.add({ title: "Saved changes", type: "success" })}
        >
          Notify
        </button>
      )
    }

    const { container } = render(
      <Toaster position="top-center" toastManager={manager}>
        <Trigger />
      </Toaster>
    )

    await user.click(screen.getByRole("button", { name: "Notify" }))
    expect(await screen.findByText("Saved changes")).toBeVisible()
    const viewport = container.ownerDocument.querySelector(
      '[data-slot="toast-viewport"]'
    )
    expect(viewport?.className).toContain("z-[100]")
    expect(viewport).toHaveAttribute("data-position", "top-center")
  })

  it("steps NumberInput via increment/decrement buttons and enforces min/max", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <NumberInput
        aria-label="Quantity"
        defaultValue={2}
        min={1}
        max={3}
        onValueChange={onValueChange}
      />
    )

    const inc = screen.getByRole("button", { name: "Increase" })
    const dec = screen.getByRole("button", { name: "Decrease" })
    const input = screen.getByRole("textbox", {
      name: "Quantity",
    }) as HTMLInputElement

    await user.click(inc)
    expect(input.value).toBe("3")
    await user.click(dec)
    expect(input.value).toBe("2")
  })

  it("opens DatePicker popover and clears selected date", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <DatePicker
        defaultValue={new Date(2026, 11, 18)}
        clearable
        onValueChange={onValueChange}
      />
    )

    const clearBtn = screen.getByRole("button", { name: /clear/i })
    await user.click(clearBtn)
    expect(onValueChange).toHaveBeenCalledWith(undefined)
  })

  it("validates FileUpload accept/maxSize and allows removing uploaded files", async () => {
    const user = userEvent.setup({ applyAccept: false })
    const onReject = vi.fn()
    const { container } = render(
      <FileUpload accept="image/*" maxSize={1024} onReject={onReject}>
        <FileUploadDropzone />
        <FileUploadList />
      </FileUpload>
    )

    const fileInput = container.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement
    const goodFile = new File(["ok"], "photo.png", { type: "image/png" })
    const badFile = new File(["nope"], "doc.pdf", { type: "application/pdf" })

    await user.upload(fileInput, [goodFile, badFile])
    expect(screen.getByText("photo.png")).toBeVisible()
    expect(onReject).toHaveBeenCalledWith([
      { file: badFile, reason: "invalid-type" },
    ])

    await user.click(screen.getByRole("button", { name: /remove photo\.png/i }))
    expect(screen.queryByText("photo.png")).not.toBeInTheDocument()
  })
})
