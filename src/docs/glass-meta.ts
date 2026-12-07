import type { Locale } from "@/docs/i18n.ts"
import { packageName } from "@/docs/parse.ts"
import type { LiquidGlassVariant } from "@/lib/liquid-glass.ts"

export type ComponentCategory = "overlays" | "forms" | "layout" | "ai"

export type GlassComponentMeta = {
  /** Whether the component enables glass by default (`glass={true}`). */
  defaultGlass: boolean
  /** Default optical density when `glass` is `true`. */
  defaultVariant: LiquidGlassVariant
  /** The primary component/subcomponent name that accepts the `glass` prop. */
  targetComponent: string
  /** Additional subcomponents that also accept `glass`. */
  extraTargets?: string[]
}

export const COMPONENT_CATEGORIES: Record<string, ComponentCategory> = {
  // Overlays & Menus
  dialog: "overlays",
  "alert-dialog": "overlays",
  sheet: "overlays",
  drawer: "overlays",
  popover: "overlays",
  "dropdown-menu": "overlays",
  "context-menu": "overlays",
  menubar: "overlays",
  "hover-card": "overlays",
  "navigation-menu": "overlays",
  tooltip: "overlays",
  command: "overlays",
  toast: "overlays",

  // Forms & Controls
  button: "forms",
  "button-group": "forms",
  input: "forms",
  "input-group": "forms",
  "input-otp": "forms",
  textarea: "forms",
  select: "forms",
  "native-select": "forms",
  combobox: "forms",
  checkbox: "forms",
  "radio-group": "forms",
  switch: "forms",
  slider: "forms",
  toggle: "forms",
  "toggle-group": "forms",
  calendar: "forms",
  "date-picker": "forms",
  field: "forms",
  label: "forms",

  // Layout & Display
  card: "layout",
  tabs: "layout",
  accordion: "layout",
  alert: "layout",
  badge: "layout",
  avatar: "layout",
  table: "layout",
  "data-table": "layout",
  "code-block": "layout",
  empty: "layout",
  item: "layout",
  kbd: "layout",
  progress: "layout",
  breadcrumb: "layout",
  pagination: "layout",
  sidebar: "layout",
  "aspect-ratio": "layout",
  carousel: "layout",
  chart: "layout",
  collapsible: "layout",
  resizable: "layout",
  "scroll-area": "layout",
  separator: "layout",
  skeleton: "layout",
  spinner: "layout",
  typography: "layout",
  direction: "layout",

  // AI & Chat
  bubble: "ai",
  message: "ai",
  "message-scroller": "ai",
  attachment: "ai",
  marker: "ai",
  questionnaire: "ai",
  trace: "ai",
}

export const CATEGORY_ORDER: ComponentCategory[] = [
  "overlays",
  "forms",
  "layout",
  "ai",
]

export const CATEGORY_LABELS: Record<ComponentCategory, string> = {
  overlays: "Overlays & Menus",
  forms: "Forms & Controls",
  layout: "Layout & Display",
  ai: "AI & Chat",
}

export const GLASS_COMPONENT_META: Record<string, GlassComponentMeta> = {
  // Default-on floating & button components
  button: {
    defaultGlass: true,
    defaultVariant: "regular",
    targetComponent: "Button",
  },
  dialog: {
    defaultGlass: true,
    defaultVariant: "thick",
    targetComponent: "DialogContent",
  },
  "alert-dialog": {
    defaultGlass: true,
    defaultVariant: "thick",
    targetComponent: "AlertDialogContent",
  },
  sheet: {
    defaultGlass: true,
    defaultVariant: "thick",
    targetComponent: "SheetContent",
  },
  drawer: {
    defaultGlass: true,
    defaultVariant: "thick",
    targetComponent: "DrawerContent",
  },
  popover: {
    defaultGlass: true,
    defaultVariant: "regular",
    targetComponent: "PopoverContent",
  },
  "dropdown-menu": {
    defaultGlass: true,
    defaultVariant: "regular",
    targetComponent: "DropdownMenuContent",
    extraTargets: ["DropdownMenuSubContent"],
  },
  "context-menu": {
    defaultGlass: true,
    defaultVariant: "regular",
    targetComponent: "ContextMenuContent",
    extraTargets: ["ContextMenuSubContent"],
  },
  menubar: {
    defaultGlass: true,
    defaultVariant: "regular",
    targetComponent: "MenubarContent",
    extraTargets: ["Menubar", "MenubarSubContent"],
  },
  select: {
    defaultGlass: true,
    defaultVariant: "regular",
    targetComponent: "SelectContent",
    extraTargets: ["SelectTrigger"],
  },
  combobox: {
    defaultGlass: true,
    defaultVariant: "regular",
    targetComponent: "ComboboxContent",
    extraTargets: ["ComboboxInput", "ComboboxChips", "ComboboxChip"],
  },
  "hover-card": {
    defaultGlass: true,
    defaultVariant: "regular",
    targetComponent: "HoverCardContent",
  },
  "navigation-menu": {
    defaultGlass: true,
    defaultVariant: "regular",
    targetComponent: "NavigationMenu",
    extraTargets: ["NavigationMenuList", "NavigationMenuPositioner"],
  },
  toast: {
    defaultGlass: true,
    defaultVariant: "regular",
    targetComponent: "Toast",
  },

  // Opt-in surface & interactive components
  card: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "Card",
  },
  tabs: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "TabsList",
    extraTargets: ["TabsTrigger"],
  },
  badge: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "Badge",
  },
  tooltip: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "TooltipContent",
  },
  alert: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "Alert",
  },
  toggle: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "Toggle",
  },
  "toggle-group": {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "ToggleGroup",
    extraTargets: ["ToggleGroupItem"],
  },
  switch: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "Switch",
  },
  slider: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "Slider",
  },
  command: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "Command",
    extraTargets: ["CommandDialog"],
  },
  sidebar: {
    defaultGlass: false,
    defaultVariant: "thick",
    targetComponent: "Sidebar",
  },
  input: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "Input",
  },
  textarea: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "Textarea",
  },
  "input-group": {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "InputGroup",
  },
  "input-otp": {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "InputOTPSlot",
    extraTargets: ["InputOTPGroup"],
  },
  "native-select": {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "NativeSelect",
  },
  "button-group": {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "ButtonGroup",
    extraTargets: ["ButtonGroupText"],
  },
  accordion: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "Accordion",
    extraTargets: ["AccordionItem"],
  },
  table: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "Table",
  },
  calendar: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "Calendar",
  },
  checkbox: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "Checkbox",
  },
  "radio-group": {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "RadioGroupItem",
  },
  progress: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "Progress",
    extraTargets: ["ProgressTrack"],
  },
  "code-block": {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "CodeBlock",
  },
  empty: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "Empty",
  },
  item: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "Item",
  },
  kbd: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "Kbd",
  },
  bubble: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "BubbleContent",
    extraTargets: ["BubbleReactions"],
  },
  attachment: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "Attachment",
  },
  pagination: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "PaginationContent",
    extraTargets: ["PaginationLink"],
  },
  breadcrumb: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "BreadcrumbList",
  },
  avatar: {
    defaultGlass: false,
    defaultVariant: "regular",
    targetComponent: "AvatarFallback",
    extraTargets: ["AvatarGroupCount"],
  },
}

export function getComponentCategory(slug: string): ComponentCategory {
  return COMPONENT_CATEGORIES[slug] ?? "layout"
}

const COMPONENT_ENHANCED_PROPS: Record<string, string> = {
  input:
    '`clearable`, `onClear`, `passwordToggle` (auto-enabled for `type="password"`), `passwordVisible`, `onPasswordVisibleChange`, `startAddon`, `endAddon`, `loading`, `showCount` (with `maxLength`), `inputClassName`; built-in diffused focus glow (`--focus-ring-glow` / `shadow-focus`)',
  textarea:
    "`clearable`, `onClear`, `showCount` (with `maxLength`), `loading`, `autoResize`, `textareaClassName`; built-in diffused focus glow (`--focus-ring-glow` / `shadow-focus`)",
  button: "`loading`, `loadingText`, `spinnerPlacement`",
  checkbox: "`indeterminate` (minus icon), `CheckboxGroup`",
  "radio-group": '`orientation?: "vertical" | "horizontal"`',
  switch: "`loading`",
  slider:
    "single-value & range support, `showTooltip`, `tooltipFormatter`, `marks` (`SliderMark`)",
  "input-otp":
    "`size`, `mask`, `placeholderChar`, regex exports (`REGEXP_ONLY_CHARS`, `REGEXP_ONLY_DIGITS`, `REGEXP_ONLY_DIGITS_AND_CHARS`)",
  select: '`SelectTrigger` `loading`, `size="sm" | "default" | "lg"`',
  "native-select": '`size="sm" | "default" | "lg"`, `selectClassName`',
  combobox: "`ComboboxInput` `loading`, `ComboboxClear`",
  command: "`CommandInput` `clearable` & `loading`, `CommandLoading`",
  label: "`required`",
  alert:
    "semantic variants (`default`, `destructive`, `success`, `warning`, `info`), `closable`, `onClose`, `alertVariants`",
  badge:
    "semantic variants (`success`, `warning`, `info`), `size`, `dot`, `closable`, `onClose`",
  progress:
    "indeterminate mode (`value={null}`), `size`, `variant` (`default`, `success`, `warning`, `destructive`, `info`), `trackClassName`, `indicatorClassName`",
  dialog: "`DialogContent` `size` presets, `DialogBody`",
  "alert-dialog": "`AlertDialogClose`, `AlertDialogMedia` semantic `variant`",
  sheet:
    "`SheetContent` `size` presets, `SheetBody`, `SheetPortal`, `SheetOverlay`",
  drawer: "`DrawerBody`, `DrawerContent` `showCloseButton`",
  popover: "`PopoverClose`, `PopoverContent` `showCloseButton`",
  toast:
    "`Toaster` / `ToastViewport` `position`, semantic icon tinting, typed helpers `toast.success` / `info` / `warning` / `error` / `loading`, RTL swipe direction",
  table: "`striped`, `stickyHeader`, `density`, `containerClassName`",
  pagination:
    "`disabled` on `PaginationLink` / `PaginationPrevious` / `PaginationNext`",
  carousel:
    "`CarouselDots` (`selectedIndex`, `scrollSnaps`, `scrollTo`), RTL support",
  "scroll-area":
    '`orientation?: "vertical" | "horizontal" | "both"`, `viewportClassName`',
  skeleton:
    '`variant?: "default" | "circular" | "text"`, `animation?: "pulse" | "shimmer" | "none"`',
  spinner: "`size`, `variant`, `spinnerVariants`",
  separator:
    '`variant?: "solid" | "dashed" | "dotted"`, `label`, `labelPosition`',
  card: "`interactive`",
  avatar: "`size` (`xs`..`xl`), `AvatarBadge` semantic `variant`",
  chart: "`useChart`, `ChartTooltipContent` `glass`",
  "code-block": "`codeBlockVariants`, `codeBlockLineVariants`",
  empty: "`emptyMediaVariants`, `size`",
  item: "`itemVariants`, `itemMediaVariants`",
  bubble: "`BubbleTyping`, `bubbleVariants`, `bubbleReactionsVariants`",
  message: "`MessageActions`, `MessageCopyButton`",
  attachment:
    '`Attachment` `progress`, `AttachmentRemove`, `AttachmentGroup` `layout="wrap"`, `attachmentVariants`, `attachmentMediaVariants`',
  "message-scroller":
    "`MessageScrollerButton` `glass` & `unreadCount`, `MessageScrollerViewport` `fade`",
  questionnaire: "`QuestionnaireReset`",
  trace: '`TraceLine` `status="success"`',
  marker: "`shimmer`",
}

export function buildComponentAiPrompt(
  slug: string,
  title: string,
  importStatement: string,
  locale: Locale
): string {
  const glass = GLASS_COMPONENT_META[slug]
  const targets = glass
    ? [glass.targetComponent, ...(glass.extraTargets ?? [])].join(", ")
    : ""
  const enhanced = COMPONENT_ENHANCED_PROPS[slug]

  if (locale === "zh" || locale === "zh-TW") {
    const isTW = locale === "zh-TW"
    return [
      isTW
        ? `請使用 ${packageName} 元件庫中的 ${title} 元件實作介面：`
        : `请使用 ${packageName} 组件库中的 ${title} 组件实现界面：`,
      "",
      isTW
        ? `- 安裝套件：\`npm install ${packageName}\`（已在全域 CSS 引入 \`@import "${packageName}/styles.css";\`）`
        : `- 安装包：\`npm install ${packageName}\`（已在全局 CSS 引入 \`@import "${packageName}/styles.css";\`）`,
      isTW
        ? `- 匯入方式：\`${importStatement.replace(/\n\s*/g, " ")}\``
        : `- 导入方式：\`${importStatement.replace(/\n\s*/g, " ")}\``,
      isTW
        ? "- 底層為 @base-ui/react（不是 Radix UI）：自訂觸發元素請使用 `render={<Element />}`，不要使用 `asChild`。"
        : "- 底层为 @base-ui/react（不是 Radix UI）：自定义触发器元素请使用 `render={<Element />}`，不要使用 `asChild`。",
      glass
        ? isTW
          ? `- 液態玻璃屬性：\`${targets}\` 支援 \`glass?: boolean | "regular" | "clear" | "thick"\`（預設：${glass.defaultGlass ? `開啟 "${glass.defaultVariant}"，傳 \`glass={false}\` 可退回實底` : '關閉，按需傳入 `glass` 或 `glass="clear" | "regular" | "thick"` 開啟'}）。`
          : `- 液态玻璃属性：\`${targets}\` 支持 \`glass?: boolean | "regular" | "clear" | "thick"\`（默认：${glass.defaultGlass ? `开启，层级为 "${glass.defaultVariant}"，传 \`glass={false}\` 可退回实底` : '关闭，按需传入 `glass` 或 `glass="clear" | "regular" | "thick"` 开启'}）。`
        : isTW
          ? "- 此元件為結構／輔助元件，可與支援 `glass` 屬性的容器元件組合使用。"
          : "- 该组件为结构/辅助组件，可与支持 `glass` 属性的容器组件组合使用。",
      ...(enhanced
        ? [
            isTW
              ? `- 內建增強能力（優先使用，勿重複手寫）：${enhanced}。`
              : `- 内置增强能力（优先使用，勿重复手写）：${enhanced}。`,
          ]
        : []),
      isTW
        ? `- 多語系與語意 Token：可用 \`LiquidLocaleProvider\`（\`${packageName}/locale\`，自動偵測 9 語系與 RTL）同步內建文案；顏色請僅使用語意變數（含 \`--success\` / \`--warning\` / \`--info\`）與 \`--focus-ring-glow\`。`
        : `- 多语言与语义 Token：可用 \`LiquidLocaleProvider\`（\`${packageName}/locale\`，自动匹配 9 种语言与 RTL）同步内置文案；颜色仅使用语义变量（含 \`--success\` / \`--warning\` / \`--info\`）与 \`--focus-ring-glow\`。`,
    ].join("\n")
  }

  if (locale === "ja") {
    return [
      `${packageName} の ${title} コンポーネントを使って UI を実装してください：`,
      "",
      `- パッケージ：\`npm install ${packageName}\`（グローバル CSS に \`@import "${packageName}/styles.css";\` を読み込み済み）`,
      `- インポート：\`${importStatement.replace(/\n\s*/g, " ")}\``,
      "- ベースは @base-ui/react（Radix UI ではありません）：トリガーのカスタマイズには `asChild` ではなく `render={<Element />}` を使用してください。",
      glass
        ? `- リキッドグラス属性：\`${targets}\` は \`glass?: boolean | "regular" | "clear" | "thick"\` に対応しています（既定：${glass.defaultGlass ? `有効 "${glass.defaultVariant}"、\`glass={false}\` で不透明に戻せます` : '無効、`glass` または `glass="clear" | "regular" | "thick"` で有効化できます'}）。`
        : "- このコンポーネントは構造・補助用です。`glass` 対応コンポーネントと組み合わせて使用してください。",
      ...(enhanced
        ? [
            `- 内蔵の拡張プロパティ／エクスポート（自作せず優先利用）：${enhanced}。`,
          ]
        : []),
      `- 多言語とトークン：\`${packageName}/locale\` の \`LiquidLocaleProvider\` で 9 言語・RTL を制御し、色はセマンティック変数（\`--success\` / \`--warning\` / \`--info\`）と \`--focus-ring-glow\` を使用してください。`,
    ].join("\n")
  }

  return [
    `Implement this UI using the ${title} component from ${packageName}:`,
    "",
    `- Package: \`npm install ${packageName}\` (with \`@import "${packageName}/styles.css";\` in global CSS)`,
    `- Import: \`${importStatement.replace(/\n\s*/g, " ")}\``,
    "- Primitives: built on @base-ui/react (NOT Radix UI). Use `render={<Element />}` instead of `asChild`.",
    glass
      ? `- Liquid Glass prop: \`${targets}\` accept \`glass?: boolean | "regular" | "clear" | "thick"\` (default: ${glass.defaultGlass ? `enabled as "${glass.defaultVariant}"; pass \`glass={false}\` for solid fallback` : 'disabled; pass `glass` or `glass="clear" | "regular" | "thick"` to opt in'}).`
      : "- This is a structural/helper component; compose it with glass-capable surfaces as needed.",
    ...(enhanced
      ? [
          `- Built-in enhanced props/exports (use directly instead of hand-rolling): ${enhanced}.`,
        ]
      : []),
    `- Locale & tokens: wrap root in \`LiquidLocaleProvider\` (\`${packageName}/locale\`) for 9-language labels & RTL, and use semantic tokens (including \`--success\`, \`--warning\`, \`--info\`, \`--focus-ring-glow\`).`,
  ].join("\n")
}
