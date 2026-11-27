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

`styles.css` 包含主题变量、玻璃工具类、shadcn 的自定义变体和动画，并通过 `@source` 让 Tailwind 扫描组件里的类名，不需要另外配置 `content`。

深色模式：给 `<html>` 加上 `dark` 类名。

## 使用

每个组件都有单独的入口，也可以从包根导入：

```tsx
import { Button } from "@asukacc/liquid-sc/button"
import { Dialog, DialogContent, DialogTrigger } from "@asukacc/liquid-sc/dialog"
import { cn } from "@asukacc/liquid-sc/utils"

// 或
import { Button, Dialog } from "@asukacc/liquid-sc"
```

用到 `Tooltip` 的组件需要在应用根部包上 `TooltipProvider`：

```tsx
import { TooltipProvider } from "@asukacc/liquid-sc/tooltip"

export function App({ children }: { children: React.ReactNode }) {
  return <TooltipProvider>{children}</TooltipProvider>
}
```

组件的 API 与 [shadcn/ui 的 Base UI 文档](https://ui.shadcn.com/docs/components) 一致。

## 玻璃风格

| 工具类 | 用在 |
| --- | --- |
| `glass` | 弹出层、下拉菜单、右键菜单、菜单栏、选择框、组合框、悬停卡片、导航菜单、Toast |
| `glass glass-thick` | 对话框、警告对话框、Sheet、Drawer |
| `glass-control` | `outline` 按钮 |
| `glass-sheen` | `default`、`secondary` 按钮的顶部高光 |
| `glass-bar` | 适合吸顶导航栏，自己的页面也可以用 |

颜色和强度来自 `--glass-*` 变量。在自己的 CSS 里覆盖即可调整：

```css
:root {
  --glass-fill: oklch(1 0 0 / 60%);
  --glass-blur: 32px;
}
```

浏览器不支持背景模糊，或系统开启“减少透明度”时，这些层会退回为不透明底色。

## 开发

组件源码在 `src/components/ui`，主题与玻璃材质在 `src/styles/liquid-glass.css`。

```bash
npm run dev          # 文档站，组件预览与中、日、英文档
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

组件页原文在 `src/docs/content`，示例在 `src/docs/examples`，由 `scripts/sync-docs.mjs` 从 shadcn/ui 同步，渲染时自动换成 `@asukacc/liquid-sc` 的安装和导入方式。介绍、安装、主题、深色模式指南在 `src/docs/guides`，每篇有中、日、英三份。组件页的中文和日文翻译在 `src/docs/translations`。

用 `npx shadcn@latest add <组件> --overwrite` 更新组件会冲掉玻璃类名，更新前先用 `--diff` 看差异。

## 许可

MIT。组件源自 shadcn/ui（MIT，© shadcn），见 [LICENSE](./LICENSE)。
