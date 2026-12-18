# @asukacc/liquid-sc

文档与在线预览：<https://asukacc.github.io/liquid-sc/>

基于 [shadcn/ui](https://ui.shadcn.com/)（Base UI、nova 风格）的 React 组件库，在原版上加了克制的苹果风格玻璃材质：系统蓝强调色、更大的圆角、系统字体，只有悬浮层是半透明的。

## 安装

需要 React 19 和 Tailwind CSS v4。

```bash
npm install @asukacc/liquid-sc
# 或
pnpm add @asukacc/liquid-sc
```

在项目的全局 CSS 里，紧跟 Tailwind 之后引入组件库样式：

```css
@import "tailwindcss";
@import "@asukacc/liquid-sc/styles.css";
```

`styles.css` 包含主题变量、玻璃工具类、shadcn 的自定义变体和动画，并通过 `@source` 让 Tailwind 扫描组件里的类名，不需要另外配置 `content`。如果只需要颜色与主题变量，也可以单独引入 `@asukacc/liquid-sc/tokens.css`。

### 可选对等依赖（按需安装）

为避免安装体积膨胀，仅由单个重型组件使用的第三方库声明为可选 `peerDependencies`。仅在使用对应组件时按需安装即可：

| 组件 | 需安装的可选依赖 |
| --- | --- |
| `Calendar` / `DatePicker` / `DateRangePicker` | `react-day-picker` |
| `Chart` | `recharts` |
| `CodeBlock` | `shiki` |
| `Carousel` | `embla-carousel-react` |
| `Command` | `cmdk` |
| `InputOTP` | `input-otp` |
| `Resizable` | `react-resizable-panels` |

深色模式：给 `<html>` 加上 `dark` 类名。

## 使用

每个组件都有单独的入口，可以按需安装对应的可选依赖。包根入口会加载所有组件，使用该入口时需要安装上表的全部可选依赖。

```tsx
import { Button } from "@asukacc/liquid-sc/button"
import { Dialog, DialogContent, DialogTrigger } from "@asukacc/liquid-sc/dialog"
import { cn } from "@asukacc/liquid-sc/utils"

// 或
import { Button, Dialog } from "@asukacc/liquid-sc"
```

用到 `Tooltip` 或组件内置多语言时，可以在应用根部包裹对应的 Provider：

```tsx
import { LiquidLocaleProvider } from "@asukacc/liquid-sc/locale"
import { TooltipProvider } from "@asukacc/liquid-sc/tooltip"

export function App({ children }: { children: React.ReactNode }) {
  return (
    <LiquidLocaleProvider defaultLocale="auto" syncDocument>
      <TooltipProvider>{children}</TooltipProvider>
    </LiquidLocaleProvider>
  )
}
```

`LiquidLocaleProvider` 内置 9 种语言词典（`en`、`zh`、`zh-TW`、`ja`、`ko`、`es`、`fr`、`de`、`ar`，并支持 `messages` 局部覆盖），默认 `defaultLocale="auto"` 按浏览器语言列表自动匹配，并在阿拉伯语（`ar`）下自动切换 RTL；同时驱动 `Input`、`Toast`、`Alert`、`Dialog`、`Sheet`、`Pagination`、`Breadcrumb`、`CommandDialog`、`CodeBlockCopyButton`、`Sidebar`、`Carousel`、`Questionnaire`、`MessageScroller`、`Spinner`、`Calendar` 等组件的内置按钮、通知状态标题与无障碍文案。

组件的 API 与 [shadcn/ui 的 Base UI 文档](https://ui.shadcn.com/docs/components) 一致。

## 液态玻璃（Liquid Glass）

玻璃材质使用 CSS 实现背景模糊、边缘高光与内部光泽。按钮和切换控件会根据指针位置更新高光，`TabsList` 内置跟随选中标签移动的指示器，并从 `@asukacc/liquid-sc/tabs` 导出 `TabsIndicator`。

0.2.0 通过各组件的 `glass` 属性控制材质。如果项目曾使用开发版的 `LiquidGlassProvider` 或 `useLiquidGlass`，升级时请移除这些引用。自定义控件可以从 `@asukacc/liquid-sc/utils` 导入 `createLiquidPointerHandlers` 来组合指针事件，或使用 `recordLiquidOrigin` 和 `consumeLiquidDialogOffset` 获取相对于视口中心的弹窗动效偏移量。

### 交互反馈

主按钮用实色承托文字。`--primary-hover` 和 `--primary-pressed` 分别控制悬停与按压颜色。对带有 `glass-sheen` 的强调色控件，`clear`、`regular` 和 `thick` 通过 `--glass-sheen-stop` 调整顶部渐变的覆盖范围。`--liquid-lens` 和 `--liquid-ripple-core` 控制指针高光与按压波纹。

按钮松开时从当前尺寸回弹。开关和标签指示器跟随选中状态滑动，键盘操作和指针操作共用过渡。开启“减少动态效果”后，控件即时切换，指针高光和波纹关闭，对话框和弹出菜单仅保留短暂淡入淡出。

### 组件级 `glass` 属性

所有悬浮层、表单与表面组件均支持统一的 `glass` 属性：

```ts
type LiquidGlassProp = boolean | "regular" | "clear" | "thick"
```

- 悬浮层组件（`DialogContent`、`AlertDialogContent`、`SheetContent`、`DrawerContent`、`PopoverContent`、`DropdownMenuContent`、`ContextMenuContent`、`MenubarContent`、`SelectContent`、`ComboboxContent`、`HoverCardContent`、`NavigationMenu`、`Toast`、`Button`）默认开启液态玻璃，传 `glass={false}` 可退回纯实底，传 `"regular" | "clear" | "thick"` 可切换通透度层级。
- 实底表面与表单组件（`Card`、`TabsList`、`Badge`、`TooltipContent`、`Alert`、`Toggle`、`ToggleGroup`、`Switch`、`Slider`、`Command`、`Sidebar`、`Input`、`Textarea`、`InputGroup`、`NativeSelect`、`SelectTrigger`、`Table`、`Accordion`、`Calendar`、`CodeBlock`、`Progress`、`Checkbox`、`RadioGroupItem`、`Kbd`、`Empty`、`Item`、`BubbleContent`、`Attachment`、`PaginationContent`、`BreadcrumbList`、`AvatarFallback` 等）默认保持实底，传入 `glass` 或 `glass="clear" | "regular" | "thick"` 按需开启。

```tsx
import { Card } from "@asukacc/liquid-sc/card"
import { DialogContent } from "@asukacc/liquid-sc/dialog"
import { Input } from "@asukacc/liquid-sc/input"

<Card glass>默认液态玻璃卡片</Card>
<Card glass="clear">高通透液态玻璃卡片</Card>
<Input glass clearable placeholder="搜索..." />
<Input type="password" clearable placeholder="输入密码..." />
<DialogContent glass={false}>退回纯实底弹窗</DialogContent>
```

### 增强型表单与常用组件能力

在完全兼容 shadcn/ui（Base UI）原生 API 的前提下，核心组件内置了生产级高频交互与状态增强（并自动适配 RTL、9 语言无障碍文案、亮/暗色与减弱动态效果）：

- **输入与表单**：
  - `Input`：`type="password"` 默认内置明文切换按钮（`passwordToggle={false}` 可关闭，支持受控 `passwordVisible` / `onPasswordVisibleChange`）；支持 `clearable` / `onClear`、`startAddon`、`endAddon`、`loading`、`showCount`、`inputClassName`。
  - `Textarea`：支持 `clearable` / `onClear`、`showCount`、`loading`、`autoResize`（含 Firefox 回退）、`textareaClassName`。
  - `Button`：支持 `loading`、`loadingText`、`spinnerPlacement`。
  - `Checkbox` / `CheckboxGroup`：支持 `indeterminate` 半选态（减号图标）及分组容器；`RadioGroup` 支持 `orientation="horizontal" | "vertical"`；`Switch` 支持 `loading`；`Slider` 支持单值/区间、`showTooltip`、`tooltipFormatter`、`marks`。
  - `InputOTP`：支持 `size`、`mask` 密码掩码、占位符与正则常量导出；`SelectTrigger` / `ComboboxInput` / `CommandInput` 支持 `loading`（`CommandInput` 另支持 `clearable`、`CommandLoading`）；`ComboboxClear` 独立导出；`Label` 支持 `required` 标记。
  - **复合表单组件**：内置 `DatePicker` / `DateRangePicker`（基于 `Calendar` + `Popover`，支持 `Intl.DateTimeFormat` 国际化与 `clearable`）、`NumberInput`（基于 Base UI `NumberField`，支持步进按钮、键盘微调与范围约束）、`FileUpload`（拖拽上传区、文件类型/体积/数量校验与列表管理）。
- **反馈、悬浮层与展示**：
  - `Alert` / `Badge` / `Progress` / `AvatarBadge` / `AlertDialogMedia`：新增 `--success`、`--warning`、`--info` 语义色支持；`Alert` 支持 `closable`；`Badge` 支持 `size`、`dot`、`closable`；`Progress` 支持 `value={null}` 不确定态动画、`size` 与 `variant`。
  - `Dialog` / `Sheet` / `Drawer` / `Popover` / `HoverCard`：支持 `size` 预设、`DialogBody` / `SheetBody` / `DrawerBody` 滚动区、多层级嵌套弹窗深度缩暗、`PopoverClose` / `showCloseButton`、`AlertDialogClose` 与 `HoverCardContent` 可选箭头 `showArrow`。
  - `AlertDialogAction` 默认在确认后关闭弹窗。传入 `onClick` 或使用 `type="submit"`、`type="reset"` 时，由调用方控制关闭时机，便于等待校验或异步操作完成。
  - `Toast`：新增 `position` 位置配置（支持全部顶/底部定位）、语义图标着色与 `toast.success` / `info` / `warning` / `error` / `loading` 快捷方法。
  - `Tabs`（窄屏溢出边缘渐隐遮罩与自动滚入视野）、`Table`（`striped`、`stickyHeader`、`density`、`containerClassName`）、`Pagination`（`disabled`）、`Carousel`（`CarouselDots`）、`ScrollArea`（`orientation="vertical" | "horizontal" | "both"`）、`Skeleton`（`variant`、`animation="shimmer"`）、`Spinner`（`size`、`variant`）、`Separator`（`variant`、`label`）、`Card`（`interactive`）；配套导出 `useScrolled` Hook，配合 `glass-bar` 的 `data-scrolled` 实现滚动感知玻璃导航栏。
- **AI 与对话组件**：`BubbleTyping`（流式打字指示器）、`MessageActions` / `MessageCopyButton`、`Attachment` 进度条与 `AttachmentRemove`、`MessageScrollerButton`（`glass`、`unreadCount`）、`QuestionnaireReset`、`TraceLine` `status="success"`。
- **轻量化聚焦虚化光晕**：输入框、选择器、文本域、组合框等表单控件统一使用 `--focus-ring-glow` / `shadow-focus`（柔和扩散虚化光晕，并适配 `prefers-contrast: more`）。

### 工具类与 CSS 变量

| 工具类 | 用在 |
| --- | --- |
| `glass` | 弹出层、各类菜单、选择框、组合框、悬停卡片、导航菜单、Toast、玻璃卡片 |
| `glass glass-clear` | 高通透液态玻璃层级 |
| `glass glass-thick` | 对话框、警告对话框、Sheet、Drawer 等厚重层级 |
| `glass-control` | 按钮、切换控件、标签栏、徽章等交互控件 |
| `glass-sheen` | `default`、`secondary` 按钮及强调色控件的顶部镜面高光 |
| `glass-ghost` | 幽灵按钮在悬停和展开时的填充 |
| `glass-scrim` | 对话框、Sheet 和 Drawer 遮罩的背景模糊 |
| `glass-input` | 输入框、文本域、选择器等表单输入控件 |
| `glass-bar` | 吸顶导航栏、菜单栏、侧边栏、分页条 |
| `glass-bar-edge` | 吸顶导航栏底部的柔和滚动边缘过渡（Scroll Edge Effect） |

颜色和光学强度来自 `--glass-*` 变量（`--glass-fill`、`--glass-fill-clear`、`--glass-fill-strong`、`--glass-blur`、`--glass-saturate`、`--glass-brightness`、`--glass-highlight`、`--glass-rim-side`、`--glass-edge`、`--glass-shadow` 等）。在自己的 CSS 里覆盖即可调整：

```css
:root {
  --glass-fill: oklch(1 0 0 / 55%);
  --glass-blur: 30px;
}
```

浏览器不支持 `backdrop-filter`，或系统开启“减少透明度”（`prefers-reduced-transparency: reduce`，或子树设置 `data-reduced-transparency="true"`）、“增强对比度”（`prefers-contrast: more`）或 Windows 强制配色（`forced-colors: active`）时，所有玻璃层、焦点轮廓与交互轨道会自动退回为高对比度不透明样式；同时在玻璃容器内部嵌套控件时会自动抑制重复的 `backdrop-filter` 叠层。

### 浏览器支持基线

- **推荐现代基线**：Chrome / Edge 111+、Safari 16.4+、Firefox 113+（原生支持 `oklch`、`color-mix()` 与 `backdrop-filter`）。
- **渐进降级特性**：`Textarea` 的 `field-sizing: content` 与 `Drawer` 的 `interpolate-size: allow-keywords` 均已内置非 Chromium 浏览器的 JS 尺寸回退。

`--link` 提供适配亮色与暗色模式的高对比度链接与强调文字颜色；`--success`、`--warning`、`--info` 提供与 `--destructive` 一致的语义状态色；`--focus-ring-glow` / `--focus-ring-glow-destructive`（Tailwind 令牌 `shadow-focus` / `shadow-focus-destructive`）控制表单输入控件的柔和聚焦虚化光晕；`--overlay-scrim` 控制 Dialog、AlertDialog、Sheet 和 Drawer 的遮罩颜色。`--glass-tab-pill-fill`、`--glass-tab-pill-ring` 和 `--glass-tab-pill-shadow` 控制玻璃标签指示器的填充、描边和阴影。`--scrollbar-track`、`--scrollbar-thumb`、`--scrollbar-thumb-hover` 和 `--scrollbar-thumb-active` 控制滚动条颜色。`--glass-control-hover-shadow`、`--glass-nested-control-fill`、`--glass-nested-input-fill` 和 `--glass-input-inset` 分别控制玻璃控件的悬停阴影、嵌套玻璃内部填充与输入框内阴影。

## AI 辅助开发提示词

项目为 Cursor、Claude Code、Codex、Antigravity 等 AI 编码助手内置了完整的组件引用规则与提示词：

- 在线文档的「AI 提示词」页面（`/docs/ai-prompt`）提供一键复制的 `AGENTS.md` / `CLAUDE.md` / `.cursor/rules` 规则模板与任务提示词。
- 静态索引文件位于 [`public/llms.txt`](./public/llms.txt)（文档站可访问 `/llms.txt`）。
- 每个组件文档页顶部也支持一键复制针对该组件的精简 AI 提示词。

## 开发

组件源码在 `src/components/ui`，主题与玻璃材质按模块组织在 `src/styles/`（`tokens.css`、`glass.css`、`motion.css`、`base.css`，由 `liquid-glass.css` 统一聚合）。

```bash
npm run dev          # 文档站，组件预览与 9 语言文档（默认自动跟随浏览器语言）
npm run test         # 运行 Vitest 组件行为、axe-core 无障碍与 CSS 级联守卫测试
npm run i18n:check   # 检查文档翻译是否齐全
npm run build        # 构建 npm 包到 dist/
npm run build:docs   # 构建文档站到 dist-docs/
npm run pack:check   # 查看将要发布的文件
```

发布：

```bash
npm login
npm publish          # 会先跑类型检查、lint 和构建
# 或
pnpm publish
```

每次推送到 `main`，`.github/workflows/docs.yml` 会构建文档站并发布到 GitHub Pages。

组件页原文在 `src/docs/content`，示例在 `src/docs/examples`，由 `scripts/sync-docs.mjs` 从 shadcn/ui 同步，渲染时自动换成 `@asukacc/liquid-sc` 的安装和导入方式。介绍、安装、主题、深色模式与 AI 提示词指南在 `src/docs/guides`，每篇提供 9 种语言版本（`en`/`zh`/`zh-TW`/`ja`/`ko`/`es`/`fr`/`de`/`ar`）。组件页翻译在 `src/docs/translations` 与 `src/docs/locale-packs.ts`。

用 `npx shadcn@latest add <组件> --overwrite` 更新组件会冲掉玻璃类名，更新前先用 `--diff` 看差异。

## 许可

MIT。组件源自 shadcn/ui（MIT，© shadcn），见 [LICENSE](./LICENSE)。
