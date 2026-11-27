import type { PageTranslations } from "./types.ts"

export default {
  "shadcn/ui components have first-class support for right-to-left (RTL) layouts. Text alignment, positioning, and directional styles automatically adapt for languages like Arabic, Hebrew, and Persian.":
    [
      "shadcn/ui 组件原生支持从右到左（RTL）布局。文本对齐、定位和方向相关样式会针对阿拉伯语、希伯来语、波斯语等语言自动适配。",
      "shadcn/ui のコンポーネントは右から左（RTL）のレイアウトを標準でサポートしています。テキストの揃え、配置、方向に関わるスタイルは、アラビア語、ヘブライ語、ペルシア語などの言語に合わせて自動で切り替わります。",
    ],
  "A card component in RTL mode.": [
    "RTL 模式下的卡片组件。",
    "RTL モードのカードコンポーネント。",
  ],
  "When you install components, the CLI automatically transforms physical positioning classes to logical equivalents, so your components work seamlessly in both LTR and RTL contexts.":
    [
      "安装组件时，CLI 会自动把物理定位类名转换为对应的逻辑类名，让组件在 LTR 和 RTL 环境下都能正常工作。",
      "コンポーネントをインストールすると、CLI が物理的な配置クラスを論理的なクラスに自動変換するため、LTR と RTL のどちらでもそのまま動作します。",
    ],
  "Select your framework to get started with RTL support.": [
    "选择你的框架，开始使用 RTL 支持。",
    "フレームワークを選んで RTL サポートを始めましょう。",
  ],
  "[Next.js](/docs/rtl/next)": [
    "[Next.js](/docs/rtl/next)",
    "[Next.js](/docs/rtl/next)",
  ],
  "[Vite](/docs/rtl/vite)": [
    "[Vite](/docs/rtl/vite)",
    "[Vite](/docs/rtl/vite)",
  ],
  "[TanStack Start](/docs/rtl/start)": [
    "[TanStack Start](/docs/rtl/start)",
    "[TanStack Start](/docs/rtl/start)",
  ],
  "How it works": ["工作原理", "仕組み"],
  "When you add components with `rtl: true` set in your `components.json`, the shadcn CLI automatically transforms classes and props to be RTL compatible:":
    [
      "在 `components.json` 中设置 `rtl: true` 后再添加组件，shadcn CLI 会自动转换类名和属性，使其兼容 RTL：",
      "`components.json` で `rtl: true` を設定してコンポーネントを追加すると、shadcn CLI がクラスとプロパティを RTL 対応の形に自動変換します。",
    ],
  "Physical positioning classes like `left-*` and `right-*` are converted to logical equivalents like `start-*` and `end-*`.":
    [
      "`left-*`、`right-*` 等物理定位类名会转换为 `start-*`、`end-*` 等逻辑类名。",
      "`left-*` や `right-*` などの物理的な配置クラスは、`start-*` や `end-*` などの論理的なクラスに変換されます。",
    ],
  "Directional props are updated to use logical values.": [
    "方向相关的属性会改用逻辑值。",
    "方向に関わるプロパティは論理的な値に更新されます。",
  ],
  "Text alignment and spacing classes are adjusted accordingly.": [
    "文本对齐和间距类名会相应调整。",
    "テキストの揃えや余白のクラスもそれに合わせて調整されます。",
  ],
  "Supported icons are automatically flipped using `rtl:rotate-180`.": [
    "受支持的图标会通过 `rtl:rotate-180` 自动翻转。",
    "対応しているアイコンは `rtl:rotate-180` で自動的に反転されます。",
  ],
  "Try it out": ["试一试", "試してみる"],
  "Click the link below to open a Next.js project with RTL support in v0.": [
    "点击下方链接，在 v0 中打开一个支持 RTL 的 Next.js 项目。",
    "下のリンクをクリックすると、RTL 対応の Next.js プロジェクトを v0 で開けます。",
  ],
  "[![Open in v0](https://v0.app/chat-static/button.svg)](https://v0.app/chat/api/open?url=https://github.com/shadcn-ui/next-template-rtl)":
    [
      "[![Open in v0](https://v0.app/chat-static/button.svg)](https://v0.app/chat/api/open?url=https://github.com/shadcn-ui/next-template-rtl)",
      "[![Open in v0](https://v0.app/chat-static/button.svg)](https://v0.app/chat/api/open?url=https://github.com/shadcn-ui/next-template-rtl)",
    ],
  "Supported Styles": ["支持的风格", "対応スタイル"],
  "Automatic RTL transformation via the CLI is only available for projects created using `shadcn create` with the new styles (`base-nova`, `radix-nova`, etc.).":
    [
      "只有使用 `shadcn create` 创建、并采用新风格（`base-nova`、`radix-nova` 等）的项目，才能通过 CLI 自动进行 RTL 转换。",
      "CLI による RTL の自動変換は、`shadcn create` で作成し、新しいスタイル（`base-nova`、`radix-nova` など）を使っているプロジェクトでのみ利用できます。",
    ],
  "For other styles, see the [Migration Guide](#migrating-existing-components).":
    [
      "其他风格请参阅[迁移指南](#migrating-existing-components)。",
      "その他のスタイルについては[移行ガイド](#migrating-existing-components)を参照してください。",
    ],
  "Font Recommendations": ["字体建议", "フォントの推奨"],
  "For the best RTL experience, we recommend using fonts that have proper support for your target language. [Noto](https://fonts.google.com/noto) is a great font family for this and it pairs well with Inter and Geist.":
    [
      "为获得最佳 RTL 体验，建议使用对目标语言支持良好的字体。[Noto](https://fonts.google.com/noto) 是很好的选择，并且与 Inter 和 Geist 搭配和谐。",
      "RTL で最適な表示を得るには、対象言語をきちんとサポートするフォントの使用をおすすめします。[Noto](https://fonts.google.com/noto) はこの用途に適したフォントファミリーで、Inter や Geist ともよく合います。",
    ],
  "See your framework's RTL guide under [Get Started](#get-started) for details on installing and configuring RTL fonts.":
    [
      "安装和配置 RTL 字体的详细方法，请参阅[快速开始](#get-started)中对应框架的 RTL 指南。",
      "RTL フォントのインストールと設定については、[はじめに](#get-started)にある各フレームワークの RTL ガイドを参照してください。",
    ],
  Animations: ["动画", "アニメーション"],
  "The CLI also handles animation classes, automatically transforming physical directional animations to their logical equivalents. For example, `slide-in-from-right` becomes `slide-in-from-end`.":
    [
      "CLI 也会处理动画类名，自动把物理方向的动画转换为对应的逻辑方向。例如 `slide-in-from-right` 会变为 `slide-in-from-end`。",
      "CLI はアニメーションのクラスも扱い、物理的な方向のアニメーションを論理的なものに自動変換します。たとえば `slide-in-from-right` は `slide-in-from-end` になります。",
    ],
  "This ensures animations like dropdowns, popovers, and tooltips animate in the correct direction based on the document's text direction.":
    [
      "这样，下拉菜单、弹出层和工具提示等动画就会根据文档的文本方向朝正确的方向播放。",
      "これにより、ドロップダウン、ポップオーバー、ツールチップなどのアニメーションが、ドキュメントのテキスト方向に応じて正しい向きで再生されます。",
    ],
  "**A note on tw-animate-css:**": [
    "**关于 tw-animate-css 的说明：**",
    "**tw-animate-css についての注意：**",
  ],
  "There is a [known issue](https://github.com/Wombosvideo/tw-animate-css/issues/67) with the `tw-animate-css` library where the logical slide utilities are not working as expected. For now, make sure you pass in the `dir` prop to portal elements.":
    [
      "`tw-animate-css` 库存在一个[已知问题](https://github.com/Wombosvideo/tw-animate-css/issues/67)，逻辑方向的滑动工具类无法按预期工作。目前请务必给传送门（portal）元素传入 `dir` 属性。",
      "`tw-animate-css` ライブラリには、論理方向のスライド用ユーティリティが期待どおりに動かないという[既知の問題](https://github.com/Wombosvideo/tw-animate-css/issues/67)があります。当面は、ポータル要素に `dir` プロパティを渡してください。",
    ],
  "Migrating existing components": ["迁移现有组件", "既存コンポーネントの移行"],
  "If you have existing components installed before enabling RTL, you can migrate them using the CLI as follows:":
    [
      "如果在启用 RTL 之前已经安装了组件，可以按如下方式用 CLI 迁移：",
      "RTL を有効にする前にインストールしたコンポーネントは、次のように CLI で移行できます。",
    ],
  "`[path]` accepts a path or glob pattern to migrate. If you don't provide a path, it will migrate all the files in the `ui` directory.":
    [
      "`[path]` 接受要迁移的路径或 glob 模式。不提供路径时，会迁移 `ui` 目录下的所有文件。",
      "`[path]` には移行するパスまたは glob パターンを指定します。パスを省略すると、`ui` ディレクトリ内のすべてのファイルが移行されます。",
    ],
  "Manual Migration (Optional)": ["手动迁移（可选）", "手動での移行（任意）"],
  "The following components are not automatically migrated by the CLI. Follow the RTL support section for each component to manually migrate them.":
    [
      "以下组件不会被 CLI 自动迁移。请按照各组件文档中的 RTL 支持部分手动迁移。",
      "次のコンポーネントは CLI で自動移行されません。各コンポーネントの RTL サポートの節に従って手動で移行してください。",
    ],
  "[Calendar](/docs/components/base/calendar#rtl-support)": [
    "[Calendar](/docs/components/base/calendar#rtl-support)",
    "[Calendar](/docs/components/base/calendar#rtl-support)",
  ],
  "[Pagination](/docs/components/base/pagination#rtl-support)": [
    "[Pagination](/docs/components/base/pagination#rtl-support)",
    "[Pagination](/docs/components/base/pagination#rtl-support)",
  ],
  "[Sidebar](/docs/components/base/sidebar#rtl-support)": [
    "[Sidebar](/docs/components/base/sidebar#rtl-support)",
    "[Sidebar](/docs/components/base/sidebar#rtl-support)",
  ],
  "Migrate Icons": ["迁移图标", "アイコンの移行"],
  "Some icons like `ArrowRightIcon` or `ChevronLeftIcon` might need the `rtl:rotate-180` class to be flipped correctly. Add the `rtl:rotate-180` class to the icon component to flip it correctly.":
    [
      "`ArrowRightIcon`、`ChevronLeftIcon` 等图标可能需要加上 `rtl:rotate-180` 类名才能正确翻转。给图标组件添加 `rtl:rotate-180` 类名即可。",
      "`ArrowRightIcon` や `ChevronLeftIcon` などのアイコンは、正しく反転させるために `rtl:rotate-180` クラスが必要な場合があります。アイコンコンポーネントに `rtl:rotate-180` クラスを追加してください。",
    ],
  "Add direction component": [
    "添加 direction 组件",
    "direction コンポーネントの追加",
  ],
  "Add the direction component to your project.": [
    "将 direction 组件添加到项目中。",
    "direction コンポーネントをプロジェクトに追加します。",
  ],
  "Add DirectionProvider": [
    "添加 DirectionProvider",
    "DirectionProvider の追加",
  ],
  "Follow your framework's documentation for details on how to add the `DirectionProvider` component to your project.":
    [
      "如何在项目中添加 `DirectionProvider` 组件，请参阅所用框架的文档。",
      "`DirectionProvider` コンポーネントをプロジェクトに追加する方法は、各フレームワークのドキュメントを参照してください。",
    ],
  "See the [Get Started](#get-started) section for details on how to add the `DirectionProvider` component to your project.":
    [
      "如何在项目中添加 `DirectionProvider` 组件，请参阅[快速开始](#get-started)部分。",
      "`DirectionProvider` コンポーネントをプロジェクトに追加する方法は、[はじめに](#get-started)の節を参照してください。",
    ],
} satisfies PageTranslations
