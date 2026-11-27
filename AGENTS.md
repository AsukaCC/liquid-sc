# AGENTS.md

给在本仓库工作的人和编码代理的说明。所有工具通用，不依赖任何特定编辑器或 AI 产品。

## 项目概览

`liquid-sc` 是发布到 npm 的 React 组件库，包名 `@asukacc/liquid-sc`，仓库地址 <https://github.com/AsukaCC/liquid-sc>。

- 组件源自 [shadcn/ui](https://ui.shadcn.com/)：Base UI 底层，`base-nova` 风格。
- 在原版上加了克制的苹果风格玻璃材质：系统蓝强调色、`0.75rem` 圆角、系统字体，只有悬浮层是半透明的。
- 技术栈：React 19、TypeScript、Tailwind CSS v4、Vite 8、`class-variance-authority`、`cn`。
- 仓库同时包含一个文档站（中文、日文、英文），用于预览组件。文档站不会发布到 npm。

## 环境与命令

需要 Node.js 20.19 或更高版本（Vite 8 的要求）。npm 和 pnpm 都可以用，仓库提交的是 `package-lock.json`。

```bash
npm install
npm run dev          # 文档站开发服务器，默认 http://localhost:5173/
npm run typecheck    # tsc -b，覆盖组件、文档站和配置文件
npm run i18n:check   # 检查文档的中文、日文翻译是否齐全
npm run lint         # ESLint
npm run format       # Prettier
npm run build        # 构建 npm 包到 dist/
npm run build:docs   # 构建文档站到 dist-docs/
npm run pack:check   # 列出将要发布的文件
```

开发时文档站按 `d` 切换亮色和暗色。

## 目录结构

| 路径 | 内容 | 能否手改 |
| --- | --- | --- |
| `src/components/ui` | 组件源码，也就是 npm 包的内容 | 可以 |
| `src/styles/liquid-glass.css` | 主题变量、`--glass-*` 变量、`glass*` 工具类、基础层 | 可以 |
| `src/lib`、`src/hooks` | `cn` 工具、代码高亮、组件用到的 hooks | 可以 |
| `src/index.ts` | 包根的总入口 | 不要，由构建脚本生成 |
| `src/index.css` | 文档站入口样式，引入 Tailwind 和 `liquid-glass.css` | 可以 |
| `src/docs/*.tsx`、`src/docs/parse.ts` | 文档站外壳、MDX 解析与渲染 | 可以 |
| `src/docs/guides` | 介绍、安装、主题、深色模式指南，每篇按 `名称.en/zh/ja.mdx` 分三份 | 可以 |
| `src/docs/i18n.ts`、`src/docs/translations` | 界面文字和组件页翻译 | 可以 |
| `src/docs/component-names.ts` | 组件的中文、日文名称 | 可以 |
| `scripts/check-i18n.mjs` | 列出缺翻译的句子和缺语言的指南 | 可以 |
| `src/docs/content`、`src/docs/examples`、`src/docs/skipped`、`src/docs/registry.ts` | 从上游同步的文档和示例 | 不要，会被同步脚本覆盖 |
| `scripts/build-lib.mjs` | npm 包构建脚本 | 可以 |
| `scripts/sync-docs.mjs` | 从 shadcn/ui 同步文档和示例 | 可以 |
| `dist/`、`dist-docs/` | 构建产物 | 不提交 |

## 代码风格

- Prettier 配置见 `.prettierrc`：不写分号，双引号，两格缩进，ES5 尾随逗号，宽度 80。Tailwind 类名由插件自动排序。
- 组件写法和 shadcn/ui 保持一致：
  - 函数组件，接收 `React.ComponentProps<...>`，不使用 `forwardRef`。
  - 根元素带 `data-slot="组件名"`。
  - 类名用 `cn()` 合并，并允许外部传入 `className` 覆盖。
  - 变体用 `cva` 定义，同时导出 `xxxVariants`。
- 组件之间用 `@/components/ui/*` 互相引用。构建脚本会改写成相对路径。
- 需要客户端能力的组件，文件第一行写 `"use client"`。构建脚本会把它保留到产物里。
- 新文件和改动都要通过 `npm run typecheck` 和 `npm run lint`。`src/docs/examples` 和 `src/docs/skipped` 是上游代码，不参与 lint，也不参与 app 的类型检查。

## 样式约定

- 颜色只用语义变量，例如 `bg-popover`、`text-muted-foreground`、`border-border`，以及 `--glass-*`。不要写死颜色值。
- 亮色和暗色共用同一套类名，只改变量。暗色由 `<html>` 上的 `dark` 类名触发。
- 玻璃材质只用于悬浮在内容上方的层：

  | 工具类 | 用在 |
  | --- | --- |
  | `glass` | 弹出层、各类菜单、选择框、组合框、悬停卡片、导航菜单、Toast |
  | `glass glass-thick` | 对话框、警告对话框、Sheet、Drawer |
  | `glass-control` | `outline` 按钮 |
  | `glass-sheen` | `default`、`secondary` 按钮的顶部高光 |
  | `glass-bar` | 吸顶导航栏 |

- 卡片、输入框、表格和正文保持实底，不要整体玻璃化。
- 新增的玻璃层必须保留两种退回：浏览器不支持 `backdrop-filter` 时的不透明底色，以及 `prefers-reduced-transparency: reduce` 时的不透明底色。
- 动画要尊重 `prefers-reduced-motion`。不要移除焦点样式。

## 依赖

- 组件运行时用到的包写进 `dependencies`，只给文档站或示例用的包写进 `devDependencies`。
- `react`、`react-dom`、`tailwindcss` 是对等依赖，不要挪进 `dependencies`。
- 加依赖前先确认组件确实需要它。`dependencies` 里的包会装进每个使用者的项目。

## 文档站与翻译

- 组件页原文是英文，与 ui.shadcn.com 保持一致。不要改写 `src/docs/content` 里的英文原文。
- 组件页渲染时会自动改成 npm 包的用法：安装块换成 `npm install @asukacc/liquid-sc`，代码里的 `@/components/ui/*`、`@/lib/utils`、`@/hooks/*` 显示为 `@asukacc/liquid-sc/*`。这些转换在 `src/docs/parse.ts`，不要去改原文。
- 指南页（`src/docs/guides`）是本项目自己写的，三种语言各一份，改一份时同步改另外两份。
- 组件页的翻译按整句精确匹配。界面文字在 `src/docs/i18n.ts`；组件页句子在 `src/docs/translations/<页面>.ts`，格式是 `"英文": ["中文", "日文"]`，新文件要加进 `translations/index.ts`。
- 改了文档或重新同步后运行 `npm run i18n:check`，CI 也会运行它，有缺漏时构建失败。
- 侧边栏、目录和标题里组件名保持英文，旁边显示 `component-names.ts` 里的中文或日文名。
- 只翻译说明文字。组件名、属性名、变体名（如 `default`、`outline`、`ghost`）、代码和框架名保持英文。
- 链接文字可以翻译，但 Markdown 链接的地址和行内代码必须原样保留。
- 重新同步文档要先把上游浅克隆到 `/tmp/shadcn-ui-docs`，再运行 `node scripts/sync-docs.mjs`。同步后 `examples` 和 `skipped` 会整体重写。

## 修改组件的流程

1. 改 `src/components/ui` 里的源码。涉及主题时同时改 `src/styles/liquid-glass.css`。
2. 用 `npm run dev` 在文档站对应页面检查亮色、暗色、键盘操作和窄屏。
3. 运行 `npm run typecheck`、`npm run lint`、`npm run build`。
4. 改了公开 API、导出或样式变量时，同步更新 `README.md`。

用 `npx shadcn@latest add <组件> --overwrite` 拉上游新版会冲掉玻璃类名。先用 `--diff` 看差异，再手动合并。

## 发布

1. 在 `package.json` 里按语义化版本修改 `version`。
2. 运行 `npm run pack:check`，确认只包含 `dist/`、`README.md`、`LICENSE` 和 `package.json`。
3. 运行 `npm publish` 或 `pnpm publish`。`prepublishOnly` 会先执行类型检查、lint 和构建。

## 文档站部署

- 推送到 `main` 后，`.github/workflows/docs.yml` 会依次运行 lint、翻译检查和组件库构建，再构建文档站并发布到 GitHub Pages：<https://asukacc.github.io/liquid-sc/>。
- Pages 部署在 `/liquid-sc/` 子路径下，由环境变量 `DOCS_BASE` 传给 Vite。文档站里的站内链接和地址栏读写都要经过 `src/docs/base.ts` 的 `withBase` 和 `appPath`，不要直接写 `/docs/...` 当作 `href`。
- GitHub Pages 没有服务端重写，深链接依赖构建时复制出的 `404.html`。

## 提交与 PR

- 一次提交只做一件事。提交信息写清改了什么、为什么改。
- 不要提交 `dist/`、`dist-docs/`、`node_modules/`、`*.tgz`、`.pnpm-store/`。
- PR 描述里写明影响了哪些组件，改样式的附上亮色和暗色截图。
- 不要提交密钥、令牌或 `.npmrc` 里的认证信息。

## 许可

MIT。组件源自 shadcn/ui（MIT，© shadcn）。保留 `LICENSE` 里的上游版权声明。
