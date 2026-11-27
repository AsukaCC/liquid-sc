import type { PageTranslations } from "./types.ts"

export default {
  "Use the following composition to build a `Breadcrumb`:": [
    "用以下结构组合出 `Breadcrumb`：",
    "次の構成で `Breadcrumb` を組み立てます。",
  ],
  "A basic breadcrumb with a home link and a components link.": [
    "包含首页链接和组件链接的基础面包屑。",
    "ホームへのリンクとコンポーネントへのリンクを含む基本的なパンくずリスト。",
  ],
  "Custom separator": ["自定义分隔符", "カスタム区切り"],
  "Use a custom component as `children` for `<BreadcrumbSeparator />` to create a custom separator.":
    [
      "把自定义组件作为 `<BreadcrumbSeparator />` 的 `children`，即可创建自定义分隔符。",
      "`<BreadcrumbSeparator />` の `children` にカスタムコンポーネントを渡すと、独自の区切りを作れます。",
    ],
  Dropdown: ["下拉菜单", "ドロップダウン"],
  "You can compose `<BreadcrumbItem />` with a `<DropdownMenu />` to create a dropdown in the breadcrumb.":
    [
      "可以把 `<BreadcrumbItem />` 与 `<DropdownMenu />` 组合，在面包屑中加入下拉菜单。",
      "`<BreadcrumbItem />` と `<DropdownMenu />` を組み合わせると、パンくずリスト内にドロップダウンを作れます。",
    ],
  Collapsed: ["折叠", "折りたたみ"],
  "We provide a `<BreadcrumbEllipsis />` component to show a collapsed state when the breadcrumb is too long.":
    [
      "面包屑过长时，可用 `<BreadcrumbEllipsis />` 组件显示折叠状态。",
      "パンくずリストが長すぎる場合は、`<BreadcrumbEllipsis />` コンポーネントで折りたたんだ状態を表示できます。",
    ],
  "Link component": ["链接组件", "リンクコンポーネント"],
  "To use a custom link component from your routing library, you can use the `render` prop on `<BreadcrumbLink />`.":
    [
      "要使用路由库提供的自定义链接组件，可以在 `<BreadcrumbLink />` 上使用 `render` 属性。",
      "ルーティングライブラリのカスタムリンクコンポーネントを使うには、`<BreadcrumbLink />` の `render` プロパティを使います。",
    ],
  "The `Breadcrumb` component is the root navigation element that wraps all breadcrumb components.":
    [
      "`Breadcrumb` 组件是根导航元素，包裹所有面包屑组件。",
      "`Breadcrumb` コンポーネントは、すべてのパンくずコンポーネントを囲むルートのナビゲーション要素です。",
    ],
  "The `BreadcrumbList` component displays the ordered list of breadcrumb items.":
    [
      "`BreadcrumbList` 组件显示面包屑项的有序列表。",
      "`BreadcrumbList` コンポーネントは、パンくず項目の順序付きリストを表示します。",
    ],
  "The `BreadcrumbItem` component wraps individual breadcrumb items.": [
    "`BreadcrumbItem` 组件包裹单个面包屑项。",
    "`BreadcrumbItem` コンポーネントは、個々のパンくず項目を囲みます。",
  ],
  "The `BreadcrumbLink` component displays a clickable link in the breadcrumb.":
    [
      "`BreadcrumbLink` 组件在面包屑中显示可点击的链接。",
      "`BreadcrumbLink` コンポーネントは、パンくずリスト内にクリックできるリンクを表示します。",
    ],
  "The `BreadcrumbPage` component displays the current page in the breadcrumb (non-clickable).":
    [
      "`BreadcrumbPage` 组件在面包屑中显示当前页面（不可点击）。",
      "`BreadcrumbPage` コンポーネントは、パンくずリスト内に現在のページ（クリック不可）を表示します。",
    ],
  "The `BreadcrumbSeparator` component displays a separator between breadcrumb items. You can pass custom children to override the default separator icon.":
    [
      "`BreadcrumbSeparator` 组件在面包屑项之间显示分隔符。可以传入自定义 children 覆盖默认的分隔图标。",
      "`BreadcrumbSeparator` コンポーネントは、パンくず項目の間に区切りを表示します。children を渡すと、デフォルトの区切りアイコンを上書きできます。",
    ],
  "The `BreadcrumbEllipsis` component displays an ellipsis indicator for collapsed breadcrumb items.":
    [
      "`BreadcrumbEllipsis` 组件为折叠的面包屑项显示省略号。",
      "`BreadcrumbEllipsis` コンポーネントは、折りたたまれたパンくず項目を示す省略記号を表示します。",
    ],
} satisfies PageTranslations
