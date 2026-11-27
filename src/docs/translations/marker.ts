import type { PageTranslations } from "./types.ts"

export default {
  "The `Marker` component displays inline conversation markers such as status updates, system notes, bordered rows, and labeled separators. Compose it with [`Message`](/docs/components/message) in a conversation thread.":
    [
      "`Marker` 组件用于显示对话中的行内标记，例如状态更新、系统提示、带边框的行和带标签的分隔线。可在对话线程中与 [`Message`](/docs/components/message) 组合使用。",
      "`Marker` コンポーネントは、ステータスの更新、システムメモ、枠線付きの行、ラベル付きの区切り線など、会話内のインラインのマーカーを表示します。会話スレッドでは [`Message`](/docs/components/message) と組み合わせて使います。",
    ],
  "Use the following composition to build a marker:": [
    "按以下结构组合标记：",
    "マーカーは次の構成で組み立てます。",
  ],
  "Inline marker, bordered row, and labeled separator variants": [
    "行内标记、带边框的行和带标签的分隔线三种变体",
    "インラインマーカー、枠線付きの行、ラベル付き区切り線のバリアント",
  ],
  "Decorative icon slot that is hidden from assistive tech": [
    "装饰性图标插槽，对辅助技术隐藏",
    "支援技術から隠される装飾用のアイコンスロット",
  ],
  "Polymorphic root via `render` for link and button markers": [
    "通过 `render` 实现多态根元素，可作为链接或按钮标记",
    "`render` による多態的なルートで、リンクやボタンのマーカーに対応",
  ],
  "Pairs with the [`shimmer`](/docs/utils/shimmer) utility for streaming status text":
    [
      "可搭配 [`shimmer`](/docs/utils/shimmer) 工具类显示流式状态文本",
      "[`shimmer`](/docs/utils/shimmer) ユーティリティと組み合わせたストリーミング中のステータス表示",
    ],
  "Customizable styling through the `className` prop on every part": [
    "每个部件都可通过 `className` 属性自定义样式",
    "すべてのパーツで `className` プロパティによるスタイルのカスタマイズ",
  ],
  "Use `variant` to switch between an inline marker, bordered row, and labeled separator.":
    [
      "用 `variant` 在行内标记、带边框的行和带标签的分隔线之间切换。",
      "`variant` で、インラインマーカー、枠線付きの行、ラベル付き区切り線を切り替えます。",
    ],
  "An inline marker for status, notes, and actions.": [
    "用于状态、提示和操作的行内标记。",
    "ステータス、メモ、操作用のインラインマーカー。",
  ],
  "A default marker with a bottom border under the row.": [
    "行下方带底边框的默认标记。",
    "行の下に枠線が付いたデフォルトのマーカー。",
  ],
  "A centered label with divider lines on each side.": [
    "居中的标签，两侧带分隔线。",
    "中央にラベルがあり、両側に区切り線が付いたもの。",
  ],
  Status: ["状态", "ステータス"],
  'Set `role="status"` and include a [`Spinner`](/docs/components/spinner) for streaming or in-progress markers so updates are announced.':
    [
      '对于流式或进行中的标记，设置 `role="status"` 并加入 [`Spinner`](/docs/components/spinner)，以便播报更新。',
      'ストリーミング中や処理中のマーカーには `role="status"` を設定し、[`Spinner`](/docs/components/spinner) を入れて更新が読み上げられるようにします。',
    ],
  Shimmer: ["Shimmer", "Shimmer"],
  "Add the [`shimmer`](/docs/utils/shimmer) utility class to `MarkerContent` for an animated streaming-text effect. The utility ships with the `shadcn` package — see the shimmer docs for installation.":
    [
      "给 `MarkerContent` 添加 [`shimmer`](/docs/utils/shimmer) 工具类，可获得流式文本的动画效果。该工具类随 `shadcn` 包提供，安装方法见 shimmer 文档。",
      "`MarkerContent` に [`shimmer`](/docs/utils/shimmer) ユーティリティクラスを追加すると、ストリーミング中のテキストにアニメーション効果が付きます。このユーティリティは `shadcn` パッケージに含まれています。インストール方法は shimmer のドキュメントを参照してください。",
    ],
  "Use the `separator` variant for labeled dividers, such as dates or section breaks, in a conversation. A [Checkpoint](/docs/ai-elements/base/checkpoint) is a separator with a button that restores the thread to that point.":
    [
      "在对话中，用 `separator` 变体制作带标签的分隔线，例如日期或段落分隔。[Checkpoint](/docs/ai-elements/base/checkpoint) 就是带按钮的分隔线，可将对话恢复到该位置。",
      "会話内の日付やセクションの区切りなど、ラベル付きの区切り線には `separator` バリアントを使います。[Checkpoint](/docs/ai-elements/base/checkpoint) は、スレッドをその時点に戻すボタンが付いた区切り線です。",
    ],
  Border: ["边框", "枠線"],
  "Use the `border` variant for status rows that should keep the default marker alignment while separating the next row.":
    [
      "状态行需要保持默认标记的对齐方式、同时与下一行分隔时，使用 `border` 变体。",
      "デフォルトのマーカーと同じ揃えのまま次の行と区切りたいステータス行には、`border` バリアントを使います。",
    ],
  "Use `MarkerIcon` to render an icon alongside the content. Use `flex-col` to stack the icon above the content.":
    [
      "用 `MarkerIcon` 在内容旁渲染图标。使用 `flex-col` 可将图标叠放在内容上方。",
      "`MarkerIcon` でコンテンツの横にアイコンを表示します。`flex-col` を使うと、アイコンをコンテンツの上に重ねて配置できます。",
    ],
  "Links and Buttons": ["链接和按钮", "リンクとボタン"],
  "Turn a marker into a link or button with the `render` prop on `Marker`.": [
    "在 `Marker` 上使用 `render` 属性，可以把标记变成链接或按钮。",
    "`Marker` の `render` プロパティで、マーカーをリンクやボタンにできます。",
  ],
  "`Marker` is presentational by default. The correct semantics depend on how you use it, so choose the role based on intent rather than relying on a single default.":
    [
      "`Marker` 默认只用于展示。正确的语义取决于用法，请根据意图选择角色，而不是依赖单一的默认值。",
      "`Marker` はデフォルトでは表示専用です。適切なセマンティクスは使い方によって変わるため、1 つのデフォルトに頼らず、目的に応じてロールを選んでください。",
    ],
  "Status and Progress": ["状态与进度", "ステータスと進行状況"],
  'For streaming or progress markers such as "Thinking..." or a running tool, set `role="status"` so assistive tech announces the update as it appears. `Marker` forwards `role` to the underlying element.':
    [
      '对于"Thinking..."或正在运行的工具这类流式或进度标记，设置 `role="status"`，让辅助技术在更新出现时进行播报。`Marker` 会把 `role` 传给底层元素。',
      '「Thinking...」や実行中のツールなど、ストリーミングや進行状況を示すマーカーには `role="status"` を設定し、更新が表示されたときに支援技術が読み上げるようにします。`Marker` は `role` を内部の要素に渡します。',
    ],
  "Labeled Separators": ["带标签的分隔线", "ラベル付きの区切り線"],
  "A separator that carries text, such as a date or a section label, needs no role. The divider lines are decorative CSS pseudo-elements, and the text is announced as ordinary content.":
    [
      "带文本（例如日期或段落标签）的分隔线不需要角色。分隔线条是装饰性的 CSS 伪元素，文本会作为普通内容播报。",
      "日付やセクション名などのテキストを含む区切り線にはロールは不要です。線は装飾用の CSS 疑似要素で、テキストは通常のコンテンツとして読み上げられます。",
    ],
  '**Note:** Do not add `role="separator"` to a labeled divider. A separator takes its accessible name from `aria-label`, not from its text, and its contents are treated as presentational, so the visible label would not be announced. Reserve `role="separator"` for a divider with no meaningful text.':
    [
      '**注意：**不要给带标签的分隔线添加 `role="separator"`。分隔线的无障碍名称来自 `aria-label` 而非其文本，且其内容会被视为展示性内容，因此可见的标签不会被播报。`role="separator"` 只用于没有实际文本的分隔线。',
      '**注意：**ラベル付きの区切り線に `role="separator"` を付けないでください。区切り線のアクセシブルな名前はテキストではなく `aria-label` から取られ、中身は表示用とみなされるため、見えているラベルが読み上げられなくなります。`role="separator"` は意味のあるテキストを持たない区切り線にだけ使ってください。',
    ],
  "Bordered Markers": ["带边框的标记", "枠線付きのマーカー"],
  'A bordered marker keeps the same semantics as the default marker. The bottom border is decorative, so choose `role="status"`, `render`, or no role based on the marker\'s purpose.':
    [
      '带边框的标记与默认标记语义相同。底边框只是装饰，请根据标记的用途选择 `role="status"`、`render` 或不设角色。',
      '枠線付きのマーカーは、デフォルトのマーカーと同じセマンティクスを持ちます。下の枠線は装飾なので、マーカーの目的に応じて `role="status"`、`render`、またはロールなしを選びます。',
    ],
  "Decorative Icons": ["装饰性图标", "装飾用のアイコン"],
  "`MarkerIcon` is decorative and hidden from assistive tech with `aria-hidden`, so the adjacent `MarkerContent` carries the meaning. For an icon-only marker, provide an `aria-label` or visible text so it is not announced as empty.":
    [
      "`MarkerIcon` 是装饰性的，通过 `aria-hidden` 对辅助技术隐藏，含义由相邻的 `MarkerContent` 承载。对于只有图标的标记，请提供 `aria-label` 或可见文本，避免被播报为空。",
      "`MarkerIcon` は装飾用で、`aria-hidden` によって支援技術から隠されるため、意味は隣の `MarkerContent` が担います。アイコンだけのマーカーには、空として読み上げられないよう `aria-label` か見えるテキストを付けてください。",
    ],
  "Interactive Markers": ["可交互标记", "操作可能なマーカー"],
  "When a marker links or triggers an action, render it as a real `<button>` or `<a>` with the `render` prop so it is focusable and exposes the correct role. The accessible name comes from the marker text.":
    [
      "标记用作链接或触发操作时，用 `render` 属性将其渲染为真正的 `<button>` 或 `<a>`，使其可获得焦点并暴露正确的角色。无障碍名称来自标记文本。",
      "マーカーをリンクにしたり操作を実行させたりする場合は、`render` プロパティで本物の `<button>` または `<a>` として描画し、フォーカスできて正しいロールを持つようにします。アクセシブルな名前はマーカーのテキストから得られます。",
    ],
  "The root marker element. The file also exports `markerVariants` for composing the marker styles into custom components.":
    [
      "标记的根元素。该文件还导出了 `markerVariants`，便于把标记样式组合到自定义组件中。",
      "マーカーのルート要素。ファイルからは `markerVariants` もエクスポートされ、マーカーのスタイルを独自のコンポーネントに組み込めます。",
    ],
  "The marker layout.": ["标记的布局。", "マーカーのレイアウト。"],
  "Render as a different element, such as a link.": [
    "渲染为其他元素，例如链接。",
    "リンクなど別の要素として描画。",
  ],
  "Additional classes to apply to the root element.": [
    "应用到根元素的额外类名。",
    "ルート要素に追加するクラス。",
  ],
  "A decorative icon slot. Hidden from assistive tech with `aria-hidden`.": [
    "装饰性图标插槽，通过 `aria-hidden` 对辅助技术隐藏。",
    "装飾用のアイコンスロット。`aria-hidden` で支援技術から非表示。",
  ],
  "Additional classes to apply to the icon slot.": [
    "应用到图标插槽的额外类名。",
    "アイコンスロットに追加するクラス。",
  ],
  "The marker text content.": [
    "标记的文本内容。",
    "マーカーのテキストコンテンツ。",
  ],
  "Additional classes to apply to the content slot.": [
    "应用到内容插槽的额外类名。",
    "コンテンツスロットに追加するクラス。",
  ],
} satisfies PageTranslations
