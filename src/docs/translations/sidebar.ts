import type { PageTranslations } from "./types.ts"

export default {
  "A sidebar that collapses to icons.": [
    "可折叠为图标的侧边栏。",
    "アイコンまで折りたためるサイドバー。",
  ],
  "Sidebars are one of the most complex components to build. They are central to any application and often contain a lot of moving parts.":
    [
      "侧边栏是最难构建的组件之一。它是任何应用的核心，通常包含大量相互关联的部分。",
      "サイドバーは構築が最も難しいコンポーネントの一つです。あらゆるアプリケーションの中心にあり、多くの要素が絡み合っています。",
    ],
  "We now have a solid foundation to build on top of. Composable. Themeable. Customizable.":
    [
      "现在我们有了一个可靠的基础。可组合，可主题化，可定制。",
      "これで、その上に構築できる堅実な土台ができました。組み合わせ可能。テーマ対応。カスタマイズ可能。",
    ],
  "[Browse the Blocks Library](/blocks).": [
    "[浏览 Blocks 库](/blocks)。",
    "[Blocks ライブラリを見る](/blocks)。",
  ],
  "Use the following composition to build a `Sidebar` layout:": [
    "使用以下组合来构建 `Sidebar` 布局：",
    "次の構成で `Sidebar` のレイアウトを作ります。",
  ],
  Structure: ["结构", "構成"],
  "**SidebarProvider** — Handles collapsible state and provides sidebar context to child components.":
    [
      "**SidebarProvider**：处理折叠状态，并向子组件提供侧边栏上下文。",
      "**SidebarProvider**：折りたたみ状態を管理し、子コンポーネントにサイドバーのコンテキストを提供します。",
    ],
  "**Sidebar** — The main collapsible sidebar panel.": [
    "**Sidebar**：主要的可折叠侧边栏面板。",
    "**Sidebar**：メインの折りたたみ可能なサイドバーパネル。",
  ],
  "**SidebarHeader** — Sticky at the top; use for branding, titles, or workspace switchers.":
    [
      "**SidebarHeader**：固定在顶部，用于品牌标识、标题或工作区切换器。",
      "**SidebarHeader**：上部に固定。ブランド、タイトル、ワークスペースの切り替えに使います。",
    ],
  "**SidebarFooter** — Sticky at the bottom; use for user menus, settings, or actions.":
    [
      "**SidebarFooter**：固定在底部，用于用户菜单、设置或操作。",
      "**SidebarFooter**：下部に固定。ユーザーメニュー、設定、操作に使います。",
    ],
  "**SidebarContent** — Scrollable region between the header and footer.": [
    "**SidebarContent**：页眉和页脚之间的可滚动区域。",
    "**SidebarContent**：ヘッダーとフッターの間のスクロール可能な領域。",
  ],
  "**SidebarGroup** — Groups related navigation with optional label, action, and content areas.":
    [
      "**SidebarGroup**：对相关导航分组，可选包含标签、操作和内容区域。",
      "**SidebarGroup**：関連するナビゲーションをまとめます。ラベル、操作、コンテンツ領域は任意です。",
    ],
  "**SidebarMenu** / **SidebarMenuItem** — Menu structure for links, badges, actions, and nested submenus.":
    [
      "**SidebarMenu** / **SidebarMenuItem**：菜单结构，用于链接、徽章、操作和嵌套子菜单。",
      "**SidebarMenu** / **SidebarMenuItem**：リンク、バッジ、操作、入れ子のサブメニューのためのメニュー構造。",
    ],
  "**SidebarRail** — Resize handle for adjusting sidebar width when applicable.":
    [
      "**SidebarRail**：在适用时用于调整侧边栏宽度的拖拽手柄。",
      "**SidebarRail**：必要に応じてサイドバーの幅を調整するためのハンドル。",
    ],
  "**SidebarInset** — Wraps main content when using the `inset` variant.": [
    "**SidebarInset**：使用 `inset` 变体时包裹主内容。",
    "**SidebarInset**：`inset` バリアントを使うときにメインコンテンツを包みます。",
  ],
  "**SidebarTrigger** — Control that toggles the sidebar open or collapsed.": [
    "**SidebarTrigger**：切换侧边栏展开或折叠的控件。",
    "**SidebarTrigger**：サイドバーの開閉を切り替える操作。",
  ],
  "The `SidebarProvider` component is used to provide the sidebar context to the `Sidebar` component. You should always wrap your application in a `SidebarProvider` component.":
    [
      "`SidebarProvider` 组件用于向 `Sidebar` 组件提供侧边栏上下文。应始终用 `SidebarProvider` 组件包裹你的应用。",
      "`SidebarProvider` コンポーネントは、`Sidebar` コンポーネントにサイドバーのコンテキストを提供します。アプリケーションは常に `SidebarProvider` コンポーネントで包んでください。",
    ],
  Name: ["名称", "名前"],
  "Default open state of the sidebar.": [
    "侧边栏的默认展开状态。",
    "サイドバーの既定の開閉状態。",
  ],
  "Open state of the sidebar (controlled).": [
    "侧边栏的展开状态（受控）。",
    "サイドバーの開閉状態（制御）。",
  ],
  "Sets open state of the sidebar (controlled).": [
    "设置侧边栏的展开状态（受控）。",
    "サイドバーの開閉状態を設定（制御）。",
  ],
  Width: ["宽度", "幅"],
  "If you have a single sidebar in your application, you can use the `SIDEBAR_WIDTH` and `SIDEBAR_WIDTH_MOBILE` variables in `sidebar.tsx` to set the width of the sidebar.":
    [
      "如果应用中只有一个侧边栏，可以通过 `sidebar.tsx` 中的 `SIDEBAR_WIDTH` 和 `SIDEBAR_WIDTH_MOBILE` 变量设置侧边栏宽度。",
      "アプリケーションにサイドバーが一つだけなら、`sidebar.tsx` の `SIDEBAR_WIDTH` と `SIDEBAR_WIDTH_MOBILE` 変数でサイドバーの幅を設定できます。",
    ],
  "For multiple sidebars in your application, you can use the `--sidebar-width` and `--sidebar-width-mobile` CSS variables in the `style` prop.":
    [
      "如果应用中有多个侧边栏，可以在 `style` 属性中使用 `--sidebar-width` 和 `--sidebar-width-mobile` CSS 变量。",
      "アプリケーションに複数のサイドバーがある場合は、`style` prop で `--sidebar-width` と `--sidebar-width-mobile` の CSS 変数を使えます。",
    ],
  "Keyboard Shortcut": ["键盘快捷键", "キーボードショートカット"],
  "To trigger the sidebar, you use the `cmd+b` keyboard shortcut on Mac and `ctrl+b` on Windows.":
    [
      "在 Mac 上用 `cmd+b`、在 Windows 上用 `ctrl+b` 快捷键切换侧边栏。",
      "サイドバーの切り替えには、Mac では `cmd+b`、Windows では `ctrl+b` のキーボードショートカットを使います。",
    ],
  "The main `Sidebar` component used to render a collapsible sidebar.": [
    "用于渲染可折叠侧边栏的主 `Sidebar` 组件。",
    "折りたたみ可能なサイドバーを描画するメインの `Sidebar` コンポーネントです。",
  ],
  Property: ["属性", "プロパティ"],
  "`left` or `right`": ["`left` 或 `right`", "`left` または `right`"],
  "The side of the sidebar.": ["侧边栏所在的一侧。", "サイドバーの配置側。"],
  "`sidebar`, `floating`, or `inset`": [
    "`sidebar`、`floating` 或 `inset`",
    "`sidebar`、`floating`、`inset` のいずれか",
  ],
  "The variant of the sidebar.": ["侧边栏的变体。", "サイドバーのバリアント。"],
  "`offcanvas`, `icon`, or `none`": [
    "`offcanvas`、`icon` 或 `none`",
    "`offcanvas`、`icon`、`none` のいずれか",
  ],
  "Collapsible state of the sidebar.": [
    "侧边栏的折叠方式。",
    "サイドバーの折りたたみ方式。",
  ],
  "A collapsible sidebar that slides in from the left or right.": [
    "从左侧或右侧滑入的可折叠侧边栏。",
    "左右からスライドインする折りたたみ可能なサイドバー。",
  ],
  "A non-collapsible sidebar.": [
    "不可折叠的侧边栏。",
    "折りたためないサイドバー。",
  ],
  "**Note:** If you use the `inset` variant, remember to wrap your main content in a `SidebarInset` component.":
    [
      "**注意：** 如果使用 `inset` 变体，记得用 `SidebarInset` 组件包裹主内容。",
      "**注意：** `inset` バリアントを使う場合は、メインコンテンツを `SidebarInset` コンポーネントで包むのを忘れないでください。",
    ],
  useSidebar: ["useSidebar", "useSidebar"],
  "The `useSidebar` hook is used to control the sidebar.": [
    "`useSidebar` hook 用于控制侧边栏。",
    "`useSidebar` フックでサイドバーを制御します。",
  ],
  "`expanded` or `collapsed`": [
    "`expanded` 或 `collapsed`",
    "`expanded` または `collapsed`",
  ],
  "The current state of the sidebar.": [
    "侧边栏的当前状态。",
    "サイドバーの現在の状態。",
  ],
  "Whether the sidebar is open.": [
    "侧边栏是否展开。",
    "サイドバーが開いているかどうか。",
  ],
  "Sets the open state of the sidebar.": [
    "设置侧边栏的展开状态。",
    "サイドバーの開閉状態を設定。",
  ],
  "Whether the sidebar is open on mobile.": [
    "移动端侧边栏是否展开。",
    "モバイルでサイドバーが開いているかどうか。",
  ],
  "Sets the open state of the sidebar on mobile.": [
    "设置移动端侧边栏的展开状态。",
    "モバイルでのサイドバーの開閉状態を設定。",
  ],
  "Whether the sidebar is on mobile.": [
    "当前是否为移动端侧边栏。",
    "サイドバーがモバイル表示かどうか。",
  ],
  "Toggles the sidebar. Desktop and mobile.": [
    "切换侧边栏。适用于桌面端和移动端。",
    "サイドバーを切り替え。デスクトップとモバイルの両方に対応。",
  ],
  "Use the `SidebarHeader` component to add a sticky header to the sidebar.": [
    "用 `SidebarHeader` 组件为侧边栏添加固定页眉。",
    "`SidebarHeader` コンポーネントで、サイドバーに固定ヘッダーを追加します。",
  ],
  "Use the `SidebarFooter` component to add a sticky footer to the sidebar.": [
    "用 `SidebarFooter` 组件为侧边栏添加固定页脚。",
    "`SidebarFooter` コンポーネントで、サイドバーに固定フッターを追加します。",
  ],
  "The `SidebarContent` component is used to wrap the content of the sidebar. This is where you add your `SidebarGroup` components. It is scrollable.":
    [
      "`SidebarContent` 组件用于包裹侧边栏的内容，`SidebarGroup` 组件就放在这里。该区域可滚动。",
      "`SidebarContent` コンポーネントはサイドバーのコンテンツを包みます。`SidebarGroup` コンポーネントはここに追加します。スクロール可能です。",
    ],
  "Use the `SidebarGroup` component to create a section within the sidebar.": [
    "用 `SidebarGroup` 组件在侧边栏中创建一个分区。",
    "`SidebarGroup` コンポーネントで、サイドバー内にセクションを作ります。",
  ],
  "A `SidebarGroup` has a `SidebarGroupLabel`, a `SidebarGroupContent` and an optional `SidebarGroupAction`.":
    [
      "`SidebarGroup` 包含 `SidebarGroupLabel`、`SidebarGroupContent`，以及可选的 `SidebarGroupAction`。",
      "`SidebarGroup` は `SidebarGroupLabel`、`SidebarGroupContent`、任意の `SidebarGroupAction` で構成されます。",
    ],
  "To make a `SidebarGroup` collapsible, wrap it in a `Collapsible`.": [
    "要让 `SidebarGroup` 可折叠，用 `Collapsible` 包裹它。",
    "`SidebarGroup` を折りたたみ可能にするには、`Collapsible` で包みます。",
  ],
  "The `SidebarMenu` component is used for building a menu within a `SidebarGroup`.":
    [
      "`SidebarMenu` 组件用于在 `SidebarGroup` 中构建菜单。",
      "`SidebarMenu` コンポーネントは、`SidebarGroup` 内にメニューを作るために使います。",
    ],
  "The `SidebarMenuButton` component is used to render a menu button within a `SidebarMenuItem`.":
    [
      "`SidebarMenuButton` 组件用于在 `SidebarMenuItem` 中渲染菜单按钮。",
      "`SidebarMenuButton` コンポーネントは、`SidebarMenuItem` 内にメニューボタンを描画します。",
    ],
  "By default, the `SidebarMenuButton` renders a button but you can use the `render` prop to render a different component such as a `Link` or an `a` tag.":
    [
      "默认情况下，`SidebarMenuButton` 渲染为按钮，但你可以用 `render` 属性渲染其他组件，例如 `Link` 或 `a` 标签。",
      "`SidebarMenuButton` は既定でボタンを描画しますが、`render` prop で `Link` や `a` タグなど別のコンポーネントを描画できます。",
    ],
  "Use the `isActive` prop to mark a menu item as active.": [
    "用 `isActive` 属性将菜单项标记为激活状态。",
    "`isActive` prop で、メニュー項目をアクティブとして示します。",
  ],
  "The `SidebarMenuAction` component is used to render a menu action within a `SidebarMenuItem`.":
    [
      "`SidebarMenuAction` 组件用于在 `SidebarMenuItem` 中渲染菜单操作。",
      "`SidebarMenuAction` コンポーネントは、`SidebarMenuItem` 内にメニューの操作を描画します。",
    ],
  "The `SidebarMenuSub` component is used to render a submenu within a `SidebarMenu`.":
    [
      "`SidebarMenuSub` 组件用于在 `SidebarMenu` 中渲染子菜单。",
      "`SidebarMenuSub` コンポーネントは、`SidebarMenu` 内にサブメニューを描画します。",
    ],
  "The `SidebarMenuBadge` component is used to render a badge within a `SidebarMenuItem`.":
    [
      "`SidebarMenuBadge` 组件用于在 `SidebarMenuItem` 中渲染徽章。",
      "`SidebarMenuBadge` コンポーネントは、`SidebarMenuItem` 内にバッジを描画します。",
    ],
  "The `SidebarMenuSkeleton` component is used to render a skeleton for a `SidebarMenu`.":
    [
      "`SidebarMenuSkeleton` 组件用于为 `SidebarMenu` 渲染骨架屏。",
      "`SidebarMenuSkeleton` コンポーネントは、`SidebarMenu` のスケルトンを描画します。",
    ],
  "Use the `SidebarTrigger` component to render a button that toggles the sidebar.":
    [
      "用 `SidebarTrigger` 组件渲染一个切换侧边栏的按钮。",
      "`SidebarTrigger` コンポーネントで、サイドバーを切り替えるボタンを描画します。",
    ],
  "The `SidebarRail` component is used to render a rail within a `Sidebar`. This rail can be used to toggle the sidebar.":
    [
      "`SidebarRail` 组件用于在 `Sidebar` 中渲染一条边栏轨道，可用于切换侧边栏。",
      "`SidebarRail` コンポーネントは、`Sidebar` 内にレールを描画します。このレールでサイドバーを切り替えられます。",
    ],
  "Controlled Sidebar": ["受控侧边栏", "制御されたサイドバー"],
  "Use the `open` and `onOpenChange` props to control the sidebar.": [
    "用 `open` 和 `onOpenChange` 属性控制侧边栏。",
    "`open` と `onOpenChange` の props でサイドバーを制御します。",
  ],
  Theming: ["主题", "テーマ"],
  "We use the following CSS variables to theme the sidebar.": [
    "我们使用以下 CSS 变量为侧边栏设置主题。",
    "サイドバーのテーマには次の CSS 変数を使います。",
  ],
  Styling: ["样式", "スタイル"],
  "Here are some tips for styling the sidebar based on different states.": [
    "以下是根据不同状态为侧边栏设置样式的一些技巧。",
    "状態に応じてサイドバーをスタイリングするためのヒントを紹介します。",
  ],
  "View RTL Sidebar <ExternalLinkIcon />": [
    "查看 RTL 侧边栏 <ExternalLinkIcon />",
    "RTL サイドバーを見る <ExternalLinkIcon />",
  ],
  "If you're upgrading from a previous version of the `Sidebar` component, you'll need to apply the following updates to add RTL support:":
    [
      "如果你从旧版本的 `Sidebar` 组件升级，需要进行以下更新以添加 RTL 支持：",
      "以前のバージョンの `Sidebar` コンポーネントからアップグレードする場合、RTL 対応のために次の更新を適用する必要があります。",
    ],
  "Add `dir` prop to Sidebar component.": [
    "为 Sidebar 组件添加 `dir` 属性。",
    "Sidebar コンポーネントに `dir` prop を追加します。",
  ],
  "Add `dir` to the destructured props and pass it to `SheetContent` for mobile:":
    [
      "把 `dir` 加入解构的 props，并在移动端传给 `SheetContent`：",
      "分割代入する props に `dir` を追加し、モバイル用に `SheetContent` へ渡します。",
    ],
  "Then pass it to `SheetContent` in the mobile view:": [
    "然后在移动端视图中把它传给 `SheetContent`：",
    "次に、モバイル表示で `SheetContent` に渡します。",
  ],
  "Add `data-side` attribute to sidebar container.": [
    "为侧边栏容器添加 `data-side` 属性。",
    "サイドバーのコンテナに `data-side` 属性を追加します。",
  ],
  "Add `data-side={side}` to the sidebar container element:": [
    "在侧边栏容器元素上添加 `data-side={side}`：",
    "サイドバーのコンテナ要素に `data-side={side}` を追加します。",
  ],
  "Update sidebar container positioning classes.": [
    "更新侧边栏容器的定位类名。",
    "サイドバーのコンテナの配置クラスを更新します。",
  ],
  "Replace JavaScript ternary conditional classes with CSS data attribute selectors:":
    [
      "用 CSS data 属性选择器替换 JavaScript 三元条件类名：",
      "JavaScript の三項演算子による条件付きクラスを、CSS の data 属性セレクターに置き換えます。",
    ],
  "Update SidebarRail positioning classes.": [
    "更新 SidebarRail 的定位类名。",
    "SidebarRail の配置クラスを更新します。",
  ],
  "Update the `SidebarRail` component to use physical positioning for the rail:":
    [
      "更新 `SidebarRail` 组件，让轨道使用物理方向定位：",
      "`SidebarRail` コンポーネントを更新し、レールに物理的な配置を使います。",
    ],
  "Add RTL flip to SidebarTrigger icon.": [
    "为 SidebarTrigger 图标添加 RTL 翻转。",
    "SidebarTrigger のアイコンに RTL 用の反転を追加します。",
  ],
  'Add `className="rtl:rotate-180"` to the icon in `SidebarTrigger` to flip it in RTL mode:':
    [
      '给 `SidebarTrigger` 中的图标添加 `className="rtl:rotate-180"`，使其在 RTL 模式下翻转：',
      '`SidebarTrigger` 内のアイコンに `className="rtl:rotate-180"` を追加し、RTL モードで反転させます。',
    ],
  "After applying these changes, you can use the `dir` prop to set the direction:":
    [
      "完成这些修改后，可以用 `dir` 属性设置方向：",
      "これらの変更を適用したら、`dir` prop で方向を設定できます。",
    ],
  "The sidebar will correctly position itself and handle interactions in both LTR and RTL layouts.":
    [
      "侧边栏会在 LTR 和 RTL 布局中正确定位并处理交互。",
      "サイドバーは LTR と RTL のどちらのレイアウトでも正しく配置され、操作も適切に処理されます。",
    ],
} satisfies PageTranslations
