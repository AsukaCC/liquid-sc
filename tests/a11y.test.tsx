import { render } from "@testing-library/react"
import axe from "axe-core"
import { describe, expect, it } from "vitest"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadList,
} from "@/components/ui/file-upload"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { NumberInput } from "@/components/ui/number-input"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

async function expectNoA11yViolations(container: HTMLElement) {
  const results = await axe.run(container, {
    rules: {
      // jsdom does not compute visual colors reliably
      "color-contrast": { enabled: false },
    },
  })
  expect(results.violations).toEqual([])
}

describe("Accessibility checks (axe-core)", () => {
  it("has zero violations on form controls", async () => {
    const { container } = render(
      <form aria-label="Account settings">
        <div>
          <Label htmlFor="email-field">Email</Label>
          <Input
            id="email-field"
            type="email"
            defaultValue="hello@example.com"
            clearable
          />
        </div>
        <div>
          <Label htmlFor="pw-field">Password</Label>
          <Input
            id="pw-field"
            type="password"
            defaultValue="123456"
            passwordToggle
          />
        </div>
        <div className="flex items-center gap-2">
          <Checkbox id="terms" />
          <Label htmlFor="terms">Accept terms</Label>
        </div>
        <div className="flex items-center gap-2">
          <Switch id="notify" />
          <Label htmlFor="notify">Enable notifications</Label>
        </div>
        <Button type="submit" glass>
          Save
        </Button>
      </form>
    )
    await expectNoA11yViolations(container)
  })

  it("has zero violations on Tabs, Alert, and Badge", async () => {
    const { container } = render(
      <div>
        <Tabs defaultValue="general">
          <TabsList glass>
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
          </TabsList>
          <TabsContent value="general">General content</TabsContent>
          <TabsContent value="security">Security content</TabsContent>
        </Tabs>

        <Alert variant="warning">
          <AlertTitle>Heads up</AlertTitle>
          <AlertDescription>Please review before continuing.</AlertDescription>
        </Alert>

        <Badge variant="outline" glass>
          Liquid Glass
        </Badge>

        <NumberInput aria-label="Quantity" defaultValue={1} min={0} max={10} />

        <FileUpload>
          <FileUploadDropzone />
          <FileUploadList />
        </FileUpload>
      </div>
    )
    await expectNoA11yViolations(container)
  })
})
