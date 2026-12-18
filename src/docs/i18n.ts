import type { LiquidLocale } from "../lib/locale.ts"
import { extendedLocaleTables } from "./locale-packs.ts"
import { pageTranslations } from "./translations/index.ts"

export type Locale = LiquidLocale

const zh: Record<string, string> = {
  "Get Started": "开始使用",
  Introduction: "介绍",
  Theming: "主题",
  "Import the component from its own entry point:": "从组件的独立入口导入：",
  "First time here? Follow the [installation guide](/docs/installation) to import the styles and set up Tailwind CSS.":
    "第一次使用？按照[安装指南](/docs/installation)引入样式并配置 Tailwind CSS。",
  "View component source": "查看组件源码",
  "This example could not be rendered.": "这个示例无法渲染。",
  Installation: "安装",
  CLI: "命令行",
  "Manual installation": "手动安装",
  "Dark Mode": "深色模式",
  RTL: "从右到左",
  Components: "组件",
  "Search components": "搜索组件",
  "On This Page": "本页目录",
  "Page not found": "找不到页面",
  "Browse components": "浏览组件",
  Language: "语言",
  "Liquid Glass": "液态玻璃",
  "Glass: Auto": "玻璃：默认",
  "Glass: Clear": "玻璃：通透",
  "Glass: Thick": "玻璃：厚重",
  "Glass: Off": "玻璃：关闭",
  "AI Prompt": "AI 提示词",
  "Interactive Liquid Glass Showcase": "液态玻璃交互展示",
  "Liquid Glass Playground": "液态玻璃属性演示",
  "Glass enabled by default — toggle off or change density":
    "默认开启液态玻璃 — 可切换关闭或调整通透层级",
  "Opt-in glass — toggle on and test density levels":
    "默认实底 — 点击开关测试不同通透层级",
  "glass prop": "glass 属性",
  Solid: "实底",
  Regular: "标准",
  Clear: "通透",
  Thick: "厚重",
  Wallpaper: "壁纸背景",
  Plain: "纯色背景",
  "Toggle wallpaper backdrop": "切换壁纸背景以观察折射效果",
  "Reduce Transparency": "降低透明度",
  "Toggle reduced transparency fallback": "模拟系统“降低透明度”不透明退回效果",
  "Preview glass mode": "预览玻璃模式",
  "Supported on": "支持组件",
  "View code": "查看代码",
  "Back to preview": "返回预览",
  "Overlays & Menus": "悬浮层与菜单",
  "Forms & Controls": "表单与交互控件",
  "Layout & Display": "布局与展示",
  "AI & Chat": "AI 与对话",
  "Copy AI Prompt": "复制 AI 提示词",
  "AI Prompt Copied": "已复制提示词",
  "Copy Import": "复制导入",
  "Glass: Default On": "玻璃：默认开启",
  "Glass: Opt-in": "玻璃：按需开启",
  All: "全部",
  "Glass Default": "默认玻璃",
  "Glass Opt-in": "按需玻璃",
  "Clear search": "清空搜索",
  "No matching components": "没有匹配的组件",
  "Press / to search": "按 / 搜索组件",
  "Previous page": "上一篇",
  "Next page": "下一篇",
  Docs: "文档",
  "Toggle theme": "切换主题",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  Preview: "预览",
  Code: "代码",
  Copy: "复制",
  Copied: "已复制",
  "Loading preview…": "正在加载预览…",
  "This example uses extra packages that are not part of the local component library. Open the code tab to read the upstream source.":
    "这个示例依赖本地组件库之外的包。打开代码页可以查看上游源码。",
  "Here you can find all the components available in the library. We are working on adding more components.":
    "这里列出组件库中的全部组件。我们会继续补充更多组件。",
  "A vertically stacked set of interactive headings that each reveal a section of content.":
    "一组纵向排列的可交互标题，每个标题展开一段内容。",
  "Displays a callout for user attention.": "显示一条需要用户注意的提示。",
  "A modal dialog that interrupts the user with important content and expects a response.":
    "一个模态对话框，用重要内容打断用户并等待回应。",
  "Displays content within a desired ratio.": "按指定比例显示内容。",
  "Displays a file or image attachment with media, metadata, upload state, and actions.":
    "显示文件或图片附件，包含媒体、元数据、上传状态和操作。",
  "An image element with a fallback for representing the user.":
    "用来表示用户的图片元素，并带有加载失败时的占位。",
  "Displays a badge or a component that looks like a badge.":
    "显示一个徽章，或看起来像徽章的组件。",
  "Displays the path to the current resource using a hierarchy of links.":
    "用层级链接显示当前位置。",
  "Displays conversational content in a message bubble. Supports variants, alignment, grouping, reactions, and collapsible content.":
    "在消息气泡中显示对话内容。支持变体、对齐、分组、反应和可折叠内容。",
  "A container that groups related buttons together with consistent styling.":
    "把相关按钮放在一起，并保持一致样式的容器。",
  "Displays a button or a component that looks like a button.":
    "显示一个按钮，或看起来像按钮的组件。",
  "A calendar component that allows users to select a date or a range of dates.":
    "供用户选择单个日期或日期范围的日历。",
  "Displays a card with header, content, and footer.":
    "显示带有页眉、内容和页脚的卡片。",
  "A carousel with motion and swipe built using Embla.":
    "基于 Embla 的轮播，支持动画和滑动。",
  "Beautiful charts. Built using Recharts. Copy and paste into your apps.":
    "基于 Recharts 的图表。复制到你的应用里即可使用。",
  "A control that allows the user to toggle between checked and not checked.":
    "让用户在选中和未选中之间切换的控件。",
  "Displays code, terminal output and diffs with an optional header, line numbers and a copy button.":
    "显示代码、终端输出和差异，可选页眉、行号和复制按钮。",
  "An interactive component which expands/collapses a panel.":
    "可以展开或折叠一块面板的交互组件。",
  "Autocomplete input with a list of suggestions.":
    "带建议列表的自动完成输入框。",
  "Command menu for search and quick actions.":
    "用于搜索和快捷操作的命令菜单。",
  "Displays a menu of actions triggered by a right click.":
    "右键触发的操作菜单。",
  "Adding dark mode to your Vite app.": "为 Vite 应用添加深色模式。",
  "Powerful table and datagrids built using TanStack Table.":
    "基于 TanStack Table 的表格和数据网格。",
  "A date picker component with range and presets.":
    "支持范围和预设的日期选择器。",
  "A window overlaid on either the primary window or another dialog window, rendering the content underneath inert.":
    "覆盖在主窗口或另一个对话框上的窗口，底层内容不再可交互。",
  "A provider component that sets the text direction for your application.":
    "为应用设置文字方向的 Provider。",
  "A drawer component for React.": "用于 React 的抽屉组件。",
  "Displays a menu to the user — such as a set of actions or functions — triggered by a button.":
    "由按钮触发、向用户展示一组操作或功能的菜单。",
  "Use the Empty component to display an empty state.":
    "用 Empty 组件显示空状态。",
  "Combine labels, controls, and help text to compose accessible form fields and grouped inputs.":
    "把标签、控件和帮助文字组合成可访问的表单字段。",
  "For sighted users to preview content available behind a link.":
    "让用户在悬停时预览链接背后的内容。",
  "Add addons, buttons, and helper content to inputs.":
    "为输入框添加附加内容、按钮和辅助信息。",
  "Accessible one-time password component with copy-paste functionality.":
    "支持粘贴的无障碍一次性密码输入。",
  "A text input component for forms and user data entry with built-in styling and accessibility features.":
    "用于表单和数据输入的文本框，自带样式和无障碍支持。",
  "How to install dependencies and structure your app.":
    "如何安装依赖并组织应用结构。",
  "Install and configure shadcn/ui for Vite.": "为 Vite 安装并配置 shadcn/ui。",
  "shadcn/ui is a set of beautifully-designed, accessible components and a code distribution platform. Works with your favorite frameworks and AI models. Open Source. Open Code.":
    "shadcn/ui 是一套设计精良、可访问的组件，也是一个代码分发平台。能配合你常用的框架和 AI 模型。开源，源码开放。",
  "A versatile component for displaying content with media, title, description, and actions.":
    "用来展示媒体、标题、描述和操作的通用组件。",
  "Used to display textual user input from keyboard.":
    "用来显示键盘输入的文本。",
  "Renders an accessible label associated with controls.":
    "渲染与控件关联的无障碍标签。",
  "Displays an inline status, system note, bordered row, or labeled separator in a conversation.":
    "在对话中显示行内状态、系统说明、带边框的行或带标签的分隔。",
  "A visually persistent menu common in desktop applications that provides quick access to a consistent set of commands.":
    "桌面应用里常见的常驻菜单，用来快速访问一组固定命令。",
  "A chat scroll container that anchors turns, opens saved transcripts, follows streamed responses, loads history without jumping, and jumps to any message.":
    "聊天滚动容器。可以锚定对话轮次、打开已保存记录、跟随流式回复、加载历史时不跳动，并跳转到任意消息。",
  "Displays a message in a conversation, with optional avatar, header, footer, and alignment.":
    "在对话中显示一条消息，可选头像、页眉、页脚和对齐方式。",
  "A styled native HTML select element with consistent design system integration.":
    "样式统一的原生 HTML select。",
  "A collection of links for navigating websites.": "一组用于网站导航的链接。",
  "Pagination with page navigation, next and previous links.":
    "带页码、上一页和下一页的分页。",
  "Displays rich content in a portal, triggered by a button.":
    "由按钮触发，在传送门中显示富内容。",
  "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.":
    "显示任务完成进度，通常是一条进度条。",
  "A multi-step questionnaire with single-choice, multiple-choice, freeform, and skippable questions.":
    "多步问卷，支持单选、多选、自由填写和可跳过的问题。",
  "A set of checkable buttons—known as radio buttons—where no more than one of the buttons can be checked at a time.":
    "一组单选按钮，同一时间只能选中一个。",
  "Accessible resizable panel groups and layouts with keyboard support.":
    "支持键盘操作的可调整面板布局。",
  "Right-to-left support for shadcn/ui components.":
    "shadcn/ui 组件的从右到左支持。",
  "Augments native scroll functionality for custom, cross-browser styling.":
    "在原生滚动之上提供跨浏览器的自定义样式。",
  "Displays a list of options for the user to pick from—triggered by a button.":
    "由按钮触发，显示供用户选择的选项列表。",
  "Visually or semantically separates content.": "在视觉上或语义上分隔内容。",
  "Extends the Dialog component to display content that complements the main content of the screen.":
    "在 Dialog 的基础上，显示补充主内容的侧层。",
  "A composable, themeable and customizable sidebar component.":
    "可组合、可主题化、可自定义的侧边栏。",
  "Use to show a placeholder while content is loading.":
    "在内容加载时显示占位。",
  "An input where the user selects a value from within a given range.":
    "让用户在给定范围内选择一个值。",
  "An indicator that can be used to show a loading state.":
    "用来表示加载状态的指示器。",
  "A responsive table component.": "响应式表格组件。",
  "A set of layered sections of content—known as tab panels—that are displayed one at a time.":
    "一组分层内容，也就是标签面板，一次只显示一个。",
  "Displays a form textarea or a component that looks like a textarea.":
    "显示表单文本域，或看起来像文本域的组件。",
  "A succinct message that is displayed temporarily.": "短暂显示的简短消息。",
  "A set of two-state buttons that can be toggled on or off.":
    "一组可以打开或关闭的双态按钮。",
  "A two-state button that can be either on or off.":
    "可以处于打开或关闭状态的双态按钮。",
  "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.":
    "元素获得键盘焦点或鼠标悬停时，显示相关说明的弹出层。",
  "The building block for reasoning, tool calls, sources and more.":
    "用来表达推理、工具调用、来源等内容的基础组件。",
  "Styles for headings, paragraphs, lists, etc.":
    "标题、段落、列表等的排版样式。",
  "Alert Dialog": "警告对话框",
  "Aspect Ratio": "宽高比",
  "Button Group": "按钮组",
  "Code Block": "代码块",
  "Context Menu": "上下文菜单",
  "Data Table": "数据表格",
  "Date Picker": "日期选择器",
  "Dropdown Menu": "下拉菜单",
  "Hover Card": "悬停卡片",
  "Input Group": "输入组",
  "Input OTP": "一次性密码输入",
  "Message Scroller": "消息滚动容器",
  "Native Select": "原生选择框",
  "Navigation Menu": "导航菜单",
  "Radio Group": "单选组",
  "Scroll Area": "滚动区域",
  "Toggle Group": "切换组",
  Usage: "用法",
  "API Reference": "API 参考",
  API: "API",
  Icon: "图标",
  Icons: "图标",
  "With Icon": "带图标",
  "With Icons": "带图标",
  Rounded: "圆角",
  Spinner: "加载中",
  "As Link": "作为链接",
  Cursor: "光标",
  Disabled: "禁用",
  Invalid: "无效",
  Controlled: "受控",
  Basic: "基础",
  Custom: "自定义",
  Example: "示例",
  About: "关于",
  Accessibility: "无障碍",
  Anatomy: "结构",
  Changelog: "更新日志",
  Composition: "组合",
  Distribution: "分发",
  "Open Code": "开放源码",
  "Beautiful Defaults": "美观的默认样式",
  "AI-Ready": "面向 AI",
  Features: "特性",
  Form: "表单",
  Variants: "变体",
  Variant: "变体",
  Vertical: "垂直",
  Horizontal: "水平",
  Group: "分组",
  Groups: "分组",
  "RTL Support": "从右到左支持",
  Props: "属性",
  Prop: "属性",
  Type: "类型",
  Types: "类型",
  Description: "描述",
  "Install the following dependencies:": "安装以下依赖：",
  "Copy and paste the following code into your project.":
    "把下面的代码复制到你的项目中。",
  "Update the import paths to match your project setup.":
    "按你的项目结构修改导入路径。",
  "Run the following command:": "运行以下命令：",
  "Add the `TooltipProvider` to the root of your app.":
    "在应用根节点加上 `TooltipProvider`。",
  "Install the required shadcn/ui dependencies:": "安装 shadcn/ui 所需的依赖：",
  "Run the migrate command": "运行迁移命令",
  "To enable RTL support in shadcn/ui, see the [RTL configuration guide](/docs/rtl).":
    "要启用从右到左布局，请看[从右到左配置指南](/docs/rtl)。",
  "Use the `size` prop to change the size of the button.":
    "用 `size` 属性改变按钮尺寸。",
  'Remember to add the `data-icon="inline-start"` or `data-icon="inline-end"` attribute to the icon for the correct spacing.':
    '给图标加上 `data-icon="inline-start"` 或 `data-icon="inline-end"`，间距才会正确。',
  "Use the `rounded-full` class to make the button rounded.":
    "加上 `rounded-full` 类名可以让按钮变成全圆角。",
  'Render a `<Spinner />` component inside the button to show a loading state. Remember to add the `data-icon="inline-start"` or `data-icon="inline-end"` attribute to the spinner for the correct spacing.':
    '在按钮里放入 `<Spinner />` 来表示加载。记得给它加上 `data-icon="inline-start"` 或 `data-icon="inline-end"`，间距才会正确。',
  "To create a button group, use the `ButtonGroup` component. See the [Button Group](/docs/components/base/button-group) documentation for more details.":
    "用 `ButtonGroup` 组件做按钮组。更多说明见[按钮组](/docs/components/button-group)。",
  "You can use the `buttonVariants` helper to make a link look like a button.":
    "可以用 `buttonVariants` 让链接看起来像按钮。",
  '**Do not use `<Button render={<a />} nativeButton={false} />` for links.** The Base UI `Button` component always applies `role="button"`, which overrides the semantic link role on `<a>` elements. Use `buttonVariants` with a plain `<a>` tag instead.':
    '**不要用 `<Button render={<a />} nativeButton={false} />` 做链接。** Base UI 的 `Button` 总会加上 `role="button"`，这会覆盖 `<a>` 的链接语义。请把 `buttonVariants` 用在普通 `<a>` 上。',
  "The `Button` component is a wrapper around the `button` element that adds a variety of styles and functionality.":
    "`Button` 组件包在 `button` 元素外面，补上样式和行为。",
  "Tailwind v4 [switched](https://tailwindcss.com/docs/upgrade-guide#buttons-use-the-default-cursor) from `cursor: pointer` to `cursor: default` for the button component.":
    "Tailwind v4 把按钮的光标从 `cursor: pointer` [改成了](https://tailwindcss.com/docs/upgrade-guide#buttons-use-the-default-cursor) `cursor: default`。",
  "If you want to keep the `cursor: pointer` behavior, add the following code to your CSS file:":
    "如果想保留 `cursor: pointer`，把下面的代码加到 CSS 文件里：",
  "You can also enable this during project setup with `npx shadcn@latest init --pointer`.":
    "也可以在初始化时用 `npx shadcn@latest init --pointer` 打开这个行为。",
  "**This is not a component library. It is how you build your component library.**":
    "**这不是一个现成的组件库。这是你构建自己组件库的方式。**",
  "You know how most traditional component libraries work: you install a package from NPM, import the components, and use them in your app.":
    "传统组件库通常是这样：从 NPM 安装一个包，导入组件，然后在应用里使用。",
  "This approach works well until you need to customize a component to fit your design system or require one that isn’t included in the library. **Often, you end up wrapping library components, writing workarounds to override styles, or mixing components from different libraries with incompatible APIs.**":
    "在你需要按自己的设计系统改组件，或者库里没有你要的组件之前，这种方式都够用。**之后你往往会包一层、写覆盖样式的变通，或者混用 API 不兼容的组件。**",
  "This is what shadcn/ui aims to solve. It is built around the following principles:":
    "shadcn/ui 要解决的就是这件事。它围绕这些原则：",
  "**Open Code:** The top layer of your component code is open for modification.":
    "**开放源码：** 最靠近你的那层组件代码可以直接修改。",
  "**Composition:** Every component uses a common, composable interface, making them predictable.":
    "**组合：** 每个组件都使用同一套可组合接口，因此行为可预期。",
  "**Distribution:** A flat-file schema and command-line tool make it easy to distribute components.":
    "**分发：** 用扁平文件 schema 和命令行工具分发组件。",
  "**Beautiful Defaults:** Carefully chosen default styles, so you get great design out-of-the-box.":
    "**美观的默认样式：** 默认样式经过挑选，拿来就能用。",
  "**AI-Ready:** Open code for LLMs to read, understand, and improve.":
    "**面向 AI：** 源码开放，方便模型阅读、理解和改进。",
  "shadcn/ui hands you the actual component code. You have full control to customize and extend the components to your needs. This means:":
    "shadcn/ui 把组件源码交给你。你可以按需要修改和扩展。这意味着：",
  "**Full Transparency:** You see exactly how each component is built.":
    "**完全透明：** 你能看到每个组件是怎么写的。",
  "**Easy Customization:** Modify any part of a component to fit your design and functionality requirements.":
    "**容易定制：** 可以改组件的任何部分，以符合设计和功能要求。",
  "**AI Integration:** Access to the code makes it straightforward for LLMs to read, understand, and even improve your components.":
    "**接入 AI：** 模型可以直接阅读、理解，甚至改进这些组件。",
  "_In a typical library, if you need to change a button’s behavior, you have to override styles or wrap the component. With shadcn/ui, you simply edit the button code directly._":
    "_在一般的库里，要改按钮行为就得覆盖样式或再包一层。在 shadcn/ui 里，直接改按钮源码即可。_",
  "How do I pull upstream updates in an Open Code approach?":
    "源码开放之后，怎么同步上游更新？",
  "shadcn/ui follows a headless component architecture. This means the core of your app can receive fixes by updating your dependencies, for instance, @base-ui/react or input-otp.":
    "shadcn/ui 采用无头组件结构。应用核心可以通过升级依赖获得修复，例如 @base-ui/react 或 input-otp。",
  "The topmost layer, i.e., the one closest to your design system, is not coupled with the implementation of the library. It stays open for modification.":
    "最上面、最靠近你的设计系统的那一层，并不绑在库的实现上。它一直可以修改。",
  "Every component in shadcn/ui shares a common, composable interface. **If a component does not exist, we bring it in, make it composable, and adjust its style to match and work with the rest of the design system.**":
    "shadcn/ui 的每个组件共用一套可组合接口。**如果某个组件还不存在，就把它引进来，做成可组合的，并调整样式，让它和设计系统的其余部分一起工作。**",
  "_A shared, composable interface means it's predictable for both your team and LLMs. You are not learning different APIs for every new component. Even for third-party ones._":
    "_同一套可组合接口对团队和模型都可预期。你不必为每个新组件学习不同的 API，第三方组件也一样。_",
  "shadcn/ui is also a code distribution system. It defines a schema for components and a CLI to distribute them.":
    "shadcn/ui 也是一套代码分发系统。它定义组件 schema，并用 CLI 分发。",
  "**Schema:** A flat-file structure that defines the components, their dependencies, and properties.":
    "**Schema：** 用扁平文件描述组件、依赖和属性。",
  "**CLI:** A command-line tool to distribute and install components across projects with cross-framework support.":
    "**CLI：** 用命令行在不同项目和框架之间分发、安装组件。",
  "_You can use the schema to distribute your components to other projects or have AI generate completely new components based on existing schema._":
    "_你可以用这套 schema 把组件分发到其他项目，也可以让 AI 按现有 schema 生成新组件。_",
  "shadcn/ui comes with a large collection of components that have carefully chosen default styles. They are designed to look good on their own and to work well together as a consistent system:":
    "shadcn/ui 带有一批默认样式经过挑选的组件。它们单独好看，放在一起也是一套一致的系统：",
  "**Good Out-of-the-Box:** Your UI has a clean and minimal look without extra work.":
    "**开箱即用：** 不用额外加工，界面就是干净、克制的。",
  "**Unified Design:** Components naturally fit with one another. Each component is built to match the others, keeping your UI consistent.":
    "**统一设计：** 组件彼此契合。每个组件都按其余组件的样子来做，界面保持一致。",
  "**Easily Customizable:** If you want to change something, it's simple to override and extend the defaults.":
    "**容易调整：** 想改的时候，覆盖和扩展默认样式都很直接。",
  "The design of shadcn/ui makes it easy for AI tools to work with your code. Its open code and consistent API allow AI models to read, understand, and even generate new components.":
    "shadcn/ui 的设计让 AI 工具容易处理你的代码。开放的源码和一致的 API，让模型可以阅读、理解，甚至生成新组件。",
  "_An AI model can learn how your components work and suggest improvements or even create new components that integrate with your existing design._":
    "_模型可以学会这些组件如何工作，提出改进，或做出能放进现有设计的新组件。_",
  "**Recommended for new projects:** Use [shadcn/create](/create) to build your preset visually and generate the right setup command for your framework.":
    "**新项目建议：** 用 [shadcn/create](/create) 可视化配置预设，并生成适合你的框架的安装命令。",
  "Choose the setup that matches your starting point.":
    "按你的起点选择一种安装方式。",
  "Use shadcn/create": "使用 shadcn/create",
  "Use the CLI": "使用 CLI",
  "Existing Project": "已有项目",
  "Build your preset visually, preview your choices, and generate a framework-specific setup command.":
    "可视化配置预设，预览选择，并生成对应框架的安装命令。",
  "Open shadcn/create": "打开 shadcn/create",
  "Available for Next.js, Vite, Laravel, React Router, Astro, and TanStack Start.":
    "支持 Next.js、Vite、Laravel、React Router、Astro 和 TanStack Start。",
  "Use the CLI to scaffold a new project directly from the terminal:":
    "用 CLI 直接在终端里生成新项目：",
  "Supported templates: `next`, `vite`, `start`, `react-router`, and `astro`.":
    "支持的模板：`next`、`vite`、`start`、`react-router` 和 `astro`。",
  "For Laravel, create the app first with `laravel new`, then run `npx shadcn@latest init`.":
    "Laravel 请先用 `laravel new` 创建应用，再运行 `npx shadcn@latest init`。",
  "Each framework guide includes an `Existing Project` section with the manual setup steps for that framework.":
    "每个框架指南都有「已有项目」一节，写着该框架的手动配置步骤。",
  "Pick your framework below and follow that path.":
    "在下面选择框架，然后按对应步骤做。",
  "Choose Your Framework": "选择框架",
  "For Laravel, start with `laravel new` before using `shadcn/create` or `shadcn init`.":
    "Laravel 在使用 `shadcn/create` 或 `shadcn init` 之前，先运行 `laravel new`。",
  "Build Your Preset": "构建预设",
  "Open [shadcn/create](/create?template=vite) and build your preset visually. Choose your style, colors, fonts, icons, and more.":
    "打开 [shadcn/create](/create?template=vite)，可视化配置预设。可以选择风格、颜色、字体、图标等。",
  "Create Project": "创建项目",
  "Click `Create Project`, choose your package manager, and copy the generated command.":
    "点击 `Create Project`，选择包管理器，并复制生成的命令。",
  "The generated command will look similar to this:": "生成的命令类似这样：",
  "The exact command will include your selected options such as `--base`, `--monorepo`, or `--rtl`.":
    "实际命令会带上你选的选项，例如 `--base`、`--monorepo` 或 `--rtl`。",
  "Add Components": "添加组件",
  "Add the `Card` component to your project:": "把 `Card` 组件加到项目里：",
  "If you created a monorepo, run the command from `apps/web` or specify the workspace from the repo root:":
    "如果是 monorepo，请在 `apps/web` 里运行，或在仓库根目录指定工作区：",
  "The command above will add the `Card` component to your project. You can then import it like this:":
    "上面的命令会把 `Card` 加进项目。然后可以这样导入：",
  "If you created a monorepo, update `apps/web/src/App.tsx` and import from `@workspace/ui/components/card` instead.":
    "如果是 monorepo，请改 `apps/web/src/App.tsx`，并从 `@workspace/ui/components/card` 导入。",
  "Run the `init` command to scaffold a new Vite project. Follow the prompts to configure your project: base, preset, monorepo, and more.":
    "运行 `init` 生成一个新的 Vite 项目。按提示配置 base、预设、monorepo 等。",
  "**For a monorepo project, use `--monorepo` flag:**":
    "**monorepo 项目请加上 `--monorepo`：**",
  "If you need a new Vite project, create one first and select the **React + TypeScript** template. Otherwise, skip this step.":
    "如果还没有 Vite 项目，先创建一个，并选择 **React + TypeScript** 模板。已有项目可跳过。",
  "Add Tailwind CSS": "添加 Tailwind CSS",
  "If your project already has Tailwind CSS configured, skip this step.":
    "如果项目已经配置了 Tailwind CSS，跳过这一步。",
  "Replace everything in `src/index.css` with the following:":
    "用下面的内容替换 `src/index.css`：",
  "Edit tsconfig.json file": "编辑 tsconfig.json",
  "If your project already has the `@/*` alias configured, skip this step.":
    "如果项目已经配置了 `@/*` 别名，跳过这一步。",
  "Vite splits TypeScript configuration across multiple files. Add the `baseUrl` and `paths` properties to the `compilerOptions` section of `tsconfig.json` and `tsconfig.app.json`:":
    "Vite 把 TypeScript 配置拆在多个文件里。请把 `baseUrl` 和 `paths` 加到 `tsconfig.json` 与 `tsconfig.app.json` 的 `compilerOptions` 中：",
  "Edit tsconfig.app.json file": "编辑 tsconfig.app.json",
  "Add the same alias to `tsconfig.app.json` so your editor can resolve imports:":
    "把同样的别名加到 `tsconfig.app.json`，编辑器才能解析导入：",
  "Update vite.config.ts": "更新 vite.config.ts",
  "Install `@types/node` and update `vite.config.ts` so Vite can resolve the `@` alias:":
    "安装 `@types/node`，并更新 `vite.config.ts`，让 Vite 能解析 `@` 别名：",
  "Run the CLI": "运行 CLI",
  "Run the `shadcn` init command to set up shadcn/ui in your project:":
    "运行 `shadcn` init，在项目里配置 shadcn/ui：",
  "You can now start adding components to your project.":
    "现在可以开始往项目里加组件了。",
  "The command above will add the `Button` component to your project. You can then import it like this:":
    "上面的命令会把 `Button` 加进项目。然后可以这样导入：",
  "Create a theme provider": "创建主题 Provider",
  "With Form": "与表单一起使用",
  Validation: "校验",
  "Validation and Errors": "校验和错误",
  "Default value": "默认值",
  "Every data table or datagrid I've created has been unique. They all behave differently, have specific sorting and filtering requirements, and work with different data sources.":
    "我做过的每张数据表格都不一样。它们的行为不同，排序和筛选的要求也不同，数据来源也不一样。",
  "It doesn't make sense to combine all of these variations into a single component. If we do that, we'll lose the flexibility that [headless UI](https://tanstack.com/table/latest/docs/overview#what-is-headless-ui) provides.":
    "把这些差异收成一个组件并不合适。那样会失去 [headless UI](https://tanstack.com/table/latest/docs/overview#what-is-headless-ui) 带来的灵活性。",
  "So instead of a data-table component, I thought it would be more helpful to provide a guide on how to build your own.":
    "所以这里不提供现成的 data-table 组件，而是说明如何自己搭建。",
  "We'll start with the basic `<Table />` component and build a complex data table from scratch.":
    "我们从基础的 `<Table />` 开始，从零搭一张复杂的数据表格。",
  "**Tip:** If you find yourself using the same table in multiple places in your app, you can always extract it into a reusable component.":
    "**提示：** 如果应用里多处都用同一张表，可以把它抽成可复用组件。",
  "Table of Contents": "目录",
  "This guide will show you how to use [TanStack Table](https://tanstack.com/table) and the `<Table />` component to build your own custom data table. We'll cover the following topics:":
    "这篇指南说明如何用 [TanStack Table](https://tanstack.com/table) 和 `<Table />` 搭建自己的数据表格。会讲到这些内容：",
  "[Set up Table Features](#set-up-table-features)":
    "[配置表格功能](#set-up-table-features)",
  "[Basic Table](#basic-table)": "[基础表格](#basic-table)",
  "[Row Actions](#row-actions)": "[行操作](#row-actions)",
  "[Pagination](#pagination)": "[分页](#pagination)",
  "[Sorting](#sorting)": "[排序](#sorting)",
  "[Filtering](#filtering)": "[筛选](#filtering)",
  "[Visibility](#visibility)": "[列显示](#visibility)",
  "[Row Selection](#row-selection)": "[行选择](#row-selection)",
  "[Reusable Components](#reusable-components)":
    "[可复用组件](#reusable-components)",
  "Add the `<Table />` component to your project:":
    "把 `<Table />` 组件加到项目里：",
  "Add the `@tanstack/react-table` dependency. This guide uses **TanStack Table v9**:":
    "添加 `@tanstack/react-table` 依赖。本指南使用 **TanStack Table v9**：",
  Prerequisites: "准备",
  "We are going to build a table to show recent payments. Here's what our data looks like:":
    "我们要做一张展示近期付款的表格。数据长这样：",
  "Project Structure": "项目结构",
  "Start by creating the following file structure:": "先按下面的结构创建文件：",
  "I'm using a Next.js example here but this works for any other React framework.":
    "这里用 Next.js 举例，其他 React 框架同样适用。",
  "`columns.tsx` (client component) will contain our column definitions.":
    "`columns.tsx`（客户端组件）用来放列定义。",
  "`data-table-features.ts` will contain the shared `features` object that tells TanStack Table which behavior to enable.":
    "`data-table-features.ts` 用来放共享的 `features` 对象，告诉 TanStack Table 要启用哪些行为。",
  "`data-table.tsx` (client component) will contain our `<DataTable />` component.":
    "`data-table.tsx`（客户端组件）用来放 `<DataTable />` 组件。",
  "`page.tsx` (server component) is where we'll fetch data and render our table.":
    "`page.tsx`（服务端组件）用来获取数据并渲染表格。",
  "Set up Table Features": "配置表格功能",
  "TanStack Table v9 is feature-based: you opt into the behavior you want — sorting, filtering, pagination, and so on — by declaring it with `tableFeatures()`. Anything you don't list is tree-shaken out of your bundle. That includes the built-in filter and sort functions: register the ones your columns rely on under `filterFns` and `sortFns` (our email filter uses `includesString`, and string columns sort with `text` / `alphanumeric`).":
    "TanStack Table v9 按功能组合：排序、筛选、分页等行为，都要在 `tableFeatures()` 里声明才会启用。没有列出的部分会在打包时被去掉。内置的筛选和排序函数也一样，列用到的函数要登记在 `filterFns` 和 `sortFns` 里（这里的邮箱筛选用 `includesString`，字符串列用 `text` / `alphanumeric` 排序）。",
  "**Note:** The core row model is always included, so you never register it yourself. Row models for optional features are created with `create*RowModel()` and registered on the features object — there are no more `get*RowModel` table options.":
    "**说明：** 核心行模型始终包含在内，不需要自己登记。可选功能的行模型用 `create*RowModel()` 创建，再挂到 features 对象上。已经没有 `get*RowModel` 这类表格选项了。",
  "Basic Table": "基础表格",
  "Let's start by building a basic table.": "先做一张基础表格。",
  "Column Definitions": "列定义",
  "First, we'll define our columns.": "首先定义列。",
  "**Note:** Columns are where you define the core of what your table will look like. They define the data that will be displayed, how it will be formatted, sorted and filtered.":
    "**说明：** 列决定表格的核心样子。它们规定要显示的数据，以及如何格式化、排序和筛选。",
  "`<DataTable />` component": "`<DataTable />` 组件",
  "Next, we'll create a `<DataTable />` component to render our table.":
    "接下来写一个 `<DataTable />` 组件来渲染表格。",
  "**Tip**: If you find yourself using `<DataTable />` in multiple places, this is the component you could make reusable by extracting it to `components/ui/data-table.tsx`.":
    "**提示：** 如果多处都要用 `<DataTable />`，可以把这个组件抽到 `components/ui/data-table.tsx` 里复用。",
  "**`<table.FlexRender />` vs `flexRender`:** This guide uses v9's `<table.FlexRender header={header} />` and `<table.FlexRender cell={cell} />` component, available right on the table instance — no extra import needed. The classic `flexRender(component, context)` helper from v8 still works too, if you prefer the function form (or need to render outside the component that owns `table`, where you can also import the standalone `<FlexRender />`).":
    "**`<table.FlexRender />` 和 `flexRender`：** 本指南使用 v9 的 `<table.FlexRender header={header} />` 和 `<table.FlexRender cell={cell} />`。它们就在 table 实例上，不用额外导入。v8 的 `flexRender(component, context)` 仍然可用。如果你更想用函数，或者要在持有 `table` 的组件外面渲染，可以用它（那时也可以单独导入 `<FlexRender />`）。",
  "Render the table": "渲染表格",
  "Finally, we'll render our table in our page component.":
    "最后在页面组件里渲染这张表格。",
  "Cell Formatting": "单元格格式",
  "Let's format the amount cell to display the dollar amount. We'll also align the cell to the right.":
    "把金额单元格格式化成美元，并右对齐。",
  "Update columns definition": "更新列定义",
  "Update the `header` and `cell` definitions for amount as follows:":
    "按下面这样更新金额列的 `header` 和 `cell`：",
  "You can use the same approach to format other cells and headers.":
    "其他单元格和表头也可以用同样的方式格式化。",
  "Row Actions": "行操作",
  "Let's add row actions to our table. We'll use a `<DropdownMenu />` component for this.":
    "给表格加上行操作。这里用 `<DropdownMenu />`。",
  "Update our columns definition to add a new `actions` column. The `actions` cell returns a `<DropdownMenu />` component.":
    "在列定义里增加一列 `actions`。这一列的单元格返回 `<DropdownMenu />`。",
  "You can access the row data using `row.original` in the `cell` function. Use this to handle actions for your row eg. use the `id` to make a DELETE call to your API.":
    "在 `cell` 函数里用 `row.original` 拿到这一行的数据。可以用它处理行操作，例如用 `id` 向接口发 DELETE 请求。",
  Pagination: "分页",
  "Next, we'll add pagination to our table.": "接下来给表格加上分页。",
  "Pagination is already enabled": "分页已经启用",
  "Because our features object includes `rowPaginationFeature` and `createPaginatedRowModel()`, the table automatically paginates rows into pages of 10 — there's nothing to add to `useTable`. See the [pagination docs](https://tanstack.com/table/latest/docs/framework/react/guide/pagination) for more information on customizing page size and implementing manual pagination.":
    "因为 features 对象里已经有 `rowPaginationFeature` 和 `createPaginatedRowModel()`，表格会自动按每页 10 行分页，`useTable` 里不用再加配置。调整每页条数和手动分页见[分页文档](https://tanstack.com/table/latest/docs/framework/react/guide/pagination)。",
  "Add pagination controls": "添加分页控件",
  "We can add pagination controls to our table using the `<Button />` component and the `table.previousPage()`, `table.nextPage()` API methods.":
    "可以用 `<Button />` 以及 `table.previousPage()`、`table.nextPage()` 给表格加上翻页按钮。",
  "See [Reusable Components](#reusable-components) section for a more advanced pagination component.":
    "更完整的分页组件见[可复用组件](#reusable-components)。",
  Sorting: "排序",
  "Let's make the email column sortable.": "让邮箱列可以排序。",
  "The `rowSortingFeature` and sorted row model are already registered in our features object, so all that's left is wiring up the sorting state.":
    "`rowSortingFeature` 和排序后的行模型已经登记在 features 里，剩下的是接上排序状态。",
  "Update `<DataTable>`": "更新 `<DataTable>`",
  "Make header cell sortable": "让表头可以排序",
  "We can now update the `email` header cell to add sorting controls.":
    "现在可以更新 `email` 的表头，加上排序控件。",
  "This will automatically sort the table (asc and desc) when the user toggles on the header cell.":
    "用户点击表头时，表格会在升序和降序之间切换。",
  Filtering: "筛选",
  "Let's add a search input to filter emails in our table.":
    "加一个搜索框，用来筛选表格里的邮箱。",
  "The `columnFilteringFeature` and filtered row model are already part of our features object, so we only need to wire up the filter state and render an input.":
    "`columnFilteringFeature` 和筛选后的行模型已经在 features 里，只需要接上筛选状态并渲染输入框。",
  "Filtering is now enabled for the `email` column. You can add filters to other columns as well. See the [filtering docs](https://tanstack.com/table/latest/docs/framework/react/guide/column-filtering) for more information on customizing filters.":
    "`email` 列现在可以筛选。其他列也可以同样加上筛选。自定义筛选见[筛选文档](https://tanstack.com/table/latest/docs/framework/react/guide/column-filtering)。",
  Visibility: "列显示",
  "Adding column visibility is fairly simple using `@tanstack/react-table` visibility API.":
    "用 `@tanstack/react-table` 的列显示接口，就能控制每一列是否显示。",
  "This adds a dropdown menu that you can use to toggle column visibility.":
    "这样会增加一个下拉菜单，用来切换每一列是否显示。",
  "Row Selection": "行选择",
  "Next, we're going to add row selection to our table.":
    "接下来给表格加上行选择。",
  "Update column definitions": "更新列定义",
  "This adds a checkbox to each row and a checkbox in the header to select all rows.":
    "这样每一行都有复选框，表头还有一个用来全选的复选框。",
  "Show selected rows": "显示已选行",
  "You can show the number of selected rows using the `table.getFilteredSelectedRowModel()` API.":
    "可以用 `table.getFilteredSelectedRowModel()` 显示已选中的行数。",
  "Reusable Components": "可复用组件",
  "Here are some components you can use to build your data tables. This is from the [Tasks](/examples/tasks) demo, which shares its features object (and the matching `TasksTableFeatures` type) across every component via a `data-table-features.ts` module — the same pattern we set up in [Set up Table Features](#set-up-table-features).":
    "下面这些组件可以用来搭建数据表格。它们来自 [Tasks](/examples/tasks) 示例。该示例用 `data-table-features.ts` 把 features 对象和对应的 `TasksTableFeatures` 类型共享给每个组件。这和[配置表格功能](#set-up-table-features)里用的是同一种写法。",
  "Column header": "列表头",
  "Make any column header sortable and hideable.":
    "让任意列表头可以排序，也可以隐藏。",
  "Add pagination controls to your table including page size and selection count.":
    "给表格加上分页控件，包括每页条数和已选数量。",
  "Column toggle": "列开关",
  "A component to toggle column visibility.": "用来切换列是否显示的组件。",
  "Use the following composition to build a `Dialog`:":
    "用下面这些部分组成一个 `Dialog`：",
  "Custom Close Button": "自定义关闭按钮",
  "Replace the default close control with your own button.":
    "用自己的按钮替换默认的关闭按钮。",
  "No Close Button": "无关闭按钮",
  "Use `showCloseButton={false}` to hide the close button.":
    "设置 `showCloseButton={false}` 可以隐藏关闭按钮。",
  "Sticky Footer": "固定页脚",
  "Keep actions visible while the content scrolls.":
    "内容滚动时，操作按钮保持可见。",
  "Scrollable Content": "可滚动内容",
  "Long content can scroll while the header stays in view.":
    "内容很长时可以滚动，标题保持在视野里。",
  "See the [Base UI](https://base-ui.com/react/components/dialog#api-reference) documentation for more information.":
    "更多说明见 [Base UI](https://base-ui.com/react/components/dialog#api-reference) 文档。",
  "The `DirectionProvider` component is used to set the text direction (`ltr` or `rtl`) for your application. This is essential for supporting right-to-left languages like Arabic, Hebrew, and Persian.":
    "`DirectionProvider` 用来设置应用的文字方向（`ltr` 或 `rtl`）。阿拉伯语、希伯来语、波斯语这类从右到左的语言需要它。",
  "Here's a preview of the component in RTL mode. Use the language selector to switch the language. To see more examples, look for the RTL section on components pages.":
    "下面是组件在从右到左模式下的预览。可以用语言选择器切换语言。更多例子在各组件页面的从右到左一节。",
  "The `useDirection` hook is used to get the current direction of the application.":
    "`useDirection` 用来读取应用当前的文字方向。",
  Field: "字段",
  "Use `Field`, `FieldLabel`, and `FieldDescription` to create an input with a label and description.":
    "用 `Field`、`FieldLabel` 和 `FieldDescription` 做出带标签和说明的输入框。",
  "Field Group": "字段组",
  "Use `FieldGroup` to show multiple `Field` blocks and to build forms.":
    "用 `FieldGroup` 放多个 `Field`，用来搭建表单。",
  "Use the `disabled` prop to disable the input. To style the disabled state, add the `data-disabled` attribute to the `Field` component.":
    "用 `disabled` 禁用输入框。要给禁用态加样式，请在 `Field` 上加 `data-disabled`。",
  "Use the `aria-invalid` prop to mark the input as invalid. To style the invalid state, add the `data-invalid` attribute to the `Field` component.":
    "用 `aria-invalid` 标出无效输入。要给无效态加样式，请在 `Field` 上加 `data-invalid`。",
  File: "文件",
  'Use the `type="file"` prop to create a file input.':
    "把 `type` 设为 `file`，做成文件选择框。",
  Inline: "行内",
  'Use `Field` with `orientation="horizontal"` to create an inline input. Pair with `Button` to create a search input with a button.':
    '给 `Field` 设置 `orientation="horizontal"`，做成行内输入框。配上 `Button` 就是带按钮的搜索框。',
  Grid: "网格",
  "Use a grid layout to place multiple inputs side by side.":
    "用网格把多个输入框并排放。",
  Required: "必填",
  "Use the `required` attribute to indicate required inputs.":
    "用 `required` 标出必填输入框。",
  Badge: "徽章",
  "Use `Badge` in the label to highlight a recommended field.":
    "在标签里放 `Badge`，标出推荐字段。",
  "To add icons, text, or buttons inside an input, use the `InputGroup` component. See the [Input Group](/docs/components/input-group) component for more examples.":
    "要在输入框里放图标、文字或按钮，用 `InputGroup`。更多例子见[输入组](/docs/components/input-group)。",
  "To add buttons to an input, use the `ButtonGroup` component. See the [Button Group](/docs/components/button-group) component for more examples.":
    "要给输入框加按钮，用 `ButtonGroup`。更多例子见[按钮组](/docs/components/button-group)。",
  "A full form example with multiple inputs, a select, and a button.":
    "一个完整表单示例，包含多个输入框、一个选择框和一个按钮。",
  "[Use shadcn/create — Build your preset visually and generate a setup command.](#use-create)":
    "[使用 shadcn/create — 可视化配置预设，并生成安装命令。](#use-create)",
  "[Use the CLI — Scaffold a supported template directly from the terminal.](#use-cli)":
    "[使用命令行 — 在终端里直接生成受支持的模板。](#use-cli)",
  "[Existing Project — Add shadcn/ui to an app you already created.](#existing-project)":
    "[已有项目 — 把 shadcn/ui 加到已经创建的应用里。](#existing-project)",
  "[Open shadcn/create](/create)": "[打开 shadcn/create](/create)",
  "[Manual](/docs/installation/manual)":
    "[手动安装](/docs/installation/manual)",
  "[Use shadcn/create — Build your preset and generate a Vite project command.](#scaffold-with-create)":
    "[使用 shadcn/create — 配置预设，并生成 Vite 项目命令。](#scaffold-with-create)",
  "[Use the CLI — Scaffold a new Vite project directly from the terminal.](#scaffold-with-cli)":
    "[使用命令行 — 在终端里直接生成一个 Vite 项目。](#scaffold-with-cli)",
  "[Existing Project — Configure shadcn/ui manually in an existing Vite project.](#existing-vite-project)":
    "[已有项目 — 在现有的 Vite 项目里手动配置 shadcn/ui。](#existing-vite-project)",
  "[Open shadcn/create](/create?template=vite)":
    "[打开 shadcn/create](/create?template=vite)",
  "Wrap your root layout": "包住根布局",
  "Add the `ThemeProvider` to your root layout.":
    "把 `ThemeProvider` 加到根布局。",
  "Add a mode toggle": "添加主题开关",
  "Place a mode toggle on your site to toggle between light and dark mode.":
    "在页面上放一个开关，用来切换浅色和深色。",
  "For form fields, use the [Field](/docs/components/base/field) component which includes built-in label, description, and error handling.":
    "表单字段请用 [Field](/docs/components/field)。它自带标签、说明和错误处理。",
  "Label in Field": "字段中的标签",
  "For form fields, use the [Field](/docs/components/base/field) component which includes built-in `FieldLabel`, `FieldDescription`, and `FieldError` components.":
    "表单字段请用 [Field](/docs/components/field)。它自带 `FieldLabel`、`FieldDescription` 和 `FieldError`。",
  "See the [Base UI Label](https://base-ui.com/react/components/label#api-reference) documentation for more information.":
    "更多说明见 [Base UI Label](https://base-ui.com/react/components/label#api-reference) 文档。",
  "For a styled select component, see the [Select](/docs/components/select) component.":
    "需要带样式的选择框时，用 [Select](/docs/components/select)。",
  "Use the following composition to build a `NavigationMenu`:":
    "用下面这些部分组成一个 `NavigationMenu`：",
  "Link Component": "链接组件",
  "Use the `render` prop to compose a custom link component such as Next.js `Link`.":
    "用 `render` 接上自定义链接，例如 Next.js 的 `Link`。",
  "See the [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu#api-reference) documentation for more information.":
    "更多说明见 [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu#api-reference) 文档。",
  "Use the following composition to build a `Popover`:":
    "用下面这些部分组成一个 `Popover`：",
  "A simple popover with a header, title, and description.":
    "一个带标题栏、标题和说明的简单弹出层。",
  Align: "对齐",
  "Use the `align` prop on `PopoverContent` to control the horizontal alignment.":
    "用 `PopoverContent` 的 `align` 控制水平对齐。",
  "A popover with form fields inside.": "弹出层里放表单字段。",
  "See the [Base UI Popover](https://base-ui.com/react/components/popover#api-reference) documentation.":
    "见 [Base UI Popover](https://base-ui.com/react/components/popover#api-reference) 文档。",
  "With label and value": "带标签和数值",
  "Use `ProgressLabel` and `ProgressValue` to add a label and value display.":
    "用 `ProgressLabel` 和 `ProgressValue` 显示标签和数值。",
  Label: "标签",
  "A progress bar that can be controlled by a slider.":
    "可以用滑块控制的进度条。",
  "See the [Base UI Progress](https://base-ui.com/react/components/progress#api-reference) documentation.":
    "见 [Base UI Progress](https://base-ui.com/react/components/progress#api-reference) 文档。",
  "Use the following composition to build a `ScrollArea`:":
    "用下面这些部分组成一个 `ScrollArea`：",
  'Use `ScrollBar` with `orientation="horizontal"` for horizontal scrolling.':
    '给 `ScrollBar` 设置 `orientation="horizontal"`，做成横向滚动。',
  "See the [Base UI Scroll Area](https://base-ui.com/react/components/scroll-area#api-reference) documentation.":
    "见 [Base UI Scroll Area](https://base-ui.com/react/components/scroll-area#api-reference) 文档。",
  "Use the following composition to build a `Select`:":
    "用下面这些部分组成一个 `Select`：",
  "Align Item With Trigger": "与触发器对齐",
  "Use `alignItemWithTrigger` on `SelectContent` to control whether the selected item aligns with the trigger. When `true` (default), the popup positions so the selected item appears over the trigger. When `false`, the popup aligns to the trigger edge.":
    "用 `SelectContent` 的 `alignItemWithTrigger` 控制选中项是否和触发器对齐。设为 `true`（默认）时，弹出层会让选中项盖在触发器上。设为 `false` 时，弹出层对齐触发器边缘。",
  "Use `SelectGroup`, `SelectLabel`, and `SelectSeparator` to organize items.":
    "用 `SelectGroup`、`SelectLabel` 和 `SelectSeparator` 给选项分组。",
  Scrollable: "可滚动",
  "A select with many items that scrolls.": "选项很多、可以滚动的选择框。",
  "Add the `data-invalid` attribute to the `Field` component and the `aria-invalid` attribute to the `SelectTrigger` component to show an error state.":
    "在 `Field` 上加 `data-invalid`，在 `SelectTrigger` 上加 `aria-invalid`，用来显示错误状态。",
  "See the [Base UI Select](https://base-ui.com/react/components/select#api-reference) documentation.":
    "见 [Base UI Select](https://base-ui.com/react/components/select#api-reference) 文档。",
  'Use `orientation="vertical"` for a vertical separator.':
    '设置 `orientation="vertical"`，做成垂直分隔线。',
  Menu: "菜单",
  "Vertical separators between menu items with descriptions.":
    "带说明的菜单项之间使用垂直分隔线。",
  List: "列表",
  "Horizontal separators between list items.": "列表项之间使用水平分隔线。",
  "See the [Base UI Separator](https://base-ui.com/react/components/separator#api-reference) documentation.":
    "见 [Base UI Separator](https://base-ui.com/react/components/separator#api-reference) 文档。",
  "Use the following composition to build a `Sheet`:":
    "用下面这些部分组成一个 `Sheet`：",
  Side: "位置",
  "Use the `side` prop on `SheetContent` to set the edge of the screen where the sheet appears. Values are `top`, `right`, `bottom`, or `left`.":
    "用 `SheetContent` 的 `side` 决定抽屉从哪一边出现。可选 `top`、`right`、`bottom`、`left`。",
  "Use `showCloseButton={false}` on `SheetContent` to hide the close button.":
    "在 `SheetContent` 上设置 `showCloseButton={false}`，隐藏关闭按钮。",
  "See the [Base UI Dialog](https://base-ui.com/react/components/dialog#api-reference) documentation.":
    "见 [Base UI Dialog](https://base-ui.com/react/components/dialog#api-reference) 文档。",
  Avatar: "头像",
  Card: "卡片",
  Text: "文本",
  Table: "表格",
  "Use the following composition to build a `Table`:":
    "用下面这些部分组成一个 `Table`：",
  Footer: "表尾",
  "Use the `<TableFooter />` component to add a footer to the table.":
    "用 `<TableFooter />` 给表格加上表尾。",
  Actions: "操作",
  "A table showing actions for each row using a `<DropdownMenu />` component.":
    "每一行用 `<DropdownMenu />` 显示操作。",
  "You can use the `<Table />` component to build more complex data tables. Combine it with [@tanstack/react-table](https://tanstack.com/table/latest) to create tables with sorting, filtering and pagination.":
    "可以用 `<Table />` 搭更复杂的数据表格。配上 [@tanstack/react-table](https://tanstack.com/table/latest)，就能做排序、筛选和分页。",
  "See the [Data Table](/docs/components/data-table) documentation for more information.":
    "更多说明见[数据表格](/docs/components/data-table)。",
  "You can also see an example of a data table in the [Tasks](/examples/tasks) demo.":
    "也可以在 [Tasks](/examples/tasks) 示例里看一张数据表格。",
  "Use the following composition to build `Tabs`:":
    "用下面这些部分组成 `Tabs`：",
  Line: "线条",
  'Use the `variant="line"` prop on `TabsList` for a line style.':
    '给 `TabsList` 设置 `variant="line"`，使用线条样式。',
  'Use `orientation="vertical"` for vertical tabs.':
    '设置 `orientation="vertical"`，做成垂直标签页。',
  "See the [Base UI Tabs](https://base-ui.com/react/components/tabs#api-reference) documentation.":
    "见 [Base UI Tabs](https://base-ui.com/react/components/tabs#api-reference) 文档。",
  "Use `Field`, `FieldLabel`, and `FieldDescription` to create a textarea with a label and description.":
    "用 `Field`、`FieldLabel` 和 `FieldDescription` 做出带标签和说明的多行输入。",
  "Use the `disabled` prop to disable the textarea. To style the disabled state, add the `data-disabled` attribute to the `Field` component.":
    "用 `disabled` 禁用多行输入。要给禁用态加样式，请在 `Field` 上加 `data-disabled`。",
  "Use the `aria-invalid` prop to mark the textarea as invalid. To style the invalid state, add the `data-invalid` attribute to the `Field` component.":
    "用 `aria-invalid` 标出无效的多行输入。要给无效态加样式，请在 `Field` 上加 `data-invalid`。",
  Button: "按钮",
  "Pair with `Button` to create a textarea with a submit button.":
    "配上 `Button`，做成带提交按钮的多行输入。",
  'Use `variant="outline"` for an outline style.':
    '设置 `variant="outline"`，使用描边样式。',
  "With Text": "带文字",
  "Use the `size` prop to change the size of the toggle.":
    "用 `size` 改变开关的尺寸。",
  "See the [Base UI Toggle](https://base-ui.com/react/components/toggle#api-reference) documentation.":
    "见 [Base UI Toggle](https://base-ui.com/react/components/toggle#api-reference) 文档。",
  "Use the following composition to build a `Tooltip`:":
    "用下面这些部分组成一个 `Tooltip`：",
  "Use the `side` prop to change the position of the tooltip.":
    "用 `side` 改变提示出现的位置。",
  "With Keyboard Shortcut": "带键盘快捷键",
  "Disabled Button": "禁用的按钮",
  "Show a tooltip on a disabled button by wrapping it with a span.":
    "把禁用的按钮包在 `span` 里，才能在它上面显示提示。",
  "See the [Base UI Tooltip](https://base-ui.com/react/components/tooltip#api-reference) documentation.":
    "见 [Base UI Tooltip](https://base-ui.com/react/components/tooltip#api-reference) 文档。",
  Square: "正方形",
  "A square aspect ratio component using the `ratio={1 / 1}` prop. This is useful for displaying images in a square format.":
    "用 `ratio={1 / 1}` 做成正方形比例，适合显示正方形图片。",
  Portrait: "竖向",
  "A portrait aspect ratio component using the `ratio={9 / 16}` prop. This is useful for displaying images in a portrait format.":
    "用 `ratio={9 / 16}` 做成竖向比例，适合显示竖图。",
  "The `AspectRatio` component displays content within a desired ratio.":
    "`AspectRatio` 按指定比例显示内容。",
  "For more information, see the [Base UI documentation](https://base-ui.com/react/components/aspect-ratio#api-reference).":
    "更多说明见 [Base UI 文档](https://base-ui.com/react/components/aspect-ratio#api-reference)。",
  "The `<Command />` component uses the [`cmdk`](https://github.com/dip/cmdk) component by [Dip](https://www.dip.org/).":
    "`<Command />` 使用 [Dip](https://www.dip.org/) 的 [`cmdk`](https://github.com/dip/cmdk)。",
  "Use the following composition to build a `Command`:":
    "用下面这些部分组成一个 `Command`：",
  "A simple command menu in a dialog.": "对话框里的简单命令菜单。",
  Shortcuts: "快捷键",
  "A command menu with groups, icons and separators.":
    "带分组、图标和分隔线的命令菜单。",
  "Scrollable command menu with multiple items.":
    "条目很多、可以滚动的命令菜单。",
  "See the [cmdk](https://github.com/dip/cmdk) documentation for more information.":
    "更多说明见 [cmdk](https://github.com/dip/cmdk) 文档。",
  "Use the following composition to build a `HoverCard`:":
    "用下面这些部分组成一个 `HoverCard`：",
  "Trigger Delays": "触发延迟",
  "Use `delay` and `closeDelay` on the trigger to control when the card opens and closes.":
    "在触发器上用 `delay` 和 `closeDelay` 控制卡片何时打开和关闭。",
  Positioning: "定位",
  "Use the `side` and `align` props on `HoverCardContent` to control placement.":
    "用 `HoverCardContent` 的 `side` 和 `align` 控制出现位置。",
  Sides: "各个方向",
  "See the [Base UI](https://base-ui.com/react/components/hover-card#api-reference) documentation for more information.":
    "更多说明见 [Base UI](https://base-ui.com/react/components/hover-card#api-reference) 文档。",
  Range: "范围",
  "Use an array with two values for a range slider.":
    "传入两个数值，做成范围滑块。",
  "Multiple Thumbs": "多个滑块",
  "Use an array with multiple values for multiple thumbs.":
    "传入多个数值，做成多个滑块。",
  'Use `orientation="vertical"` for a vertical slider.':
    '设置 `orientation="vertical"`，做成垂直滑块。',
  "Use the `disabled` prop to disable the slider.": "用 `disabled` 禁用滑块。",
  "See the [Base UI Slider](https://base-ui.com/react/components/slider#api-reference) documentation.":
    "见 [Base UI Slider](https://base-ui.com/react/components/slider#api-reference) 文档。",
  Customization: "自定义",
  "You can replace the default spinner icon with any other icon by editing the `Spinner` component.":
    "编辑 `Spinner` 组件，就可以把默认图标换成其他图标。",
  "Use the `size-*` utility class to change the size of the spinner.":
    "用 `size-*` 工具类改变加载图标的大小。",
  'Add a spinner to a button to indicate a loading state. Place the `<Spinner />` before the label with `data-icon="inline-start"` for a start position, or after the label with `data-icon="inline-end"` for an end position.':
    '在按钮里放加载图标表示正在加载。放在文字前面时加上 `data-icon="inline-start"`，放在后面时加上 `data-icon="inline-end"`。',
  'Add a spinner to a badge to indicate a loading state. Place the `<Spinner />` before the label with `data-icon="inline-start"` for a start position, or after the label with `data-icon="inline-end"` for an end position.':
    '在徽章里放加载图标表示正在加载。放在文字前面时加上 `data-icon="inline-start"`，放在后面时加上 `data-icon="inline-end"`。',
  Empty: "空状态",
  "Choice Card": "选择卡片",
  "Card-style selection where `FieldLabel` wraps the entire `Field` for a clickable card pattern.":
    "用 `FieldLabel` 包住整个 `Field`，做成可以点击的卡片式选项。",
  "Add the `disabled` prop to the `Switch` component to disable the switch. Add the `data-disabled` prop to the `Field` component for styling.":
    "给 `Switch` 加上 `disabled` 来禁用。要调整禁用样式，给 `Field` 加上 `data-disabled`。",
  "Add the `aria-invalid` prop to the `Switch` component to indicate an invalid state. Add the `data-invalid` prop to the `Field` component for styling.":
    "给 `Switch` 加上 `aria-invalid` 表示无效。要调整无效样式，给 `Field` 加上 `data-invalid`。",
  "Use the `size` prop to change the size of the switch.":
    "用 `size` 改变开关的尺寸。",
  "See the [Base UI Switch](https://base-ui.com/react/components/switch#api-reference) documentation.":
    "见 [Base UI Switch](https://base-ui.com/react/components/switch#api-reference) 文档。",
  "Use the following composition to build a `Collapsible`:":
    "用下面这些部分组成一个 `Collapsible`：",
  "Controlled State": "受控状态",
  "Use the `open` and `onOpenChange` props to control the state.":
    "用 `open` 和 `onOpenChange` 控制展开状态。",
  "Settings Panel": "设置面板",
  "Use a trigger button to reveal additional settings.":
    "用触发按钮展开更多设置。",
  "File Tree": "文件树",
  "Use nested collapsibles to build a file tree. In a conversation, this is the [File Tree](/docs/ai-elements/base/file-tree) pattern.":
    "用嵌套的折叠面板做文件树。在对话界面里，这就是 [File Tree](/docs/ai-elements/base/file-tree) 的写法。",
  "See the [Base UI](https://base-ui.com/react/components/collapsible#api-reference) documentation for more information.":
    "更多说明见 [Base UI](https://base-ui.com/react/components/collapsible#api-reference) 文档。",
  "Use the following composition to build a `Menubar`:":
    "用下面这些部分组成一个 `Menubar`：",
  Checkbox: "复选框",
  "Use `MenubarCheckboxItem` for toggleable options.":
    "用 `MenubarCheckboxItem` 做可切换的选项。",
  Radio: "单选",
  "Use `MenubarRadioGroup` and `MenubarRadioItem` for single-select options.":
    "用 `MenubarRadioGroup` 和 `MenubarRadioItem` 做单选。",
  Submenu: "子菜单",
  "Use `MenubarSub`, `MenubarSubTrigger`, and `MenubarSubContent` for nested menus.":
    "用 `MenubarSub`、`MenubarSubTrigger` 和 `MenubarSubContent` 做嵌套菜单。",
  "See the [Base UI Menubar](https://base-ui.com/react/components/menubar#api-reference) documentation.":
    "见 [Base UI Menubar](https://base-ui.com/react/components/menubar#api-reference) 文档。",
  "Use the following composition to build an `Accordion`:":
    "用下面这些部分组成一个 `Accordion`：",
  "A basic accordion that shows one item at a time. The first item is open by default.":
    "基础手风琴一次只展开一项。默认展开第一项。",
  Multiple: "多项",
  "Use the `multiple` prop to allow multiple items to be open at the same time.":
    "设置 `multiple`，可以同时展开多项。",
  "Use the `disabled` prop on `AccordionItem` to disable individual items.":
    "在 `AccordionItem` 上设置 `disabled`，禁用单独一项。",
  Borders: "边框",
  "Add `border` to the `Accordion` and `border-b last:border-b-0` to the `AccordionItem` to add borders to the items.":
    "给 `Accordion` 加上 `border`，给 `AccordionItem` 加上 `border-b last:border-b-0`，为每一项加上边框。",
  "Wrap the `Accordion` in a `Card` component.":
    "把 `Accordion` 放进 `Card` 里。",
  "See the [Base UI](https://base-ui.com/react/components/accordion#api-reference) documentation for more information.":
    "更多说明见 [Base UI](https://base-ui.com/react/components/accordion#api-reference) 文档。",
  "Use the `variant` prop to change the variant of the badge.":
    "用 `variant` 改变徽章样式。",
  'You can render an icon inside the badge. Use `data-icon="inline-start"` to render the icon on the left and `data-icon="inline-end"` to render the icon on the right.':
    '可以在徽章里放图标。`data-icon="inline-start"` 放在左边，`data-icon="inline-end"` 放在右边。',
  "With Spinner": "带加载图标",
  'You can render a spinner inside the badge. Remember to add the `data-icon="inline-start"` or `data-icon="inline-end"` prop to the spinner.':
    '可以在徽章里放加载图标。记得给它加上 `data-icon="inline-start"` 或 `data-icon="inline-end"`。',
  "Use the `render` prop to render a link as a badge.":
    "用 `render` 把链接渲染成徽章。",
  "Custom Colors": "自定义颜色",
  "You can customize the colors of a badge by adding custom classes such as `bg-green-50 dark:bg-green-800` to the `Badge` component.":
    "给 `Badge` 加上自定义类名来改颜色，例如 `bg-green-50 dark:bg-green-800`。",
  "The `Badge` component displays a badge or a component that looks like a badge.":
    "`Badge` 用来显示徽章，或看起来像徽章的组件。",
  "Checked State": "选中状态",
  "Use `defaultChecked` for uncontrolled checkboxes, or `checked` and `onCheckedChange` to control the state.":
    "非受控用 `defaultChecked`。要受控，用 `checked` 和 `onCheckedChange`。",
  "Invalid State": "无效状态",
  "Set `aria-invalid` on the checkbox and `data-invalid` on the field wrapper to show the invalid styles.":
    "在复选框上设置 `aria-invalid`，在外层字段上设置 `data-invalid`，显示无效样式。",
  "Pair the checkbox with `Field` and `FieldLabel` for proper layout and labeling.":
    "把复选框和 `Field`、`FieldLabel` 一起用，布局和标签才正确。",
  "Use `FieldContent` and `FieldDescription` for helper text.":
    "用 `FieldContent` 和 `FieldDescription` 放辅助说明。",
  "Use the `disabled` prop to prevent interaction and add the `data-disabled` attribute to the `<Field>` component for disabled styles.":
    "用 `disabled` 禁止操作，并给 `<Field>` 加上 `data-disabled` 来显示禁用样式。",
  "Use multiple fields to create a checkbox list.":
    "用多个字段做成复选框列表。",
  "See the [Base UI](https://base-ui.com/react/components/checkbox#api-reference) documentation for more information.":
    "更多说明见 [Base UI](https://base-ui.com/react/components/checkbox#api-reference) 文档。",
  "Use the following composition to build `Kbd` and `KbdGroup`:":
    "用下面这些部分组成 `Kbd` 和 `KbdGroup`：",
  "Use the `KbdGroup` component to group keyboard keys together.":
    "用 `KbdGroup` 把多个按键组合在一起。",
  "Use the `Kbd` component inside a `Button` component to display a keyboard key inside a button.":
    "把 `Kbd` 放进 `Button`，在按钮里显示按键。",
  Tooltip: "提示",
  "You can use the `Kbd` component inside a `Tooltip` component to display a tooltip with a keyboard key.":
    "把 `Kbd` 放进 `Tooltip`，在提示里显示按键。",
  "You can use the `Kbd` component inside a `InputGroupAddon` component to display a keyboard key inside an input group.":
    "把 `Kbd` 放进 `InputGroupAddon`，在输入组里显示按键。",
  "Use the `Kbd` component to display a keyboard key.":
    "用 `Kbd` 显示一个键盘按键。",
  "Use the `KbdGroup` component to group `Kbd` components together.":
    "用 `KbdGroup` 把多个 `Kbd` 组合在一起。",
  "Use the following composition to build a `RadioGroup`:":
    "用下面这些部分组成一个 `RadioGroup`：",
  "Radio group items with a description using the `Field` component.":
    "用 `Field` 给单选项加上说明。",
  "Use `FieldLabel` to wrap the entire `Field` for a clickable card-style selection.":
    "用 `FieldLabel` 包住整个 `Field`，做成可点击的卡片式选项。",
  Fieldset: "字段集",
  "Use `FieldSet` and `FieldLegend` to group radio items with a label and description.":
    "用 `FieldSet` 和 `FieldLegend` 给单选项分组，并带上标签和说明。",
  "Use the `disabled` prop on `RadioGroup` to disable all items.":
    "在 `RadioGroup` 上设置 `disabled`，禁用全部选项。",
  "Use `aria-invalid` on `RadioGroupItem` and `data-invalid` on `Field` to show validation errors.":
    "在 `RadioGroupItem` 上设置 `aria-invalid`，在 `Field` 上设置 `data-invalid`，显示校验错误。",
  "See the [Base UI Radio Group](https://base-ui.com/react/components/radio-group#api-reference) documentation.":
    "见 [Base UI Radio Group](https://base-ui.com/react/components/radio-group#api-reference) 文档。",
  "Add the Toaster component.": "添加 Toaster 组件。",
  "Install the following dependency:": "安装以下依赖：",
  "Set the `type` option to render a status icon. The built-in renderer recognizes `success`, `info`, `warning`, `error`, and `loading`.":
    "设置 `type` 来显示状态图标。内置渲染识别 `success`、`info`、`warning`、`error` 和 `loading`。",
  Action: "操作",
  "Pass button props with `actionProps` to render an action.":
    "用 `actionProps` 传入按钮属性，渲染一个操作按钮。",
  Promise: "异步结果",
  "Use `toast.promise` to update one toast as an asynchronous task moves through loading, success, and error states.":
    "用 `toast.promise` 让同一条提示随着异步任务在加载、成功和失败之间更新。",
  "See the [Base UI Toast documentation](https://base-ui.com/react/components/toast) for details about manager options, stacking, swipe dismissal, and the primitive API.":
    "管理器选项、堆叠、滑动关闭和底层 API 见 [Base UI Toast 文档](https://base-ui.com/react/components/toast)。",
  "We do not ship any typography styles by default. This page is an example of how you can use utility classes to style your text.":
    "默认不附带排版样式。这一页演示如何用工具类给文字加样式。",
  blockquote: "引用",
  table: "表格",
  list: "列表",
  "Inline code": "行内代码",
  Lead: "引导文字",
  Large: "大号",
  Small: "小号",
  Muted: "弱化",
  "The `Resizable` component is built on top of [react-resizable-panels](https://github.com/bvaughn/react-resizable-panels) by [bvaughn](https://github.com/bvaughn).":
    "`Resizable` 基于 [bvaughn](https://github.com/bvaughn) 的 [react-resizable-panels](https://github.com/bvaughn/react-resizable-panels)。",
  "Use the following composition to build a `ResizablePanelGroup`:":
    "用下面这些部分组成一个 `ResizablePanelGroup`：",
  'Use `orientation="vertical"` for vertical resizing.':
    '设置 `orientation="vertical"`，改成垂直调整大小。',
  Handle: "拖动手柄",
  "Use the `withHandle` prop on `ResizableHandle` to show a visible handle.":
    "给 `ResizableHandle` 加上 `withHandle`，显示可见的拖动手柄。",
  "See the [react-resizable-panels](https://github.com/bvaughn/react-resizable-panels/tree/main/packages/react-resizable-panels) documentation.":
    "见 [react-resizable-panels](https://github.com/bvaughn/react-resizable-panels/tree/main/packages/react-resizable-panels) 文档。",
  "2025-02-02 `react-resizable-panels` v4":
    "2025-02-02 `react-resizable-panels` v4",
  "Updated to `react-resizable-panels` v4. See the [v4.0.0 release notes](https://github.com/bvaughn/react-resizable-panels/releases/tag/4.0.0) for full details.":
    "已更新到 `react-resizable-panels` v4。完整变化见 [v4.0.0 发布说明](https://github.com/bvaughn/react-resizable-panels/releases/tag/4.0.0)。",
  "If you're using `react-resizable-panels` primitives directly, note the following changes:":
    "如果直接使用 `react-resizable-panels` 的底层组件，请注意这些变化：",
  "The shadcn/ui wrapper components (`ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle`) remain unchanged.":
    "shadcn/ui 的封装组件（`ResizablePanelGroup`、`ResizablePanel`、`ResizableHandle`）没有变化。",
  "Use the following composition to build a `ToggleGroup`:":
    "用下面这些部分组成一个 `ToggleGroup`：",
  "Use the `size` prop to change the size of the toggle group.":
    "用 `size` 改变切换组的尺寸。",
  Spacing: "间距",
  "Use `spacing` to add spacing between toggle group items.":
    "用 `spacing` 给切换组的各项加上间距。",
  'Use `orientation="vertical"` for vertical toggle groups.':
    '设置 `orientation="vertical"`，做成垂直切换组。',
  "A custom toggle group example.": "一个自定义切换组示例。",
  "See the [Base UI Toggle Group](https://base-ui.com/react/components/toggle-group#api-reference) documentation.":
    "见 [Base UI Toggle Group](https://base-ui.com/react/components/toggle-group#api-reference) 文档。",
  "2026-05-17 Default Spacing": "2026-05-17 默认间距",
  "Changed the default `spacing` from `0` to `2` so toggle groups render with space between items by default. Use `spacing={0}` for connected items.":
    "默认 `spacing` 从 `0` 改成 `2`，切换组各项之间默认留出空隙。连在一起的项使用 `spacing={0}`。",
  "Use the following composition to build a `Pagination`:":
    "用下面这些部分组成一个 `Pagination`：",
  Simple: "简单",
  "A simple pagination with only page numbers.": "只有页码的简单分页。",
  "Icons Only": "仅图标",
  "Use just the previous and next buttons without page numbers. This is useful for data tables with a rows per page selector.":
    "只放上一页和下一页，不显示页码。适合带每页行数选择的数据表格。",
  "By default the `<PaginationLink />` component will render an `<a />` tag.":
    "默认情况下，`<PaginationLink />` 会渲染成 `<a />`。",
  "To use the Next.js `<Link />` component, make the following updates to `pagination.tsx`.":
    "要使用 Next.js 的 `<Link />`，按下面修改 `pagination.tsx`。",
  "**Note:** We are making updates to the cli to automatically do this for you.":
    "**说明：** 命令行后续会自动完成这一步。",
  "If you're upgrading from a previous version of the `Pagination` component, you'll need to apply the following updates to add the `text` prop:":
    "如果是从旧版 `Pagination` 升级，需要按下面补上 `text` 属性：",
  "Update `PaginationPrevious`.": "更新 `PaginationPrevious`。",
  "Update `PaginationNext`.": "更新 `PaginationNext`。",
  "Use the following composition to build an `AlertDialog`:":
    "用下面这些部分组成一个 `AlertDialog`：",
  "A basic alert dialog with a title, description, and cancel and continue buttons.":
    "带标题、说明、取消和继续按钮的基础警告框。",
  Media: "媒体",
  'Use the `size="sm"` prop to make the alert dialog smaller.':
    '设置 `size="sm"`，让警告框变小。',
  "Use the `AlertDialogMedia` component to add a media element such as an icon or image to the alert dialog.":
    "用 `AlertDialogMedia` 在警告框里放图标或图片。",
  "Small with Media": "小号并带媒体",
  'Use the `size="sm"` prop to make the alert dialog smaller and the `AlertDialogMedia` component to add a media element such as an icon or image to the alert dialog.':
    '设置 `size="sm"` 让警告框变小，并用 `AlertDialogMedia` 放图标或图片。',
  "Use the `AlertDialogAction` component to add a destructive action button to the alert dialog.":
    "用 `AlertDialogAction` 添加一个危险操作按钮。",
  size: "尺寸",
  "Use the `size` prop on the `AlertDialogContent` component to control the size of the alert dialog. It accepts the following values:":
    "用 `AlertDialogContent` 的 `size` 控制警告框尺寸。可以取这些值：",
  "For more information about the other components and their props, see the [Base UI documentation](https://base-ui.com/react/components/alert-dialog#api-reference).":
    "其他组件和属性见 [Base UI 文档](https://base-ui.com/react/components/alert-dialog#api-reference)。",
  "Input OTP is built on top of [input-otp](https://github.com/guilhermerodz/input-otp) by [@guilherme_rodz](https://twitter.com/guilherme_rodz).":
    "Input OTP 基于 [@guilherme_rodz](https://twitter.com/guilherme_rodz) 的 [input-otp](https://github.com/guilhermerodz/input-otp)。",
  "Use the following composition to build an `InputOTP`:":
    "用下面这些部分组成一个 `InputOTP`：",
  Pattern: "格式",
  "Use the `pattern` prop to define a custom pattern for the OTP input.":
    "用 `pattern` 给验证码输入指定格式。",
  Separator: "分隔",
  "Use the `<InputOTPSeparator />` component to add a separator between input groups.":
    "用 `<InputOTPSeparator />` 在输入组之间加分隔。",
  "Use the `disabled` prop to disable the input.": "用 `disabled` 禁用输入。",
  "Use the `value` and `onChange` props to control the input value.":
    "用 `value` 和 `onChange` 控制输入的值。",
  "Use `aria-invalid` on the slots to show an error state.":
    "在输入格上设置 `aria-invalid`，显示错误状态。",
  "Four Digits": "四位数字",
  "A common pattern for PIN codes. This uses the `pattern={REGEXP_ONLY_DIGITS}` prop.":
    "常用于 PIN 码。这里使用 `pattern={REGEXP_ONLY_DIGITS}`。",
  Alphanumeric: "字母和数字",
  "Use `REGEXP_ONLY_DIGITS_AND_CHARS` to accept both letters and numbers.":
    "使用 `REGEXP_ONLY_DIGITS_AND_CHARS`，同时接受字母和数字。",
  "See the [input-otp](https://input-otp.rodz.dev) documentation for more information.":
    "更多说明见 [input-otp](https://input-otp.rodz.dev) 文档。",
  "The Date Picker is built using a composition of the `<Popover />` and the `<Calendar />` components.":
    "日期选择器由 `<Popover />` 和 `<Calendar />` 组合而成。",
  "See installation instructions for the [Popover](/docs/components/base/popover#installation) and the [Calendar](/docs/components/base/calendar#installation) components.":
    "安装说明见 [Popover](/docs/components/popover#installation) 和 [Calendar](/docs/components/calendar#installation)。",
  "See the [React DayPicker](https://react-day-picker.js.org) documentation for more information.":
    "更多说明见 [React DayPicker](https://react-day-picker.js.org) 文档。",
  "A date picker is built from `Popover` and `Calendar` (there is no `DatePicker` root component):":
    "日期选择器由 `Popover` 和 `Calendar` 组成（没有单独的 `DatePicker` 根组件）：",
  "A basic date picker component.": "一个基础的日期选择器。",
  "Range Picker": "范围选择",
  "A date picker component for selecting a range of dates.":
    "用来选择一段日期的日期选择器。",
  "Date of Birth": "出生日期",
  "A date picker component for selecting a date of birth. This component includes a dropdown caption layout for date and month selection.":
    "用来选择出生日期。包含下拉式的年月选择。",
  Input: "输入框",
  "A date picker component with an input field for selecting a date.":
    "带输入框的日期选择器。",
  "Time Picker": "时间选择",
  "A date picker component with a time input field for selecting a time.":
    "带时间输入的日期选择器。",
  "Natural Language Picker": "自然语言选择",
  "This component uses the `chrono-node` library to parse natural language dates.":
    "这个组件用 `chrono-node` 解析自然语言日期。",
  "Use the following composition to build an `Alert`:":
    "用下面这些部分组成一个 `Alert`：",
  "A basic alert with an icon, title and description.":
    "带图标、标题和说明的基础提示。",
  'Use `variant="destructive"` to create a destructive alert.':
    '设置 `variant="destructive"`，做成危险提示。',
  "Use `AlertAction` to add a button or other action element to the alert.":
    "用 `AlertAction` 在提示里放按钮或其他操作。",
  "You can customize the alert colors by adding custom classes such as `bg-amber-50 dark:bg-amber-950` to the `Alert` component.":
    "给 `Alert` 加上自定义类名来改颜色，例如 `bg-amber-50 dark:bg-amber-950`。",
  "The `Alert` component displays a callout for user attention.":
    "`Alert` 用来显示一条需要注意的提示。",
  "The `AlertTitle` component displays the title of the alert.":
    "`AlertTitle` 显示提示的标题。",
  "The `AlertDescription` component displays the description or content of the alert.":
    "`AlertDescription` 显示提示的说明或内容。",
  "The `AlertAction` component displays an action element (like a button) positioned absolutely in the top-right corner of the alert.":
    "`AlertAction` 把操作（例如按钮）放在提示的右上角。",
}

const ja: Record<string, string> = {
  "Get Started": "はじめに",
  Introduction: "はじめに",
  Theming: "テーマ",
  "Import the component from its own entry point:":
    "コンポーネントごとの入口から import します。",
  "First time here? Follow the [installation guide](/docs/installation) to import the styles and set up Tailwind CSS.":
    "初めての場合は、[インストールガイド](/docs/installation)に従ってスタイルを読み込み、Tailwind CSS を設定してください。",
  "View component source": "コンポーネントのソースを見る",
  "This example could not be rendered.": "このサンプルは表示できませんでした。",
  Installation: "インストール",
  CLI: "コマンド",
  "Manual installation": "手動インストール",
  "Dark Mode": "ダークモード",
  RTL: "右から左",
  Components: "コンポーネント",
  "Search components": "コンポーネントを検索",
  "On This Page": "このページの内容",
  "Page not found": "ページが見つかりません",
  "Browse components": "コンポーネントを見る",
  Language: "言語",
  "Liquid Glass": "リキッドグラス",
  "Glass: Auto": "グラス：既定",
  "Glass: Clear": "グラス：クリア",
  "Glass: Thick": "グラス：シック",
  "Glass: Off": "グラス：オフ",
  "AI Prompt": "AI プロンプト",
  "Interactive Liquid Glass Showcase": "リキッドグラス対話デモ",
  "Liquid Glass Playground": "リキッドグラス属性デモ",
  "Glass enabled by default — toggle off or change density":
    "既定で有効 — オフや透過度を切り替えて確認できます",
  "Opt-in glass — toggle on and test density levels":
    "既定は不透明 — オンにして透過度を比較できます",
  "glass prop": "glass プロパティ",
  Solid: "不透明",
  Regular: "標準",
  Clear: "クリア",
  Thick: "シック",
  Wallpaper: "壁紙背景",
  Plain: "無地背景",
  "Toggle wallpaper backdrop": "背景を切り替えて屈折を確認",
  "Reduce Transparency": "透明度を下げる",
  "Toggle reduced transparency fallback":
    "システムの「透明度を下げる」不透明フォールバックをプレビュー",
  "Preview glass mode": "プレビューのグラスモード",
  "Supported on": "対応コンポーネント",
  "View code": "コードを見る",
  "Back to preview": "プレビューに戻る",
  "Overlays & Menus": "オーバーレイ・メニュー",
  "Forms & Controls": "フォーム・操作",
  "Layout & Display": "レイアウト・表示",
  "AI & Chat": "AI・チャット",
  "Copy AI Prompt": "AI プロンプトをコピー",
  "AI Prompt Copied": "コピーしました",
  "Copy Import": "Import をコピー",
  "Glass: Default On": "グラス：既定オン",
  "Glass: Opt-in": "グラス：任意オン",
  All: "すべて",
  "Glass Default": "既定グラス",
  "Glass Opt-in": "任意グラス",
  "Clear search": "検索をクリア",
  "No matching components": "一致するコンポーネントがありません",
  "Press / to search": "/ で検索",
  "Previous page": "前のページ",
  "Next page": "次のページ",
  Docs: "ドキュメント",
  "Toggle theme": "テーマを切り替える",
  "Open menu": "メニューを開く",
  "Close menu": "メニューを閉じる",
  Preview: "プレビュー",
  Code: "コード",
  Copy: "コピー",
  Copied: "コピーしました",
  "Loading preview…": "プレビューを読み込み中…",
  "This example uses extra packages that are not part of the local component library. Open the code tab to read the upstream source.":
    "この例はローカルのコンポーネントライブラリに含まれないパッケージを使います。コードタブで上流のソースを確認できます。",
  "Here you can find all the components available in the library. We are working on adding more components.":
    "ライブラリにあるコンポーネントをすべて掲載しています。今後も追加していきます。",
  "A vertically stacked set of interactive headings that each reveal a section of content.":
    "縦に並んだ見出しです。それぞれが一段の内容を開きます。",
  "Displays a callout for user attention.":
    "ユーザーの注意を引くコールアウトを表示します。",
  "A modal dialog that interrupts the user with important content and expects a response.":
    "重要な内容でユーザーの操作を中断し、応答を求めるモーダルダイアログです。",
  "Displays content within a desired ratio.":
    "指定した比率で内容を表示します。",
  "Displays a file or image attachment with media, metadata, upload state, and actions.":
    "ファイルや画像の添付を、メディア、メタデータ、アップロード状態、操作とともに表示します。",
  "An image element with a fallback for representing the user.":
    "ユーザーを表す画像です。読み込めないときは代替表示を出します。",
  "Displays a badge or a component that looks like a badge.":
    "バッジ、またはバッジのように見えるコンポーネントを表示します。",
  "Displays the path to the current resource using a hierarchy of links.":
    "リンクの階層で現在位置までの経路を表示します。",
  "Displays conversational content in a message bubble. Supports variants, alignment, grouping, reactions, and collapsible content.":
    "会話の内容をメッセージバブルで表示します。バリアント、配置、グループ、リアクション、折りたたみに対応します。",
  "A container that groups related buttons together with consistent styling.":
    "関連するボタンを揃ったスタイルでまとめるコンテナです。",
  "Displays a button or a component that looks like a button.":
    "ボタン、またはボタンのように見えるコンポーネントを表示します。",
  "A calendar component that allows users to select a date or a range of dates.":
    "日付、または日付の範囲を選ぶカレンダーです。",
  "Displays a card with header, content, and footer.":
    "ヘッダー、内容、フッターを持つカードを表示します。",
  "A carousel with motion and swipe built using Embla.":
    "Embla で作られた、アニメーションとスワイプのあるカルーセルです。",
  "Beautiful charts. Built using Recharts. Copy and paste into your apps.":
    "Recharts で作られたチャートです。アプリにコピーして使えます。",
  "A control that allows the user to toggle between checked and not checked.":
    "チェック済みと未チェックを切り替えるコントロールです。",
  "Displays code, terminal output and diffs with an optional header, line numbers and a copy button.":
    "コード、ターミナル出力、差分を表示します。ヘッダー、行番号、コピーボタンを付けられます。",
  "An interactive component which expands/collapses a panel.":
    "パネルを開いたり閉じたりするコンポーネントです。",
  "Autocomplete input with a list of suggestions.":
    "候補リスト付きのオートコンプリート入力です。",
  "Command menu for search and quick actions.":
    "検索とクイック操作のためのコマンドメニューです。",
  "Displays a menu of actions triggered by a right click.":
    "右クリックで開く操作メニューです。",
  "Adding dark mode to your Vite app.":
    "Vite アプリにダークモードを追加します。",
  "Powerful table and datagrids built using TanStack Table.":
    "TanStack Table で作るテーブルとデータグリッドです。",
  "A date picker component with range and presets.":
    "範囲とプリセットに対応した日付ピッカーです。",
  "A window overlaid on either the primary window or another dialog window, rendering the content underneath inert.":
    "メインウィンドウ、または別のダイアログの上に重なるウィンドウです。下の内容は操作できなくなります。",
  "A provider component that sets the text direction for your application.":
    "アプリの文字方向を設定するプロバイダーです。",
  "A drawer component for React.": "React 用のドロワーです。",
  "Displays a menu to the user — such as a set of actions or functions — triggered by a button.":
    "ボタンで開き、操作や機能の一覧を表示するメニューです。",
  "Use the Empty component to display an empty state.":
    "Empty コンポーネントで空の状態を表示します。",
  "Combine labels, controls, and help text to compose accessible form fields and grouped inputs.":
    "ラベル、コントロール、ヘルプテキストを組み合わせて、アクセシブルなフォームフィールドを作ります。",
  "For sighted users to preview content available behind a link.":
    "リンク先の内容を、目の見えるユーザーが事前に確認できるようにします。",
  "Add addons, buttons, and helper content to inputs.":
    "入力欄にアドオン、ボタン、補助コンテンツを追加します。",
  "Accessible one-time password component with copy-paste functionality.":
    "貼り付けに対応した、アクセシブルなワンタイムパスワード入力です。",
  "A text input component for forms and user data entry with built-in styling and accessibility features.":
    "フォームとデータ入力用のテキスト入力です。スタイルとアクセシビリティを備えています。",
  "How to install dependencies and structure your app.":
    "依存関係のインストールと、アプリの構成方法です。",
  "Install and configure shadcn/ui for Vite.":
    "Vite に shadcn/ui をインストールして設定します。",
  "shadcn/ui is a set of beautifully-designed, accessible components and a code distribution platform. Works with your favorite frameworks and AI models. Open Source. Open Code.":
    "shadcn/ui は、丁寧に設計されたアクセシブルなコンポーネントと、コードを配布する仕組みです。普段使うフレームワークや AI モデルと組み合わせられます。オープンソースで、コードも開かれています。",
  "A versatile component for displaying content with media, title, description, and actions.":
    "メディア、タイトル、説明、操作を表示する汎用コンポーネントです。",
  "Used to display textual user input from keyboard.":
    "キーボードからの文字入力を表示します。",
  "Renders an accessible label associated with controls.":
    "コントロールに関連付いたアクセシブルなラベルを描画します。",
  "Displays an inline status, system note, bordered row, or labeled separator in a conversation.":
    "会話の中に、インラインの状態、システム注記、枠付きの行、ラベル付きの区切りを表示します。",
  "A visually persistent menu common in desktop applications that provides quick access to a consistent set of commands.":
    "デスクトップアプリでよく見る常設メニューです。決まったコマンドへすぐアクセスできます。",
  "A chat scroll container that anchors turns, opens saved transcripts, follows streamed responses, loads history without jumping, and jumps to any message.":
    "チャット用のスクロールコンテナです。ターンの固定、保存済み記録を開く、ストリームへの追従、履歴を飛ばさず読み込む、任意のメッセージへの移動ができます。",
  "Displays a message in a conversation, with optional avatar, header, footer, and alignment.":
    "会話の中のメッセージを表示します。アバター、ヘッダー、フッター、配置を付けられます。",
  "A styled native HTML select element with consistent design system integration.":
    "デザインシステムに揃えた、ネイティブの HTML select です。",
  "A collection of links for navigating websites.":
    "サイト内を移動するためのリンク集です。",
  "Pagination with page navigation, next and previous links.":
    "ページ番号、次へ、前へを持つページネーションです。",
  "Displays rich content in a portal, triggered by a button.":
    "ボタンで開き、ポータル内にリッチな内容を表示します。",
  "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.":
    "タスクの完了度を示すインジケーターです。通常はプログレスバーです。",
  "A multi-step questionnaire with single-choice, multiple-choice, freeform, and skippable questions.":
    "単一選択、複数選択、自由記述、スキップ可能な質問を持つ複数ステップのアンケートです。",
  "A set of checkable buttons—known as radio buttons—where no more than one of the buttons can be checked at a time.":
    "ラジオボタンのセットです。同時に選べるのは一つだけです。",
  "Accessible resizable panel groups and layouts with keyboard support.":
    "キーボード操作に対応した、サイズ変更できるパネルレイアウトです。",
  "Right-to-left support for shadcn/ui components.":
    "shadcn/ui コンポーネントの右から左への対応です。",
  "Augments native scroll functionality for custom, cross-browser styling.":
    "ネイティブのスクロールに、ブラウザをまたいだ独自スタイルを足します。",
  "Displays a list of options for the user to pick from—triggered by a button.":
    "ボタンで開き、ユーザーが選ぶ選択肢の一覧を表示します。",
  "Visually or semantically separates content.":
    "内容を視覚的、または意味的に区切ります。",
  "Extends the Dialog component to display content that complements the main content of the screen.":
    "Dialog を拡張し、画面の主内容を補う内容を表示します。",
  "A composable, themeable and customizable sidebar component.":
    "組み合わせ、テーマ、カスタマイズができるサイドバーです。",
  "Use to show a placeholder while content is loading.":
    "内容の読み込み中にプレースホルダーを表示します。",
  "An input where the user selects a value from within a given range.":
    "指定した範囲から値を選ぶ入力です。",
  "An indicator that can be used to show a loading state.":
    "読み込み中であることを示すインジケーターです。",
  "A responsive table component.": "レスポンシブなテーブルです。",
  "A set of layered sections of content—known as tab panels—that are displayed one at a time.":
    "タブパネルと呼ばれる重なった内容です。一度に表示されるのは一つです。",
  "Displays a form textarea or a component that looks like a textarea.":
    "フォームのテキストエリア、またはそのように見えるコンポーネントを表示します。",
  "A succinct message that is displayed temporarily.":
    "短いあいだ表示される簡潔なメッセージです。",
  "A set of two-state buttons that can be toggled on or off.":
    "オンとオフを切り替えられる二状態ボタンのセットです。",
  "A two-state button that can be either on or off.":
    "オンまたはオフになる二状態ボタンです。",
  "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.":
    "要素がキーボードフォーカスを受けるか、マウスが重なったときに関連情報を出すポップアップです。",
  "The building block for reasoning, tool calls, sources and more.":
    "推論、ツール呼び出し、出典などを表すための部品です。",
  "Styles for headings, paragraphs, lists, etc.":
    "見出し、段落、リストなどのスタイルです。",
  "Alert Dialog": "警告ダイアログ",
  "Aspect Ratio": "アスペクト比",
  "Button Group": "ボタングループ",
  "Code Block": "コードブロック",
  "Context Menu": "コンテキストメニュー",
  "Data Table": "データテーブル",
  "Date Picker": "日付ピッカー",
  "Dropdown Menu": "ドロップダウンメニュー",
  "Hover Card": "ホバーカード",
  "Input Group": "入力グループ",
  "Input OTP": "ワンタイムパスワード",
  "Message Scroller": "メッセージスクローラー",
  "Native Select": "ネイティブセレクト",
  "Navigation Menu": "ナビゲーションメニュー",
  "Radio Group": "ラジオグループ",
  "Scroll Area": "スクロールエリア",
  "Toggle Group": "トグルグループ",
  Usage: "使い方",
  "API Reference": "API リファレンス",
  API: "API",
  Icon: "アイコン",
  Icons: "アイコン",
  "With Icon": "アイコン付き",
  "With Icons": "アイコン付き",
  Rounded: "角丸",
  Spinner: "読み込み中",
  "As Link": "リンクとして",
  Cursor: "カーソル",
  Disabled: "無効",
  Invalid: "無効な値",
  Controlled: "制御",
  Basic: "基本",
  Custom: "カスタム",
  Example: "例",
  About: "概要",
  Accessibility: "アクセシビリティ",
  Anatomy: "構造",
  Changelog: "変更履歴",
  Composition: "合成",
  Distribution: "配布",
  "Open Code": "オープンなコード",
  "Beautiful Defaults": "整った初期スタイル",
  "AI-Ready": "AI に向いた設計",
  Features: "機能",
  Form: "フォーム",
  Variants: "バリアント",
  Variant: "バリアント",
  Vertical: "垂直",
  Horizontal: "水平",
  Group: "グループ",
  Groups: "グループ",
  "RTL Support": "右から左への対応",
  Props: "プロパティ",
  Prop: "プロパティ",
  Type: "型",
  Types: "種類",
  Description: "説明",
  "Install the following dependencies:": "次の依存関係をインストールします。",
  "Copy and paste the following code into your project.":
    "次のコードをプロジェクトにコピーします。",
  "Update the import paths to match your project setup.":
    "プロジェクトの構成に合わせてインポートパスを変更します。",
  "Run the following command:": "次のコマンドを実行します。",
  "Add the `TooltipProvider` to the root of your app.":
    "アプリのルートに `TooltipProvider` を追加します。",
  "Install the required shadcn/ui dependencies:":
    "shadcn/ui に必要な依存関係をインストールします。",
  "Run the migrate command": "移行コマンドを実行します",
  "To enable RTL support in shadcn/ui, see the [RTL configuration guide](/docs/rtl).":
    "右から左のレイアウトを有効にするには、[RTL の設定ガイド](/docs/rtl)を見てください。",
  "Use the `size` prop to change the size of the button.":
    "`size` プロパティでボタンのサイズを変えます。",
  'Remember to add the `data-icon="inline-start"` or `data-icon="inline-end"` attribute to the icon for the correct spacing.':
    '間隔を正しくするには、アイコンに `data-icon="inline-start"` または `data-icon="inline-end"` を付けます。',
  "Use the `rounded-full` class to make the button rounded.":
    "`rounded-full` クラスでボタンを丸くします。",
  'Render a `<Spinner />` component inside the button to show a loading state. Remember to add the `data-icon="inline-start"` or `data-icon="inline-end"` attribute to the spinner for the correct spacing.':
    '読み込み中を示すには、ボタンの中に `<Spinner />` を置きます。間隔を正しくするには `data-icon="inline-start"` または `data-icon="inline-end"` を付けます。',
  "To create a button group, use the `ButtonGroup` component. See the [Button Group](/docs/components/base/button-group) documentation for more details.":
    "ボタングループには `ButtonGroup` を使います。詳しくは[ボタングループ](/docs/components/button-group)を見てください。",
  "You can use the `buttonVariants` helper to make a link look like a button.":
    "`buttonVariants` を使うと、リンクをボタンのように見せられます。",
  '**Do not use `<Button render={<a />} nativeButton={false} />` for links.** The Base UI `Button` component always applies `role="button"`, which overrides the semantic link role on `<a>` elements. Use `buttonVariants` with a plain `<a>` tag instead.':
    '**リンクに `<Button render={<a />} nativeButton={false} />` は使わないでください。** Base UI の `Button` は常に `role="button"` を付けるため、`<a>` のリンクとしての意味が上書きされます。通常の `<a>` に `buttonVariants` を使ってください。',
  "The `Button` component is a wrapper around the `button` element that adds a variety of styles and functionality.":
    "`Button` は `button` 要素を包み、スタイルと振る舞いを加えるコンポーネントです。",
  "Tailwind v4 [switched](https://tailwindcss.com/docs/upgrade-guide#buttons-use-the-default-cursor) from `cursor: pointer` to `cursor: default` for the button component.":
    "Tailwind v4 はボタンのカーソルを `cursor: pointer` から `cursor: default` に[変更しました](https://tailwindcss.com/docs/upgrade-guide#buttons-use-the-default-cursor)。",
  "If you want to keep the `cursor: pointer` behavior, add the following code to your CSS file:":
    "`cursor: pointer` を残すには、次のコードを CSS に追加します。",
  "You can also enable this during project setup with `npx shadcn@latest init --pointer`.":
    "プロジェクト作成時に `npx shadcn@latest init --pointer` で有効にすることもできます。",
  "**This is not a component library. It is how you build your component library.**":
    "**これは既製のコンポーネントライブラリではありません。自分のコンポーネントライブラリを作る方法です。**",
  "You know how most traditional component libraries work: you install a package from NPM, import the components, and use them in your app.":
    "従来のコンポーネントライブラリは、NPM からパッケージを入れ、コンポーネントをインポートしてアプリで使います。",
  "This approach works well until you need to customize a component to fit your design system or require one that isn’t included in the library. **Often, you end up wrapping library components, writing workarounds to override styles, or mixing components from different libraries with incompatible APIs.**":
    "デザインシステムに合わせて直したくなったり、ライブラリにない部品が必要になったりするまでは、この方法で足ります。**その後は、ラップしたり、スタイルを上書きする回避策を書いたり、API の合わない部品を混ぜたりしがちです。**",
  "This is what shadcn/ui aims to solve. It is built around the following principles:":
    "shadcn/ui が解こうとしているのはこの問題です。次の原則で作られています。",
  "**Open Code:** The top layer of your component code is open for modification.":
    "**オープンなコード：** いちばん手前のコンポーネントコードは、そのまま変更できます。",
  "**Composition:** Every component uses a common, composable interface, making them predictable.":
    "**合成：** すべてのコンポーネントが共通の組み合わせ可能なインターフェースを使うため、挙動が予測できます。",
  "**Distribution:** A flat-file schema and command-line tool make it easy to distribute components.":
    "**配布：** フラットなファイルのスキーマとコマンドラインで、コンポーネントを配布できます。",
  "**Beautiful Defaults:** Carefully chosen default styles, so you get great design out-of-the-box.":
    "**整った初期スタイル：** 初期スタイルが選ばれているので、そのままで整って見えます。",
  "**AI-Ready:** Open code for LLMs to read, understand, and improve.":
    "**AI に向いた設計：** コードが開かれているので、モデルが読んで理解し、改善できます。",
  "shadcn/ui hands you the actual component code. You have full control to customize and extend the components to your needs. This means:":
    "shadcn/ui はコンポーネントの実コードを渡します。必要に応じて変更し、広げられます。つまり：",
  "**Full Transparency:** You see exactly how each component is built.":
    "**中身が見える：** 各コンポーネントがどう作られているか、そのまま読めます。",
  "**Easy Customization:** Modify any part of a component to fit your design and functionality requirements.":
    "**変更しやすい：** デザインや機能に合わせて、どの部分も直せます。",
  "**AI Integration:** Access to the code makes it straightforward for LLMs to read, understand, and even improve your components.":
    "**AI との接続：** コードに触れるので、モデルが読んで理解し、コンポーネントを改善しやすくなります。",
  "_In a typical library, if you need to change a button’s behavior, you have to override styles or wrap the component. With shadcn/ui, you simply edit the button code directly._":
    "_通常のライブラリでは、ボタンの挙動を変えるのにスタイルの上書きやラップが必要です。shadcn/ui では、ボタンのコードを直接編集します。_",
  "How do I pull upstream updates in an Open Code approach?":
    "コードを開いたまま、上流の更新をどう取り込めばよいですか？",
  "shadcn/ui follows a headless component architecture. This means the core of your app can receive fixes by updating your dependencies, for instance, @base-ui/react or input-otp.":
    "shadcn/ui はヘッドレスな構成です。アプリの中核は、@base-ui/react や input-otp などの依存関係を更新すれば修正を受け取れます。",
  "The topmost layer, i.e., the one closest to your design system, is not coupled with the implementation of the library. It stays open for modification.":
    "いちばん上、デザインシステムに近い層は、ライブラリの実装に縛られません。変更できるままです。",
  "Every component in shadcn/ui shares a common, composable interface. **If a component does not exist, we bring it in, make it composable, and adjust its style to match and work with the rest of the design system.**":
    "shadcn/ui のコンポーネントは、共通の組み合わせ可能なインターフェースを使います。**存在しないコンポーネントは取り込み、組み合わせ可能にして、デザインシステムの残りと合うようにスタイルを調整します。**",
  "_A shared, composable interface means it's predictable for both your team and LLMs. You are not learning different APIs for every new component. Even for third-party ones._":
    "_共通のインターフェースは、チームにもモデルにも予測可能です。新しいコンポーネントごとに別の API を覚える必要はありません。サードパーティでも同じです。_",
  "shadcn/ui is also a code distribution system. It defines a schema for components and a CLI to distribute them.":
    "shadcn/ui はコードを配布する仕組みでもあります。コンポーネントのスキーマと、配布するための CLI を定義します。",
  "**Schema:** A flat-file structure that defines the components, their dependencies, and properties.":
    "**スキーマ：** コンポーネント、依存関係、プロパティをフラットなファイルで表します。",
  "**CLI:** A command-line tool to distribute and install components across projects with cross-framework support.":
    "**CLI：** フレームワークをまたいで、プロジェクトへコンポーネントを配布・インストールするコマンドです。",
  "_You can use the schema to distribute your components to other projects or have AI generate completely new components based on existing schema._":
    "_このスキーマでコンポーネントを他のプロジェクトへ配布したり、既存のスキーマから AI に新しいコンポーネントを作らせたりできます。_",
  "shadcn/ui comes with a large collection of components that have carefully chosen default styles. They are designed to look good on their own and to work well together as a consistent system:":
    "shadcn/ui には、初期スタイルを選んであるコンポーネントが揃っています。単体でも、組み合わせても、一つのシステムとして揃って見えます。",
  "**Good Out-of-the-Box:** Your UI has a clean and minimal look without extra work.":
    "**すぐに使える：** 追加の作業なしで、整理された控えめな見た目になります。",
  "**Unified Design:** Components naturally fit with one another. Each component is built to match the others, keeping your UI consistent.":
    "**統一されたデザイン：** コンポーネントは互いに合います。それぞれが他と揃うように作られ、UI の一貫性を保ちます。",
  "**Easily Customizable:** If you want to change something, it's simple to override and extend the defaults.":
    "**変更しやすい：** 変えたいときは、初期スタイルの上書きと拡張が簡単です。",
  "The design of shadcn/ui makes it easy for AI tools to work with your code. Its open code and consistent API allow AI models to read, understand, and even generate new components.":
    "shadcn/ui の設計は、AI ツールがコードを扱いやすくします。開かれたコードと一貫した API により、モデルは読んで理解し、新しいコンポーネントも作れます。",
  "_An AI model can learn how your components work and suggest improvements or even create new components that integrate with your existing design._":
    "_モデルはコンポーネントの動きを学び、改善を提案したり、今のデザインに合う新しいコンポーネントを作ったりできます。_",
  "**Recommended for new projects:** Use [shadcn/create](/create) to build your preset visually and generate the right setup command for your framework.":
    "**新しいプロジェクトでは：** [shadcn/create](/create) でプリセットを視覚的に作り、フレームワークに合ったセットアップコマンドを生成してください。",
  "Choose the setup that matches your starting point.":
    "今の状態に合うセットアップを選んでください。",
  "Use shadcn/create": "shadcn/create を使う",
  "Use the CLI": "CLI を使う",
  "Existing Project": "既存のプロジェクト",
  "Build your preset visually, preview your choices, and generate a framework-specific setup command.":
    "プリセットを視覚的に作り、選択をプレビューし、フレームワーク別のセットアップコマンドを生成します。",
  "Open shadcn/create": "shadcn/create を開く",
  "Available for Next.js, Vite, Laravel, React Router, Astro, and TanStack Start.":
    "Next.js、Vite、Laravel、React Router、Astro、TanStack Start に対応しています。",
  "Use the CLI to scaffold a new project directly from the terminal:":
    "CLI で、ターミナルから新しいプロジェクトを作ります。",
  "Supported templates: `next`, `vite`, `start`, `react-router`, and `astro`.":
    "対応テンプレート：`next`、`vite`、`start`、`react-router`、`astro`。",
  "For Laravel, create the app first with `laravel new`, then run `npx shadcn@latest init`.":
    "Laravel では、先に `laravel new` でアプリを作り、その後 `npx shadcn@latest init` を実行します。",
  "Each framework guide includes an `Existing Project` section with the manual setup steps for that framework.":
    "各フレームワークのガイドには、そのフレームワークの手動セットアップを書いた「既存のプロジェクト」の節があります。",
  "Pick your framework below and follow that path.":
    "下からフレームワークを選び、その手順に従ってください。",
  "Choose Your Framework": "フレームワークを選ぶ",
  "For Laravel, start with `laravel new` before using `shadcn/create` or `shadcn init`.":
    "Laravel では、`shadcn/create` や `shadcn init` の前に `laravel new` から始めてください。",
  "Build Your Preset": "プリセットを作る",
  "Open [shadcn/create](/create?template=vite) and build your preset visually. Choose your style, colors, fonts, icons, and more.":
    "[shadcn/create](/create?template=vite) を開き、プリセットを視覚的に作ります。スタイル、色、フォント、アイコンなどを選べます。",
  "Create Project": "プロジェクトを作る",
  "Click `Create Project`, choose your package manager, and copy the generated command.":
    "`Create Project` をクリックし、パッケージマネージャーを選んで、生成されたコマンドをコピーします。",
  "The generated command will look similar to this:":
    "生成されるコマンドは次のような形です。",
  "The exact command will include your selected options such as `--base`, `--monorepo`, or `--rtl`.":
    "実際のコマンドには、`--base`、`--monorepo`、`--rtl` など選んだオプションが含まれます。",
  "Add Components": "コンポーネントを追加する",
  "Add the `Card` component to your project:":
    "`Card` コンポーネントをプロジェクトに追加します。",
  "If you created a monorepo, run the command from `apps/web` or specify the workspace from the repo root:":
    "monorepo の場合は `apps/web` で実行するか、リポジトリのルートからワークスペースを指定します。",
  "The command above will add the `Card` component to your project. You can then import it like this:":
    "上のコマンドで `Card` がプロジェクトに追加されます。次のようにインポートできます。",
  "If you created a monorepo, update `apps/web/src/App.tsx` and import from `@workspace/ui/components/card` instead.":
    "monorepo の場合は `apps/web/src/App.tsx` を変更し、`@workspace/ui/components/card` からインポートします。",
  "Run the `init` command to scaffold a new Vite project. Follow the prompts to configure your project: base, preset, monorepo, and more.":
    "`init` を実行して新しい Vite プロジェクトを作ります。プロンプトに従い、base、プリセット、monorepo などを設定します。",
  "**For a monorepo project, use `--monorepo` flag:**":
    "**monorepo では `--monorepo` フラグを使います。**",
  "If you need a new Vite project, create one first and select the **React + TypeScript** template. Otherwise, skip this step.":
    "Vite プロジェクトがまだなければ、先に作り、**React + TypeScript** テンプレートを選びます。すでにある場合はこの手順を飛ばします。",
  "Add Tailwind CSS": "Tailwind CSS を追加する",
  "If your project already has Tailwind CSS configured, skip this step.":
    "すでに Tailwind CSS を設定している場合は、この手順を飛ばします。",
  "Replace everything in `src/index.css` with the following:":
    "`src/index.css` の内容を次で置き換えます。",
  "Edit tsconfig.json file": "tsconfig.json を編集する",
  "If your project already has the `@/*` alias configured, skip this step.":
    "`@/*` エイリアスがすでにある場合は、この手順を飛ばします。",
  "Vite splits TypeScript configuration across multiple files. Add the `baseUrl` and `paths` properties to the `compilerOptions` section of `tsconfig.json` and `tsconfig.app.json`:":
    "Vite は TypeScript の設定を複数ファイルに分けます。`tsconfig.json` と `tsconfig.app.json` の `compilerOptions` に `baseUrl` と `paths` を追加します。",
  "Edit tsconfig.app.json file": "tsconfig.app.json を編集する",
  "Add the same alias to `tsconfig.app.json` so your editor can resolve imports:":
    "エディタがインポートを解決できるよう、同じエイリアスを `tsconfig.app.json` にも追加します。",
  "Update vite.config.ts": "vite.config.ts を更新する",
  "Install `@types/node` and update `vite.config.ts` so Vite can resolve the `@` alias:":
    "`@types/node` をインストールし、`vite.config.ts` を更新して、Vite が `@` エイリアスを解決できるようにします。",
  "Run the CLI": "CLI を実行する",
  "Run the `shadcn` init command to set up shadcn/ui in your project:":
    "`shadcn` init を実行して、プロジェクトに shadcn/ui を設定します。",
  "You can now start adding components to your project.":
    "これでコンポーネントをプロジェクトに追加できます。",
  "The command above will add the `Button` component to your project. You can then import it like this:":
    "上のコマンドで `Button` がプロジェクトに追加されます。次のようにインポートできます。",
  "Create a theme provider": "テーマプロバイダーを作る",
  "With Form": "フォームと一緒に",
  Validation: "検証",
  "Validation and Errors": "検証とエラー",
  "Default value": "既定値",
  "Every data table or datagrid I've created has been unique. They all behave differently, have specific sorting and filtering requirements, and work with different data sources.":
    "これまでに作ったデータテーブルは、どれもそれぞれ違います。動作も、並べ替えや絞り込みの条件も、データソースも異なります。",
  "It doesn't make sense to combine all of these variations into a single component. If we do that, we'll lose the flexibility that [headless UI](https://tanstack.com/table/latest/docs/overview#what-is-headless-ui) provides.":
    "こうした違いを一つのコンポーネントにまとめても意味がありません。そうすると [headless UI](https://tanstack.com/table/latest/docs/overview#what-is-headless-ui) の柔軟さが失われます。",
  "So instead of a data-table component, I thought it would be more helpful to provide a guide on how to build your own.":
    "そのため data-table コンポーネントは用意せず、自分で作る手順を説明します。",
  "We'll start with the basic `<Table />` component and build a complex data table from scratch.":
    "基本の `<Table />` から始めて、複雑なデータテーブルを一から作ります。",
  "**Tip:** If you find yourself using the same table in multiple places in your app, you can always extract it into a reusable component.":
    "**ヒント：** アプリの複数箇所で同じテーブルを使うなら、再利用できるコンポーネントに切り出せます。",
  "Table of Contents": "目次",
  "This guide will show you how to use [TanStack Table](https://tanstack.com/table) and the `<Table />` component to build your own custom data table. We'll cover the following topics:":
    "このガイドでは、[TanStack Table](https://tanstack.com/table) と `<Table />` を使って独自のデータテーブルを作る方法を説明します。次の内容を扱います。",
  "[Set up Table Features](#set-up-table-features)":
    "[テーブル機能を設定する](#set-up-table-features)",
  "[Basic Table](#basic-table)": "[基本のテーブル](#basic-table)",
  "[Row Actions](#row-actions)": "[行の操作](#row-actions)",
  "[Pagination](#pagination)": "[ページネーション](#pagination)",
  "[Sorting](#sorting)": "[並べ替え](#sorting)",
  "[Filtering](#filtering)": "[絞り込み](#filtering)",
  "[Visibility](#visibility)": "[列の表示](#visibility)",
  "[Row Selection](#row-selection)": "[行の選択](#row-selection)",
  "[Reusable Components](#reusable-components)":
    "[再利用できるコンポーネント](#reusable-components)",
  "Add the `<Table />` component to your project:":
    "`<Table />` コンポーネントをプロジェクトに追加します。",
  "Add the `@tanstack/react-table` dependency. This guide uses **TanStack Table v9**:":
    "`@tanstack/react-table` を追加します。このガイドでは **TanStack Table v9** を使います。",
  Prerequisites: "準備",
  "We are going to build a table to show recent payments. Here's what our data looks like:":
    "最近の支払いを表示するテーブルを作ります。データは次のとおりです。",
  "Project Structure": "プロジェクト構成",
  "Start by creating the following file structure:":
    "まず次のファイル構成を作ります。",
  "I'm using a Next.js example here but this works for any other React framework.":
    "ここでは Next.js の例を使いますが、他の React フレームワークでも同じです。",
  "`columns.tsx` (client component) will contain our column definitions.":
    "`columns.tsx`（クライアントコンポーネント）に列定義を書きます。",
  "`data-table-features.ts` will contain the shared `features` object that tells TanStack Table which behavior to enable.":
    "`data-table-features.ts` には共有の `features` オブジェクトを置き、TanStack Table で有効にする機能を指定します。",
  "`data-table.tsx` (client component) will contain our `<DataTable />` component.":
    "`data-table.tsx`（クライアントコンポーネント）に `<DataTable />` を置きます。",
  "`page.tsx` (server component) is where we'll fetch data and render our table.":
    "`page.tsx`（サーバーコンポーネント）でデータを取得し、テーブルを描画します。",
  "Set up Table Features": "テーブル機能を設定する",
  "TanStack Table v9 is feature-based: you opt into the behavior you want — sorting, filtering, pagination, and so on — by declaring it with `tableFeatures()`. Anything you don't list is tree-shaken out of your bundle. That includes the built-in filter and sort functions: register the ones your columns rely on under `filterFns` and `sortFns` (our email filter uses `includesString`, and string columns sort with `text` / `alphanumeric`).":
    "TanStack Table v9 は機能単位です。並べ替え、絞り込み、ページネーションなどの動作は `tableFeatures()` で宣言したものだけが有効になります。宣言していない機能はバンドルから除かれます。組み込みのフィルター関数とソート関数も同様で、列が依存するものを `filterFns` と `sortFns` に登録します（このメールフィルターは `includesString`、文字列列は `text` / `alphanumeric` で並べ替えます）。",
  "**Note:** The core row model is always included, so you never register it yourself. Row models for optional features are created with `create*RowModel()` and registered on the features object — there are no more `get*RowModel` table options.":
    "**注：** コアの行モデルは常に含まれるため、自分で登録する必要はありません。任意機能の行モデルは `create*RowModel()` で作り、features オブジェクトに登録します。`get*RowModel` というテーブルオプションはもうありません。",
  "Basic Table": "基本のテーブル",
  "Let's start by building a basic table.": "まず基本のテーブルから作ります。",
  "Column Definitions": "列定義",
  "First, we'll define our columns.": "まず列を定義します。",
  "**Note:** Columns are where you define the core of what your table will look like. They define the data that will be displayed, how it will be formatted, sorted and filtered.":
    "**注：** 列はテーブルの見た目の中心です。表示するデータと、その書式、並べ替え、絞り込みをここで決めます。",
  "`<DataTable />` component": "`<DataTable />` コンポーネント",
  "Next, we'll create a `<DataTable />` component to render our table.":
    "次に、テーブルを描画する `<DataTable />` コンポーネントを作ります。",
  "**Tip**: If you find yourself using `<DataTable />` in multiple places, this is the component you could make reusable by extracting it to `components/ui/data-table.tsx`.":
    "**ヒント：** `<DataTable />` を複数の場所で使うなら、`components/ui/data-table.tsx` に切り出して再利用できます。",
  "**`<table.FlexRender />` vs `flexRender`:** This guide uses v9's `<table.FlexRender header={header} />` and `<table.FlexRender cell={cell} />` component, available right on the table instance — no extra import needed. The classic `flexRender(component, context)` helper from v8 still works too, if you prefer the function form (or need to render outside the component that owns `table`, where you can also import the standalone `<FlexRender />`).":
    "**`<table.FlexRender />` と `flexRender`：** このガイドでは v9 の `<table.FlexRender header={header} />` と `<table.FlexRender cell={cell} />` を使います。これらは table インスタンス上にあり、追加の import は不要です。v8 の `flexRender(component, context)` も引き続き使えます。関数形式が好みの場合や、`table` を持つコンポーネントの外で描画する場合に向いています（そのときは単体の `<FlexRender />` を import できます）。",
  "Render the table": "テーブルを描画する",
  "Finally, we'll render our table in our page component.":
    "最後に、ページコンポーネントでテーブルを描画します。",
  "Cell Formatting": "セルの書式",
  "Let's format the amount cell to display the dollar amount. We'll also align the cell to the right.":
    "金額のセルをドル表示にし、右揃えにします。",
  "Update columns definition": "列定義を更新する",
  "Update the `header` and `cell` definitions for amount as follows:":
    "金額列の `header` と `cell` を次のように更新します。",
  "You can use the same approach to format other cells and headers.":
    "他のセルやヘッダーも同じ方法で書式を整えられます。",
  "Row Actions": "行の操作",
  "Let's add row actions to our table. We'll use a `<DropdownMenu />` component for this.":
    "テーブルに行の操作を追加します。ここでは `<DropdownMenu />` を使います。",
  "Update our columns definition to add a new `actions` column. The `actions` cell returns a `<DropdownMenu />` component.":
    "列定義に `actions` 列を追加します。`actions` のセルは `<DropdownMenu />` を返します。",
  "You can access the row data using `row.original` in the `cell` function. Use this to handle actions for your row eg. use the `id` to make a DELETE call to your API.":
    "`cell` 関数では `row.original` で行データにアクセスできます。これを使って行の操作を扱います。例えば `id` で API に DELETE リクエストを送れます。",
  Pagination: "ページネーション",
  "Next, we'll add pagination to our table.":
    "次に、テーブルへページネーションを追加します。",
  "Pagination is already enabled": "ページネーションは有効になっている",
  "Because our features object includes `rowPaginationFeature` and `createPaginatedRowModel()`, the table automatically paginates rows into pages of 10 — there's nothing to add to `useTable`. See the [pagination docs](https://tanstack.com/table/latest/docs/framework/react/guide/pagination) for more information on customizing page size and implementing manual pagination.":
    "features オブジェクトに `rowPaginationFeature` と `createPaginatedRowModel()` が含まれているため、行は自動的に 10 件ずつのページに分かれます。`useTable` に追加するものはありません。ページサイズの変更や手動ページネーションは[ページネーションのドキュメント](https://tanstack.com/table/latest/docs/framework/react/guide/pagination)を参照してください。",
  "Add pagination controls": "ページ操作を追加する",
  "We can add pagination controls to our table using the `<Button />` component and the `table.previousPage()`, `table.nextPage()` API methods.":
    "`<Button />` と `table.previousPage()`、`table.nextPage()` を使って、テーブルにページ操作を追加できます。",
  "See [Reusable Components](#reusable-components) section for a more advanced pagination component.":
    "より詳しいページネーションコンポーネントは[再利用できるコンポーネント](#reusable-components)を見てください。",
  Sorting: "並べ替え",
  "Let's make the email column sortable.":
    "メール列を並べ替えられるようにします。",
  "The `rowSortingFeature` and sorted row model are already registered in our features object, so all that's left is wiring up the sorting state.":
    "`rowSortingFeature` とソート済み行モデルは features に登録済みなので、あとは並べ替えの状態をつなぐだけです。",
  "Update `<DataTable>`": "`<DataTable>` を更新する",
  "Make header cell sortable": "ヘッダーを並べ替え可能にする",
  "We can now update the `email` header cell to add sorting controls.":
    "`email` のヘッダーを更新して、並べ替え操作を追加できます。",
  "This will automatically sort the table (asc and desc) when the user toggles on the header cell.":
    "ヘッダーを切り替えると、テーブルは昇順と降順で自動的に並べ替えられます。",
  Filtering: "絞り込み",
  "Let's add a search input to filter emails in our table.":
    "検索入力を追加して、テーブル内のメールを絞り込みます。",
  "The `columnFilteringFeature` and filtered row model are already part of our features object, so we only need to wire up the filter state and render an input.":
    "`columnFilteringFeature` と絞り込み後の行モデルは features に含まれているので、フィルターの状態をつなぎ、入力欄を描画するだけで十分です。",
  "Filtering is now enabled for the `email` column. You can add filters to other columns as well. See the [filtering docs](https://tanstack.com/table/latest/docs/framework/react/guide/column-filtering) for more information on customizing filters.":
    "`email` 列の絞り込みが有効になりました。他の列にも同様に追加できます。フィルターのカスタマイズは[絞り込みのドキュメント](https://tanstack.com/table/latest/docs/framework/react/guide/column-filtering)を参照してください。",
  Visibility: "列の表示",
  "Adding column visibility is fairly simple using `@tanstack/react-table` visibility API.":
    "`@tanstack/react-table` の表示 API を使えば、列の表示切り替えは簡単に追加できます。",
  "This adds a dropdown menu that you can use to toggle column visibility.":
    "これで、列の表示を切り替えるドロップダウンメニューが追加されます。",
  "Row Selection": "行の選択",
  "Next, we're going to add row selection to our table.":
    "次に、テーブルへ行の選択を追加します。",
  "Update column definitions": "列定義を更新する",
  "This adds a checkbox to each row and a checkbox in the header to select all rows.":
    "各行にチェックボックスが付き、ヘッダーにはすべての行を選択するチェックボックスが付きます。",
  "Show selected rows": "選択した行を表示する",
  "You can show the number of selected rows using the `table.getFilteredSelectedRowModel()` API.":
    "`table.getFilteredSelectedRowModel()` で、選択中の行数を表示できます。",
  "Reusable Components": "再利用できるコンポーネント",
  "Here are some components you can use to build your data tables. This is from the [Tasks](/examples/tasks) demo, which shares its features object (and the matching `TasksTableFeatures` type) across every component via a `data-table-features.ts` module — the same pattern we set up in [Set up Table Features](#set-up-table-features).":
    "データテーブルを作るときに使えるコンポーネントです。[Tasks](/examples/tasks) のデモから取ったもので、`data-table-features.ts` を通じて features オブジェクトと対応する `TasksTableFeatures` 型を各コンポーネントで共有しています。[テーブル機能を設定する](#set-up-table-features) で用意したのと同じ形です。",
  "Column header": "列ヘッダー",
  "Make any column header sortable and hideable.":
    "任意の列ヘッダーを並べ替え可能、かつ非表示可能にします。",
  "Add pagination controls to your table including page size and selection count.":
    "ページサイズと選択件数を含むページ操作をテーブルに追加します。",
  "Column toggle": "列の表示切り替え",
  "A component to toggle column visibility.":
    "列の表示を切り替えるコンポーネントです。",
  "Use the following composition to build a `Dialog`:":
    "次の構成で `Dialog` を組み立てます。",
  "Custom Close Button": "独自の閉じるボタン",
  "Replace the default close control with your own button.":
    "既定の閉じる操作を、自分のボタンに置き換えます。",
  "No Close Button": "閉じるボタンなし",
  "Use `showCloseButton={false}` to hide the close button.":
    "`showCloseButton={false}` で閉じるボタンを隠します。",
  "Sticky Footer": "固定フッター",
  "Keep actions visible while the content scrolls.":
    "内容がスクロールしても、操作は表示されたままにします。",
  "Scrollable Content": "スクロールできる内容",
  "Long content can scroll while the header stays in view.":
    "内容が長いときはスクロールでき、ヘッダーは表示されたままです。",
  "See the [Base UI](https://base-ui.com/react/components/dialog#api-reference) documentation for more information.":
    "詳しくは [Base UI](https://base-ui.com/react/components/dialog#api-reference) のドキュメントを参照してください。",
  "The `DirectionProvider` component is used to set the text direction (`ltr` or `rtl`) for your application. This is essential for supporting right-to-left languages like Arabic, Hebrew, and Persian.":
    "`DirectionProvider` は、アプリの文字方向（`ltr` または `rtl`）を設定します。アラビア語、ヘブライ語、ペルシア語のような右から左へ書く言語で必要です。",
  "Here's a preview of the component in RTL mode. Use the language selector to switch the language. To see more examples, look for the RTL section on components pages.":
    "これは右から左のモードでのプレビューです。言語セレクターで言語を切り替えられます。他の例は、各コンポーネントページの RTL の節にあります。",
  "The `useDirection` hook is used to get the current direction of the application.":
    "`useDirection` は、アプリの現在の文字方向を取得します。",
  Field: "フィールド",
  "Use `Field`, `FieldLabel`, and `FieldDescription` to create an input with a label and description.":
    "`Field`、`FieldLabel`、`FieldDescription` で、ラベルと説明のある入力欄を作ります。",
  "Field Group": "フィールドグループ",
  "Use `FieldGroup` to show multiple `Field` blocks and to build forms.":
    "`FieldGroup` で複数の `Field` を並べ、フォームを作ります。",
  "Use the `disabled` prop to disable the input. To style the disabled state, add the `data-disabled` attribute to the `Field` component.":
    "`disabled` で入力を無効にします。無効状態の見た目は、`Field` に `data-disabled` を付けて整えます。",
  "Use the `aria-invalid` prop to mark the input as invalid. To style the invalid state, add the `data-invalid` attribute to the `Field` component.":
    "`aria-invalid` で入力を無効値として示します。その見た目は、`Field` に `data-invalid` を付けて整えます。",
  File: "ファイル",
  'Use the `type="file"` prop to create a file input.':
    "`type` を `file` にして、ファイル選択にします。",
  Inline: "インライン",
  'Use `Field` with `orientation="horizontal"` to create an inline input. Pair with `Button` to create a search input with a button.':
    "`Field` の `orientation` を `horizontal` にすると、横並びの入力になります。`Button` と組み合わせると、ボタン付きの検索入力になります。",
  Grid: "グリッド",
  "Use a grid layout to place multiple inputs side by side.":
    "グリッドで複数の入力欄を横に並べます。",
  Required: "必須",
  "Use the `required` attribute to indicate required inputs.":
    "`required` で必須の入力であることを示します。",
  Badge: "バッジ",
  "Use `Badge` in the label to highlight a recommended field.":
    "ラベルに `Badge` を置き、おすすめのフィールドを示します。",
  "To add icons, text, or buttons inside an input, use the `InputGroup` component. See the [Input Group](/docs/components/input-group) component for more examples.":
    "入力欄の中にアイコン、テキスト、ボタンを置くには `InputGroup` を使います。他の例は[入力グループ](/docs/components/input-group)を参照してください。",
  "To add buttons to an input, use the `ButtonGroup` component. See the [Button Group](/docs/components/button-group) component for more examples.":
    "入力欄にボタンを足すには `ButtonGroup` を使います。他の例は[ボタングループ](/docs/components/button-group)を参照してください。",
  "A full form example with multiple inputs, a select, and a button.":
    "複数の入力、セレクト、ボタンを含むフォームの例です。",
  "[Use shadcn/create — Build your preset visually and generate a setup command.](#use-create)":
    "[shadcn/create を使う — プリセットを視覚的に作り、セットアップコマンドを生成します。](#use-create)",
  "[Use the CLI — Scaffold a supported template directly from the terminal.](#use-cli)":
    "[CLI を使う — 対応テンプレートをターミナルから直接作ります。](#use-cli)",
  "[Existing Project — Add shadcn/ui to an app you already created.](#existing-project)":
    "[既存プロジェクト — すでに作ったアプリへ shadcn/ui を追加します。](#existing-project)",
  "[Open shadcn/create](/create)": "[shadcn/create を開く](/create)",
  "[Manual](/docs/installation/manual)":
    "[手動インストール](/docs/installation/manual)",
  "[Use shadcn/create — Build your preset and generate a Vite project command.](#scaffold-with-create)":
    "[shadcn/create を使う — プリセットを作り、Vite プロジェクトのコマンドを生成します。](#scaffold-with-create)",
  "[Use the CLI — Scaffold a new Vite project directly from the terminal.](#scaffold-with-cli)":
    "[CLI を使う — 新しい Vite プロジェクトをターミナルから直接作ります。](#scaffold-with-cli)",
  "[Existing Project — Configure shadcn/ui manually in an existing Vite project.](#existing-vite-project)":
    "[既存プロジェクト — 既存の Vite プロジェクトに shadcn/ui を手動で設定します。](#existing-vite-project)",
  "[Open shadcn/create](/create?template=vite)":
    "[shadcn/create を開く](/create?template=vite)",
  "Wrap your root layout": "ルートレイアウトを包む",
  "Add the `ThemeProvider` to your root layout.":
    "ルートレイアウトに `ThemeProvider` を追加します。",
  "Add a mode toggle": "モード切り替えを追加する",
  "Place a mode toggle on your site to toggle between light and dark mode.":
    "サイトに切り替えを置き、ライトモードとダークモードを変更できるようにします。",
  "For form fields, use the [Field](/docs/components/base/field) component which includes built-in label, description, and error handling.":
    "フォームのフィールドには [Field](/docs/components/field) を使います。ラベル、説明、エラー処理が含まれています。",
  "Label in Field": "フィールド内のラベル",
  "For form fields, use the [Field](/docs/components/base/field) component which includes built-in `FieldLabel`, `FieldDescription`, and `FieldError` components.":
    "フォームのフィールドには [Field](/docs/components/field) を使います。`FieldLabel`、`FieldDescription`、`FieldError` が含まれています。",
  "See the [Base UI Label](https://base-ui.com/react/components/label#api-reference) documentation for more information.":
    "詳しくは [Base UI Label](https://base-ui.com/react/components/label#api-reference) のドキュメントを参照してください。",
  "For a styled select component, see the [Select](/docs/components/select) component.":
    "スタイル付きのセレクトには [Select](/docs/components/select) を使います。",
  "Use the following composition to build a `NavigationMenu`:":
    "次の構成で `NavigationMenu` を組み立てます。",
  "Link Component": "リンクコンポーネント",
  "Use the `render` prop to compose a custom link component such as Next.js `Link`.":
    "`render` で、Next.js の `Link` のような独自リンクを組み合わせます。",
  "See the [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu#api-reference) documentation for more information.":
    "詳しくは [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu#api-reference) のドキュメントを参照してください。",
  "Use the following composition to build a `Popover`:":
    "次の構成で `Popover` を組み立てます。",
  "A simple popover with a header, title, and description.":
    "ヘッダー、タイトル、説明のある簡単なポップオーバーです。",
  Align: "配置",
  "Use the `align` prop on `PopoverContent` to control the horizontal alignment.":
    "`PopoverContent` の `align` で水平方向の配置を決めます。",
  "A popover with form fields inside.":
    "中にフォームフィールドがあるポップオーバーです。",
  "See the [Base UI Popover](https://base-ui.com/react/components/popover#api-reference) documentation.":
    "[Base UI Popover](https://base-ui.com/react/components/popover#api-reference) のドキュメントを参照してください。",
  "With label and value": "ラベルと値",
  "Use `ProgressLabel` and `ProgressValue` to add a label and value display.":
    "`ProgressLabel` と `ProgressValue` でラベルと値を表示します。",
  Label: "ラベル",
  "A progress bar that can be controlled by a slider.":
    "スライダーで操作できるプログレスバーです。",
  "See the [Base UI Progress](https://base-ui.com/react/components/progress#api-reference) documentation.":
    "[Base UI Progress](https://base-ui.com/react/components/progress#api-reference) のドキュメントを参照してください。",
  "Use the following composition to build a `ScrollArea`:":
    "次の構成で `ScrollArea` を組み立てます。",
  'Use `ScrollBar` with `orientation="horizontal"` for horizontal scrolling.':
    "`ScrollBar` の `orientation` を `horizontal` にすると、横方向にスクロールできます。",
  "See the [Base UI Scroll Area](https://base-ui.com/react/components/scroll-area#api-reference) documentation.":
    "[Base UI Scroll Area](https://base-ui.com/react/components/scroll-area#api-reference) のドキュメントを参照してください。",
  "Use the following composition to build a `Select`:":
    "次の構成で `Select` を組み立てます。",
  "Align Item With Trigger": "トリガーと項目を揃える",
  "Use `alignItemWithTrigger` on `SelectContent` to control whether the selected item aligns with the trigger. When `true` (default), the popup positions so the selected item appears over the trigger. When `false`, the popup aligns to the trigger edge.":
    "`SelectContent` の `alignItemWithTrigger` で、選択中の項目をトリガーに揃えるかを決めます。`true`（既定）では、選択中の項目がトリガーの上に来るようにポップアップが配置されます。`false` では、ポップアップはトリガーの端に揃います。",
  "Use `SelectGroup`, `SelectLabel`, and `SelectSeparator` to organize items.":
    "`SelectGroup`、`SelectLabel`、`SelectSeparator` で項目を整理します。",
  Scrollable: "スクロール",
  "A select with many items that scrolls.":
    "項目が多く、スクロールするセレクトです。",
  "Add the `data-invalid` attribute to the `Field` component and the `aria-invalid` attribute to the `SelectTrigger` component to show an error state.":
    "`Field` に `data-invalid` を、`SelectTrigger` に `aria-invalid` を付けると、エラー状態を表示できます。",
  "See the [Base UI Select](https://base-ui.com/react/components/select#api-reference) documentation.":
    "[Base UI Select](https://base-ui.com/react/components/select#api-reference) のドキュメントを参照してください。",
  'Use `orientation="vertical"` for a vertical separator.':
    "`orientation` を `vertical` にすると、垂直の区切り線になります。",
  Menu: "メニュー",
  "Vertical separators between menu items with descriptions.":
    "説明付きのメニュー項目の間に、垂直の区切り線を置きます。",
  List: "リスト",
  "Horizontal separators between list items.":
    "リスト項目の間に、水平の区切り線を置きます。",
  "See the [Base UI Separator](https://base-ui.com/react/components/separator#api-reference) documentation.":
    "[Base UI Separator](https://base-ui.com/react/components/separator#api-reference) のドキュメントを参照してください。",
  "Use the following composition to build a `Sheet`:":
    "次の構成で `Sheet` を組み立てます。",
  Side: "表示位置",
  "Use the `side` prop on `SheetContent` to set the edge of the screen where the sheet appears. Values are `top`, `right`, `bottom`, or `left`.":
    "`SheetContent` の `side` で、シートが出る画面の端を指定します。値は `top`、`right`、`bottom`、`left` です。",
  "Use `showCloseButton={false}` on `SheetContent` to hide the close button.":
    "`SheetContent` に `showCloseButton={false}` を指定すると、閉じるボタンを隠せます。",
  "See the [Base UI Dialog](https://base-ui.com/react/components/dialog#api-reference) documentation.":
    "[Base UI Dialog](https://base-ui.com/react/components/dialog#api-reference) のドキュメントを参照してください。",
  Avatar: "アバター",
  Card: "カード",
  Text: "テキスト",
  Table: "テーブル",
  "Use the following composition to build a `Table`:":
    "次の構成で `Table` を組み立てます。",
  Footer: "フッター",
  "Use the `<TableFooter />` component to add a footer to the table.":
    "`<TableFooter />` でテーブルにフッターを追加します。",
  Actions: "操作",
  "A table showing actions for each row using a `<DropdownMenu />` component.":
    "各行の操作を `<DropdownMenu />` で表示するテーブルです。",
  "You can use the `<Table />` component to build more complex data tables. Combine it with [@tanstack/react-table](https://tanstack.com/table/latest) to create tables with sorting, filtering and pagination.":
    "`<Table />` で、より複雑なデータテーブルを作れます。[@tanstack/react-table](https://tanstack.com/table/latest) と組み合わせると、並べ替え、絞り込み、ページネーションができます。",
  "See the [Data Table](/docs/components/data-table) documentation for more information.":
    "詳しくは[データテーブル](/docs/components/data-table)を参照してください。",
  "You can also see an example of a data table in the [Tasks](/examples/tasks) demo.":
    "[Tasks](/examples/tasks) のデモにもデータテーブルの例があります。",
  "Use the following composition to build `Tabs`:":
    "次の構成で `Tabs` を組み立てます。",
  Line: "ライン",
  'Use the `variant="line"` prop on `TabsList` for a line style.':
    "`TabsList` の `variant` を `line` にすると、ラインスタイルになります。",
  'Use `orientation="vertical"` for vertical tabs.':
    "`orientation` を `vertical` にすると、縦方向のタブになります。",
  "See the [Base UI Tabs](https://base-ui.com/react/components/tabs#api-reference) documentation.":
    "[Base UI Tabs](https://base-ui.com/react/components/tabs#api-reference) のドキュメントを参照してください。",
  "Use `Field`, `FieldLabel`, and `FieldDescription` to create a textarea with a label and description.":
    "`Field`、`FieldLabel`、`FieldDescription` で、ラベルと説明のあるテキストエリアを作ります。",
  "Use the `disabled` prop to disable the textarea. To style the disabled state, add the `data-disabled` attribute to the `Field` component.":
    "`disabled` でテキストエリアを無効にします。無効状態の見た目は、`Field` に `data-disabled` を付けて整えます。",
  "Use the `aria-invalid` prop to mark the textarea as invalid. To style the invalid state, add the `data-invalid` attribute to the `Field` component.":
    "`aria-invalid` でテキストエリアを無効値として示します。その見た目は、`Field` に `data-invalid` を付けて整えます。",
  Button: "ボタン",
  "Pair with `Button` to create a textarea with a submit button.":
    "`Button` と組み合わせて、送信ボタン付きのテキストエリアにします。",
  'Use `variant="outline"` for an outline style.':
    "`variant` を `outline` にすると、アウトラインスタイルになります。",
  "With Text": "テキスト付き",
  "Use the `size` prop to change the size of the toggle.":
    "`size` でトグルの大きさを変えます。",
  "See the [Base UI Toggle](https://base-ui.com/react/components/toggle#api-reference) documentation.":
    "[Base UI Toggle](https://base-ui.com/react/components/toggle#api-reference) のドキュメントを参照してください。",
  "Use the following composition to build a `Tooltip`:":
    "次の構成で `Tooltip` を組み立てます。",
  "Use the `side` prop to change the position of the tooltip.":
    "`side` でツールチップの位置を変えます。",
  "With Keyboard Shortcut": "キーボードショートカット付き",
  "Disabled Button": "無効なボタン",
  "Show a tooltip on a disabled button by wrapping it with a span.":
    "無効なボタンを `span` で包むと、その上にツールチップを表示できます。",
  "See the [Base UI Tooltip](https://base-ui.com/react/components/tooltip#api-reference) documentation.":
    "[Base UI Tooltip](https://base-ui.com/react/components/tooltip#api-reference) のドキュメントを参照してください。",
  Square: "正方形",
  "A square aspect ratio component using the `ratio={1 / 1}` prop. This is useful for displaying images in a square format.":
    "`ratio={1 / 1}` の正方形です。正方形の画像を表示するのに向いています。",
  Portrait: "縦長",
  "A portrait aspect ratio component using the `ratio={9 / 16}` prop. This is useful for displaying images in a portrait format.":
    "`ratio={9 / 16}` の縦長比率です。縦長の画像を表示するのに向いています。",
  "The `AspectRatio` component displays content within a desired ratio.":
    "`AspectRatio` は、指定した比率で内容を表示します。",
  "For more information, see the [Base UI documentation](https://base-ui.com/react/components/aspect-ratio#api-reference).":
    "詳しくは [Base UI のドキュメント](https://base-ui.com/react/components/aspect-ratio#api-reference)を参照してください。",
  "The `<Command />` component uses the [`cmdk`](https://github.com/dip/cmdk) component by [Dip](https://www.dip.org/).":
    "`<Command />` は [Dip](https://www.dip.org/) の [`cmdk`](https://github.com/dip/cmdk) を使います。",
  "Use the following composition to build a `Command`:":
    "次の構成で `Command` を組み立てます。",
  "A simple command menu in a dialog.":
    "ダイアログ内の簡単なコマンドメニューです。",
  Shortcuts: "ショートカット",
  "A command menu with groups, icons and separators.":
    "グループ、アイコン、区切り線のあるコマンドメニューです。",
  "Scrollable command menu with multiple items.":
    "項目が多く、スクロールできるコマンドメニューです。",
  "See the [cmdk](https://github.com/dip/cmdk) documentation for more information.":
    "詳しくは [cmdk](https://github.com/dip/cmdk) のドキュメントを参照してください。",
  "Use the following composition to build a `HoverCard`:":
    "次の構成で `HoverCard` を組み立てます。",
  "Trigger Delays": "表示までの待ち時間",
  "Use `delay` and `closeDelay` on the trigger to control when the card opens and closes.":
    "トリガーの `delay` と `closeDelay` で、カードが開くタイミングと閉じるタイミングを決めます。",
  Positioning: "配置",
  "Use the `side` and `align` props on `HoverCardContent` to control placement.":
    "`HoverCardContent` の `side` と `align` で位置を決めます。",
  Sides: "各方向",
  "See the [Base UI](https://base-ui.com/react/components/hover-card#api-reference) documentation for more information.":
    "詳しくは [Base UI](https://base-ui.com/react/components/hover-card#api-reference) のドキュメントを参照してください。",
  Range: "範囲",
  "Use an array with two values for a range slider.":
    "値を二つ持つ配列で、範囲スライダーにします。",
  "Multiple Thumbs": "複数のつまみ",
  "Use an array with multiple values for multiple thumbs.":
    "複数の値を持つ配列で、つまみを複数にします。",
  'Use `orientation="vertical"` for a vertical slider.':
    "`orientation` を `vertical` にすると、垂直のスライダーになります。",
  "Use the `disabled` prop to disable the slider.":
    "`disabled` でスライダーを無効にします。",
  "See the [Base UI Slider](https://base-ui.com/react/components/slider#api-reference) documentation.":
    "[Base UI Slider](https://base-ui.com/react/components/slider#api-reference) のドキュメントを参照してください。",
  Customization: "カスタマイズ",
  "You can replace the default spinner icon with any other icon by editing the `Spinner` component.":
    "`Spinner` を編集すれば、既定のアイコンを別のアイコンに置き換えられます。",
  "Use the `size-*` utility class to change the size of the spinner.":
    "`size-*` ユーティリティでスピナーの大きさを変えます。",
  'Add a spinner to a button to indicate a loading state. Place the `<Spinner />` before the label with `data-icon="inline-start"` for a start position, or after the label with `data-icon="inline-end"` for an end position.':
    'ボタンにスピナーを置いて読み込み中を示します。ラベルの前に置くときは `data-icon="inline-start"`、後ろに置くときは `data-icon="inline-end"` を付けます。',
  'Add a spinner to a badge to indicate a loading state. Place the `<Spinner />` before the label with `data-icon="inline-start"` for a start position, or after the label with `data-icon="inline-end"` for an end position.':
    'バッジにスピナーを置いて読み込み中を示します。ラベルの前に置くときは `data-icon="inline-start"`、後ろに置くときは `data-icon="inline-end"` を付けます。',
  Empty: "空の状態",
  "Choice Card": "選択カード",
  "Card-style selection where `FieldLabel` wraps the entire `Field` for a clickable card pattern.":
    "`FieldLabel` で `Field` 全体を包むと、クリックできるカード型の選択肢になります。",
  "Add the `disabled` prop to the `Switch` component to disable the switch. Add the `data-disabled` prop to the `Field` component for styling.":
    "`Switch` に `disabled` を付けると無効になります。見た目は `Field` に `data-disabled` を付けて整えます。",
  "Add the `aria-invalid` prop to the `Switch` component to indicate an invalid state. Add the `data-invalid` prop to the `Field` component for styling.":
    "`Switch` に `aria-invalid` を付けると無効値を示します。見た目は `Field` に `data-invalid` を付けて整えます。",
  "Use the `size` prop to change the size of the switch.":
    "`size` でスイッチの大きさを変えます。",
  "See the [Base UI Switch](https://base-ui.com/react/components/switch#api-reference) documentation.":
    "[Base UI Switch](https://base-ui.com/react/components/switch#api-reference) のドキュメントを参照してください。",
  "Use the following composition to build a `Collapsible`:":
    "次の構成で `Collapsible` を組み立てます。",
  "Controlled State": "制御された状態",
  "Use the `open` and `onOpenChange` props to control the state.":
    "`open` と `onOpenChange` で開閉状態を制御します。",
  "Settings Panel": "設定パネル",
  "Use a trigger button to reveal additional settings.":
    "トリガーボタンで、追加の設定を表示します。",
  "File Tree": "ファイルツリー",
  "Use nested collapsibles to build a file tree. In a conversation, this is the [File Tree](/docs/ai-elements/base/file-tree) pattern.":
    "入れ子の折りたたみでファイルツリーを作ります。会話画面では、これが [File Tree](/docs/ai-elements/base/file-tree) の形です。",
  "See the [Base UI](https://base-ui.com/react/components/collapsible#api-reference) documentation for more information.":
    "詳しくは [Base UI](https://base-ui.com/react/components/collapsible#api-reference) のドキュメントを参照してください。",
  "Use the following composition to build a `Menubar`:":
    "次の構成で `Menubar` を組み立てます。",
  Checkbox: "チェックボックス",
  "Use `MenubarCheckboxItem` for toggleable options.":
    "切り替えられる項目には `MenubarCheckboxItem` を使います。",
  Radio: "ラジオ",
  "Use `MenubarRadioGroup` and `MenubarRadioItem` for single-select options.":
    "単一選択には `MenubarRadioGroup` と `MenubarRadioItem` を使います。",
  Submenu: "サブメニュー",
  "Use `MenubarSub`, `MenubarSubTrigger`, and `MenubarSubContent` for nested menus.":
    "入れ子のメニューには `MenubarSub`、`MenubarSubTrigger`、`MenubarSubContent` を使います。",
  "See the [Base UI Menubar](https://base-ui.com/react/components/menubar#api-reference) documentation.":
    "[Base UI Menubar](https://base-ui.com/react/components/menubar#api-reference) のドキュメントを参照してください。",
  "Use the following composition to build an `Accordion`:":
    "次の構成で `Accordion` を組み立てます。",
  "A basic accordion that shows one item at a time. The first item is open by default.":
    "一度に一つだけ開く基本のアコーディオンです。最初の項目が既定で開いています。",
  Multiple: "複数",
  "Use the `multiple` prop to allow multiple items to be open at the same time.":
    "`multiple` を指定すると、複数の項目を同時に開けます。",
  "Use the `disabled` prop on `AccordionItem` to disable individual items.":
    "`AccordionItem` の `disabled` で、個別の項目を無効にします。",
  Borders: "境界線",
  "Add `border` to the `Accordion` and `border-b last:border-b-0` to the `AccordionItem` to add borders to the items.":
    "`Accordion` に `border` を、`AccordionItem` に `border-b last:border-b-0` を付けると、項目に境界線が付きます。",
  "Wrap the `Accordion` in a `Card` component.":
    "`Accordion` を `Card` で包みます。",
  "See the [Base UI](https://base-ui.com/react/components/accordion#api-reference) documentation for more information.":
    "詳しくは [Base UI](https://base-ui.com/react/components/accordion#api-reference) のドキュメントを参照してください。",
  "Use the `variant` prop to change the variant of the badge.":
    "`variant` でバッジの種類を変えます。",
  'You can render an icon inside the badge. Use `data-icon="inline-start"` to render the icon on the left and `data-icon="inline-end"` to render the icon on the right.':
    'バッジの中にアイコンを置けます。左は `data-icon="inline-start"`、右は `data-icon="inline-end"` です。',
  "With Spinner": "スピナー付き",
  'You can render a spinner inside the badge. Remember to add the `data-icon="inline-start"` or `data-icon="inline-end"` prop to the spinner.':
    'バッジの中にスピナーを置けます。スピナーには `data-icon="inline-start"` または `data-icon="inline-end"` を付けてください。',
  "Use the `render` prop to render a link as a badge.":
    "`render` で、リンクをバッジとして描画します。",
  "Custom Colors": "独自の色",
  "You can customize the colors of a badge by adding custom classes such as `bg-green-50 dark:bg-green-800` to the `Badge` component.":
    "`Badge` に `bg-green-50 dark:bg-green-800` のようなクラスを足して、色を変えられます。",
  "The `Badge` component displays a badge or a component that looks like a badge.":
    "`Badge` はバッジ、またはバッジのように見えるコンポーネントを表示します。",
  "Checked State": "チェック状態",
  "Use `defaultChecked` for uncontrolled checkboxes, or `checked` and `onCheckedChange` to control the state.":
    "非制御なら `defaultChecked` を使います。状態を制御するなら `checked` と `onCheckedChange` を使います。",
  "Invalid State": "無効な状態",
  "Set `aria-invalid` on the checkbox and `data-invalid` on the field wrapper to show the invalid styles.":
    "チェックボックスに `aria-invalid` を、フィールドの外側に `data-invalid` を付けると、無効時の見た目になります。",
  "Pair the checkbox with `Field` and `FieldLabel` for proper layout and labeling.":
    "チェックボックスを `Field` と `FieldLabel` と組み合わせると、配置とラベルが揃います。",
  "Use `FieldContent` and `FieldDescription` for helper text.":
    "補足文には `FieldContent` と `FieldDescription` を使います。",
  "Use the `disabled` prop to prevent interaction and add the `data-disabled` attribute to the `<Field>` component for disabled styles.":
    "`disabled` で操作を止め、`<Field>` に `data-disabled` を付けると無効時の見た目になります。",
  "Use multiple fields to create a checkbox list.":
    "フィールドを複数使って、チェックボックスの一覧を作ります。",
  "See the [Base UI](https://base-ui.com/react/components/checkbox#api-reference) documentation for more information.":
    "詳しくは [Base UI](https://base-ui.com/react/components/checkbox#api-reference) のドキュメントを参照してください。",
  "Use the following composition to build `Kbd` and `KbdGroup`:":
    "次の構成で `Kbd` と `KbdGroup` を組み立てます。",
  "Use the `KbdGroup` component to group keyboard keys together.":
    "`KbdGroup` でキーボードのキーをまとめます。",
  "Use the `Kbd` component inside a `Button` component to display a keyboard key inside a button.":
    "`Button` の中に `Kbd` を置くと、ボタン内にキーを表示できます。",
  Tooltip: "ツールチップ",
  "You can use the `Kbd` component inside a `Tooltip` component to display a tooltip with a keyboard key.":
    "`Tooltip` の中に `Kbd` を置くと、キー付きのツールチップを表示できます。",
  "You can use the `Kbd` component inside a `InputGroupAddon` component to display a keyboard key inside an input group.":
    "`InputGroupAddon` の中に `Kbd` を置くと、入力グループ内にキーを表示できます。",
  "Use the `Kbd` component to display a keyboard key.":
    "`Kbd` でキーボードのキーを表示します。",
  "Use the `KbdGroup` component to group `Kbd` components together.":
    "`KbdGroup` で複数の `Kbd` をまとめます。",
  "Use the following composition to build a `RadioGroup`:":
    "次の構成で `RadioGroup` を組み立てます。",
  "Radio group items with a description using the `Field` component.":
    "`Field` を使って、説明付きのラジオ項目を作ります。",
  "Use `FieldLabel` to wrap the entire `Field` for a clickable card-style selection.":
    "`FieldLabel` で `Field` 全体を包むと、クリックできるカード型の選択になります。",
  Fieldset: "フィールドセット",
  "Use `FieldSet` and `FieldLegend` to group radio items with a label and description.":
    "`FieldSet` と `FieldLegend` で、ラベルと説明付きのラジオ項目をまとめます。",
  "Use the `disabled` prop on `RadioGroup` to disable all items.":
    "`RadioGroup` の `disabled` ですべての項目を無効にします。",
  "Use `aria-invalid` on `RadioGroupItem` and `data-invalid` on `Field` to show validation errors.":
    "`RadioGroupItem` に `aria-invalid` を、`Field` に `data-invalid` を付けると、検証エラーを表示できます。",
  "See the [Base UI Radio Group](https://base-ui.com/react/components/radio-group#api-reference) documentation.":
    "[Base UI Radio Group](https://base-ui.com/react/components/radio-group#api-reference) のドキュメントを参照してください。",
  "Add the Toaster component.": "Toaster コンポーネントを追加します。",
  "Install the following dependency:": "次の依存関係をインストールします。",
  "Set the `type` option to render a status icon. The built-in renderer recognizes `success`, `info`, `warning`, `error`, and `loading`.":
    "`type` で状態アイコンを表示します。組み込みの描画は `success`、`info`、`warning`、`error`、`loading` を認識します。",
  Action: "操作",
  "Pass button props with `actionProps` to render an action.":
    "`actionProps` にボタンの props を渡して、操作を描画します。",
  Promise: "非同期の結果",
  "Use `toast.promise` to update one toast as an asynchronous task moves through loading, success, and error states.":
    "`toast.promise` を使うと、非同期処理の読み込み、成功、エラーに合わせて一つのトーストを更新できます。",
  "See the [Base UI Toast documentation](https://base-ui.com/react/components/toast) for details about manager options, stacking, swipe dismissal, and the primitive API.":
    "マネージャーのオプション、積み重ね、スワイプでの閉じ方、プリミティブ API は [Base UI Toast のドキュメント](https://base-ui.com/react/components/toast)を参照してください。",
  "We do not ship any typography styles by default. This page is an example of how you can use utility classes to style your text.":
    "タイポグラフィのスタイルは既定では含まれません。このページは、ユーティリティクラスで文字を整える例です。",
  blockquote: "引用",
  table: "テーブル",
  list: "リスト",
  "Inline code": "インラインコード",
  Lead: "リード",
  Large: "大",
  Small: "小",
  Muted: "控えめ",
  "The `Resizable` component is built on top of [react-resizable-panels](https://github.com/bvaughn/react-resizable-panels) by [bvaughn](https://github.com/bvaughn).":
    "`Resizable` は [bvaughn](https://github.com/bvaughn) の [react-resizable-panels](https://github.com/bvaughn/react-resizable-panels) の上に作られています。",
  "Use the following composition to build a `ResizablePanelGroup`:":
    "次の構成で `ResizablePanelGroup` を組み立てます。",
  'Use `orientation="vertical"` for vertical resizing.':
    "`orientation` を `vertical` にすると、垂直方向にサイズを変えられます。",
  Handle: "ハンドル",
  "Use the `withHandle` prop on `ResizableHandle` to show a visible handle.":
    "`ResizableHandle` の `withHandle` で、見えるハンドルを表示します。",
  "See the [react-resizable-panels](https://github.com/bvaughn/react-resizable-panels/tree/main/packages/react-resizable-panels) documentation.":
    "[react-resizable-panels](https://github.com/bvaughn/react-resizable-panels/tree/main/packages/react-resizable-panels) のドキュメントを参照してください。",
  "2025-02-02 `react-resizable-panels` v4":
    "2025-02-02 `react-resizable-panels` v4",
  "Updated to `react-resizable-panels` v4. See the [v4.0.0 release notes](https://github.com/bvaughn/react-resizable-panels/releases/tag/4.0.0) for full details.":
    "`react-resizable-panels` v4 に更新しました。詳細は [v4.0.0 のリリースノート](https://github.com/bvaughn/react-resizable-panels/releases/tag/4.0.0)を参照してください。",
  "If you're using `react-resizable-panels` primitives directly, note the following changes:":
    "`react-resizable-panels` のプリミティブを直接使っている場合は、次の変更に注意してください。",
  "The shadcn/ui wrapper components (`ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle`) remain unchanged.":
    "shadcn/ui のラッパー（`ResizablePanelGroup`、`ResizablePanel`、`ResizableHandle`）に変更はありません。",
  "Use the following composition to build a `ToggleGroup`:":
    "次の構成で `ToggleGroup` を組み立てます。",
  "Use the `size` prop to change the size of the toggle group.":
    "`size` でトグルグループの大きさを変えます。",
  Spacing: "間隔",
  "Use `spacing` to add spacing between toggle group items.":
    "`spacing` でトグルグループの項目の間に間隔を入れます。",
  'Use `orientation="vertical"` for vertical toggle groups.':
    "`orientation` を `vertical` にすると、垂直のトグルグループになります。",
  "A custom toggle group example.": "カスタムのトグルグループの例です。",
  "See the [Base UI Toggle Group](https://base-ui.com/react/components/toggle-group#api-reference) documentation.":
    "[Base UI Toggle Group](https://base-ui.com/react/components/toggle-group#api-reference) のドキュメントを参照してください。",
  "2026-05-17 Default Spacing": "2026-05-17 既定の間隔",
  "Changed the default `spacing` from `0` to `2` so toggle groups render with space between items by default. Use `spacing={0}` for connected items.":
    "既定の `spacing` を `0` から `2` に変更し、項目の間に空間ができるようにしました。つなげて表示する場合は `spacing={0}` を使います。",
  "Use the following composition to build a `Pagination`:":
    "次の構成で `Pagination` を組み立てます。",
  Simple: "シンプル",
  "A simple pagination with only page numbers.":
    "ページ番号だけのシンプルなページネーションです。",
  "Icons Only": "アイコンのみ",
  "Use just the previous and next buttons without page numbers. This is useful for data tables with a rows per page selector.":
    "ページ番号なしで、前へ・次へだけを使います。ページあたりの行数を選ぶデータテーブルに向いています。",
  "By default the `<PaginationLink />` component will render an `<a />` tag.":
    "既定では `<PaginationLink />` は `<a />` を描画します。",
  "To use the Next.js `<Link />` component, make the following updates to `pagination.tsx`.":
    "Next.js の `<Link />` を使うには、`pagination.tsx` を次のように更新します。",
  "**Note:** We are making updates to the cli to automatically do this for you.":
    "**注：** この処理は CLI が自動で行うよう更新中です。",
  "If you're upgrading from a previous version of the `Pagination` component, you'll need to apply the following updates to add the `text` prop:":
    "以前の `Pagination` から更新する場合は、次の変更で `text` プロパティを追加してください。",
  "Update `PaginationPrevious`.": "`PaginationPrevious` を更新します。",
  "Update `PaginationNext`.": "`PaginationNext` を更新します。",
  "Use the following composition to build an `AlertDialog`:":
    "次の構成で `AlertDialog` を組み立てます。",
  "A basic alert dialog with a title, description, and cancel and continue buttons.":
    "タイトル、説明、キャンセルと続行のボタンがある基本の警告ダイアログです。",
  Media: "メディア",
  'Use the `size="sm"` prop to make the alert dialog smaller.':
    '`size="sm"` で警告ダイアログを小さくします。',
  "Use the `AlertDialogMedia` component to add a media element such as an icon or image to the alert dialog.":
    "`AlertDialogMedia` で、アイコンや画像などのメディアを警告ダイアログに追加します。",
  "Small with Media": "小サイズとメディア",
  'Use the `size="sm"` prop to make the alert dialog smaller and the `AlertDialogMedia` component to add a media element such as an icon or image to the alert dialog.':
    '`size="sm"` で小さくし、`AlertDialogMedia` でアイコンや画像を追加します。',
  "Use the `AlertDialogAction` component to add a destructive action button to the alert dialog.":
    "`AlertDialogAction` で、破壊的な操作ボタンを追加します。",
  size: "サイズ",
  "Use the `size` prop on the `AlertDialogContent` component to control the size of the alert dialog. It accepts the following values:":
    "`AlertDialogContent` の `size` で大きさを指定します。次の値を受け取れます。",
  "For more information about the other components and their props, see the [Base UI documentation](https://base-ui.com/react/components/alert-dialog#api-reference).":
    "他のコンポーネントと props は [Base UI のドキュメント](https://base-ui.com/react/components/alert-dialog#api-reference)を参照してください。",
  "Input OTP is built on top of [input-otp](https://github.com/guilhermerodz/input-otp) by [@guilherme_rodz](https://twitter.com/guilherme_rodz).":
    "Input OTP は [@guilherme_rodz](https://twitter.com/guilherme_rodz) の [input-otp](https://github.com/guilhermerodz/input-otp) の上に作られています。",
  "Use the following composition to build an `InputOTP`:":
    "次の構成で `InputOTP` を組み立てます。",
  Pattern: "パターン",
  "Use the `pattern` prop to define a custom pattern for the OTP input.":
    "`pattern` で OTP 入力の形式を指定します。",
  Separator: "区切り",
  "Use the `<InputOTPSeparator />` component to add a separator between input groups.":
    "`<InputOTPSeparator />` で入力グループの間に区切りを入れます。",
  "Use the `disabled` prop to disable the input.":
    "`disabled` で入力を無効にします。",
  "Use the `value` and `onChange` props to control the input value.":
    "`value` と `onChange` で入力値を制御します。",
  "Use `aria-invalid` on the slots to show an error state.":
    "スロットに `aria-invalid` を付けると、エラー状態を表示できます。",
  "Four Digits": "4桁",
  "A common pattern for PIN codes. This uses the `pattern={REGEXP_ONLY_DIGITS}` prop.":
    "PIN コードでよく使う形です。`pattern={REGEXP_ONLY_DIGITS}` を使います。",
  Alphanumeric: "英数字",
  "Use `REGEXP_ONLY_DIGITS_AND_CHARS` to accept both letters and numbers.":
    "`REGEXP_ONLY_DIGITS_AND_CHARS` で、文字と数字の両方を受け付けます。",
  "See the [input-otp](https://input-otp.rodz.dev) documentation for more information.":
    "詳しくは [input-otp](https://input-otp.rodz.dev) のドキュメントを参照してください。",
  "The Date Picker is built using a composition of the `<Popover />` and the `<Calendar />` components.":
    "日付選択は `<Popover />` と `<Calendar />` を組み合わせて作ります。",
  "See installation instructions for the [Popover](/docs/components/base/popover#installation) and the [Calendar](/docs/components/base/calendar#installation) components.":
    "インストール手順は [Popover](/docs/components/popover#installation) と [Calendar](/docs/components/calendar#installation) を参照してください。",
  "See the [React DayPicker](https://react-day-picker.js.org) documentation for more information.":
    "詳しくは [React DayPicker](https://react-day-picker.js.org) のドキュメントを参照してください。",
  "A date picker is built from `Popover` and `Calendar` (there is no `DatePicker` root component):":
    "日付選択は `Popover` と `Calendar` で作ります（`DatePicker` というルートコンポーネントはありません）。",
  "A basic date picker component.": "基本の日付選択です。",
  "Range Picker": "範囲の選択",
  "A date picker component for selecting a range of dates.":
    "日付の範囲を選ぶ日付選択です。",
  "Date of Birth": "生年月日",
  "A date picker component for selecting a date of birth. This component includes a dropdown caption layout for date and month selection.":
    "生年月日を選ぶ日付選択です。年月をドロップダウンで選べます。",
  Input: "入力",
  "A date picker component with an input field for selecting a date.":
    "日付を入力欄で選ぶ日付選択です。",
  "Time Picker": "時刻の選択",
  "A date picker component with a time input field for selecting a time.":
    "時刻の入力欄がある日付選択です。",
  "Natural Language Picker": "自然言語での選択",
  "This component uses the `chrono-node` library to parse natural language dates.":
    "このコンポーネントは `chrono-node` で自然言語の日付を解釈します。",
  "Use the following composition to build an `Alert`:":
    "次の構成で `Alert` を組み立てます。",
  "A basic alert with an icon, title and description.":
    "アイコン、タイトル、説明のある基本のアラートです。",
  'Use `variant="destructive"` to create a destructive alert.':
    "`variant` を `destructive` にすると、破壊的なアラートになります。",
  "Use `AlertAction` to add a button or other action element to the alert.":
    "`AlertAction` で、ボタンなどの操作をアラートに追加します。",
  "You can customize the alert colors by adding custom classes such as `bg-amber-50 dark:bg-amber-950` to the `Alert` component.":
    "`Alert` に `bg-amber-50 dark:bg-amber-950` のようなクラスを足して、色を変えられます。",
  "The `Alert` component displays a callout for user attention.":
    "`Alert` は、ユーザーに注意を促す呼び出しを表示します。",
  "The `AlertTitle` component displays the title of the alert.":
    "`AlertTitle` はアラートのタイトルを表示します。",
  "The `AlertDescription` component displays the description or content of the alert.":
    "`AlertDescription` はアラートの説明または内容を表示します。",
  "The `AlertAction` component displays an action element (like a button) positioned absolutely in the top-right corner of the alert.":
    "`AlertAction` は、アラートの右上に絶対配置で操作（ボタンなど）を表示します。",
}

for (const page of pageTranslations) {
  for (const [text, [zhText, jaText]] of Object.entries(page)) {
    zh[text] = zhText
    ja[text] = jaText
  }
}

export const translations = {
  zh,
  ja,
  ...extendedLocaleTables,
}

export function hasTranslation(locale: Locale, text: string) {
  if (locale === "en") return true
  const table = translations[locale]
  return table ? Object.hasOwn(table, text) : false
}

export function translate(locale: Locale, text: string) {
  if (locale === "en" || text.length === 0) return text
  const table = translations[locale]
  return table?.[text] ?? text
}
