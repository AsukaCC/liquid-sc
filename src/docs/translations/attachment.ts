import type { PageTranslations } from "./types.ts"

export default {
  "The `Attachment` component displays a file or image attachment, its media, name, and metadata, with optional actions and upload state. Use it for files and images in chat composers, message threads, and upload lists.":
    [
      "`Attachment` 组件用于展示文件或图片附件，包括媒体、名称和元信息，还可带操作和上传状态。适用于聊天输入框、消息串和上传列表中的文件与图片。",
      "`Attachment` コンポーネントは、ファイルや画像の添付をメディア、名前、メタデータとともに表示します。操作ボタンやアップロード状態も追加できます。チャットの入力欄、メッセージスレッド、アップロード一覧のファイルや画像に使います。",
    ],
  "Use the following composition to build an attachment:": [
    "按以下结构组合出一个附件：",
    "次の構成で添付ファイルを組み立てます：",
  ],
  "Use `AttachmentGroup` to lay out multiple attachments in a scrollable row:":
    [
      "用 `AttachmentGroup` 把多个附件排成一行可滚动的列表：",
      "`AttachmentGroup` で、複数の添付ファイルをスクロールできる 1 行に並べます：",
    ],
  "Icon and image media through `AttachmentMedia`": [
    "通过 `AttachmentMedia` 展示图标或图片",
    "`AttachmentMedia` によるアイコンや画像の表示",
  ],
  "Upload states: `idle`, `uploading`, `processing`, `error`, and `done` with built-in styling and a shimmer while in progress":
    [
      "上传状态：`idle`、`uploading`、`processing`、`error` 和 `done`，内置样式，进行中时显示微光效果",
      "アップロード状態：`idle`、`uploading`、`processing`、`error`、`done`。スタイル付きで、処理中はシマー表示",
    ],
  "Three sizes and horizontal or vertical orientation": [
    "三种尺寸，支持横向或纵向排列",
    "3 つのサイズと、横向き・縦向きのレイアウト",
  ],
  "A full-card `AttachmentTrigger` that opens a link or dialog while the actions stay independently clickable":
    [
      "覆盖整张卡片的 `AttachmentTrigger`，可打开链接或对话框，操作按钮仍可单独点击",
      "カード全体で反応する `AttachmentTrigger`。リンクやダイアログを開き、操作ボタンは個別にクリック可能",
    ],
  "Scrollable, snapping `AttachmentGroup` with an edge fade": [
    "可滚动、带吸附的 `AttachmentGroup`，边缘渐隐",
    "スクロールとスナップに対応し、端がフェードする `AttachmentGroup`",
  ],
  "Customizable styling through the `className` prop on every part": [
    "每个部件都可通过 `className` 属性自定义样式",
    "すべてのパーツで `className` プロパティによるスタイル調整が可能",
  ],
  Image: ["图片", "画像"],
  'Set `variant="image"` on `AttachmentMedia` and render an `<img>` inside it. Use `orientation="vertical"` to stack the media above the content.':
    [
      '在 `AttachmentMedia` 上设置 `variant="image"`，并在其中渲染 `<img>`。使用 `orientation="vertical"` 可把媒体放在内容上方。',
      '`AttachmentMedia` に `variant="image"` を設定し、中に `<img>` を配置します。`orientation="vertical"` を使うと、メディアを内容の上に配置します。',
    ],
  States: ["状态", "状態"],
  "Set `state` to reflect the upload lifecycle. `uploading` and `processing` shimmer the title, and `error` switches to a destructive treatment.":
    [
      "设置 `state` 来反映上传过程。`uploading` 和 `processing` 时标题显示微光效果，`error` 时切换为警示样式。",
      "`state` を設定して、アップロードの進行状況を反映します。`uploading` と `processing` ではタイトルがシマー表示になり、`error` では破壊的操作用のスタイルに切り替わります。",
    ],
  Sizes: ["尺寸", "サイズ"],
  "Use `size` to switch between `default`, `sm`, and `xs`.": [
    "用 `size` 在 `default`、`sm` 和 `xs` 之间切换。",
    "`size` で `default`、`sm`、`xs` を切り替えます。",
  ],
  "Wrap attachments in `AttachmentGroup` to lay them out in a horizontally scrollable, snapping row with an edge fade.":
    [
      "把附件放进 `AttachmentGroup`，排成一行可横向滚动、带吸附和边缘渐隐的列表。",
      "添付ファイルを `AttachmentGroup` で囲むと、横スクロールとスナップに対応し、端がフェードする 1 行に並びます。",
    ],
  Trigger: ["触发器", "トリガー"],
  "Add an `AttachmentTrigger` to make the whole card open a link or dialog. It fills the card behind the actions, so the actions stay clickable.":
    [
      "添加 `AttachmentTrigger` 后，点击整张卡片即可打开链接或对话框。它铺在操作按钮后方，所以操作按钮仍可点击。",
      "`AttachmentTrigger` を追加すると、カード全体でリンクやダイアログを開けます。操作ボタンの背後に敷かれるため、操作ボタンは引き続きクリックできます。",
    ],
  "`AttachmentAction` renders a `Button`, and `AttachmentTrigger` renders a real `<button>` (or your element via `render`). Follow the guidance below so both are operable and announced.":
    [
      "`AttachmentAction` 渲染为 `Button`，`AttachmentTrigger` 渲染为真实的 `<button>`（或通过 `render` 指定的元素）。请遵循以下建议，确保两者都可操作并能被正确朗读。",
      "`AttachmentAction` は `Button` を、`AttachmentTrigger` は実際の `<button>`（または `render` で指定した要素）をレンダリングします。どちらも操作でき、読み上げられるよう、次のガイドラインに従ってください。",
    ],
  "Label icon-only actions": [
    "为纯图标操作添加标签",
    "アイコンのみの操作にラベルを付ける",
  ],
  "`AttachmentAction` is usually icon-only, so give each one an `aria-label` describing the action and its target.":
    [
      "`AttachmentAction` 通常只有图标，因此要给每个操作加上 `aria-label`，说明操作内容和对象。",
      "`AttachmentAction` は通常アイコンのみなので、それぞれに操作内容と対象を説明する `aria-label` を付けます。",
    ],
  "Label the trigger": ["为触发器添加标签", "トリガーにラベルを付ける"],
  "`AttachmentTrigger` covers the card with no text of its own, so give it an `aria-label` for what activating it does.":
    [
      "`AttachmentTrigger` 覆盖整张卡片，本身没有文字，因此要给它加上 `aria-label`，说明激活后会做什么。",
      "`AttachmentTrigger` はカードを覆うだけで自身のテキストを持たないため、有効にしたときの動作を表す `aria-label` を付けます。",
    ],
  "The trigger sits behind the actions in the stacking order, so an `AttachmentAction` and the `AttachmentTrigger` never trap each other — both remain separately focusable and clickable.":
    [
      "触发器在层叠顺序上位于操作按钮之后，因此 `AttachmentAction` 和 `AttachmentTrigger` 不会互相遮挡，两者都能单独获得焦点和点击。",
      "トリガーは重なり順で操作ボタンの背後にあるため、`AttachmentAction` と `AttachmentTrigger` が互いを妨げることはありません。どちらも個別にフォーカスとクリックができます。",
    ],
  "Keyboard scrolling": ["键盘滚动", "キーボードでのスクロール"],
  'An `AttachmentGroup` scrolls horizontally. When its attachments are interactive: a trigger or actions, keyboard users reach off-screen items by tabbing to them. For a row of presentational attachments, make the group itself focusable and scrollable by adding `tabIndex={0}`, `role="group"`, and an `aria-label`.':
    [
      '`AttachmentGroup` 横向滚动。当附件可交互（带触发器或操作）时，键盘用户按 Tab 即可到达屏幕外的项目。对于仅用于展示的一行附件，给分组本身加上 `tabIndex={0}`、`role="group"` 和 `aria-label`，使其可获得焦点并可滚动。',
      '`AttachmentGroup` は横方向にスクロールします。添付ファイルにトリガーや操作があって操作可能な場合、キーボード利用者は Tab キーで画面外の項目に移動できます。表示のみの添付ファイルが並ぶ場合は、グループ自体に `tabIndex={0}`、`role="group"`、`aria-label` を追加して、フォーカスとスクロールができるようにします。',
    ],
  "Meaning beyond color": ["不只依赖颜色传达含义", "色だけに頼らない"],
  "The `error` state uses a destructive color. Keep the failure reason in `AttachmentDescription` so the state is not conveyed by color alone.":
    [
      "`error` 状态使用警示色。请在 `AttachmentDescription` 中写明失败原因，避免只用颜色传达状态。",
      "`error` 状態には破壊的操作用の色を使います。状態が色だけで伝わることのないよう、失敗の理由を `AttachmentDescription` に記載してください。",
    ],
  "The root attachment container.": [
    "附件的根容器。",
    "添付ファイルのルートコンテナ。",
  ],
  "The upload state. Drives styling and the shimmer.": [
    "上传状态，决定样式和微光效果。",
    "アップロード状態。スタイルとシマー表示を制御",
  ],
  "The attachment size.": ["附件尺寸。", "添付ファイルのサイズ"],
  "Lay the media beside or above the content.": [
    "媒体位于内容旁边或上方。",
    "メディアを内容の横に置くか上に置くか",
  ],
  "Additional classes to apply to the root element.": [
    "应用到根元素的额外类名。",
    "ルート要素に追加するクラス",
  ],
  "The media slot for an icon or image preview.": [
    "用于图标或图片预览的媒体插槽。",
    "アイコンや画像プレビュー用のメディアスロット。",
  ],
  "Whether the media holds an icon or an `<img>`.": [
    "媒体中放的是图标还是 `<img>`。",
    "メディアがアイコンか `<img>` か",
  ],
  "Additional classes to apply to the media slot.": [
    "应用到媒体插槽的额外类名。",
    "メディアスロットに追加するクラス",
  ],
  "Wraps the title and description.": [
    "包裹标题和描述。",
    "タイトルと説明を囲みます。",
  ],
  "Additional classes to apply to the content slot.": [
    "应用到内容插槽的额外类名。",
    "コンテンツスロットに追加するクラス",
  ],
  "The attachment name. Shimmers while the attachment is `uploading` or `processing`.":
    [
      "附件名称。附件处于 `uploading` 或 `processing` 时显示微光效果。",
      "添付ファイルの名前。`uploading` または `processing` の間はシマー表示になります。",
    ],
  "Additional classes to apply to the title.": [
    "应用到标题的额外类名。",
    "タイトルに追加するクラス",
  ],
  "Secondary metadata such as the file type, size, or upload status.": [
    "次要元信息，例如文件类型、大小或上传状态。",
    "ファイルの種類、サイズ、アップロード状況などの補足情報。",
  ],
  "Additional classes to apply to the description.": [
    "应用到描述的额外类名。",
    "説明に追加するクラス",
  ],
  "A container for one or more actions, aligned to the end of the attachment.":
    [
      "一个或多个操作的容器，对齐到附件末端。",
      "1 つ以上の操作を入れるコンテナ。添付ファイルの末尾に揃えて配置します。",
    ],
  "Additional classes to apply to the actions.": [
    "应用到操作区的额外类名。",
    "操作エリアに追加するクラス",
  ],
  "An action button. Renders a [`Button`](/docs/components/button) and accepts all of its props.":
    [
      "操作按钮。渲染为 [`Button`](/docs/components/button)，并接受它的全部属性。",
      "操作ボタン。[`Button`](/docs/components/button) をレンダリングし、そのすべてのプロパティを受け付けます。",
    ],
  "The button size.": ["按钮尺寸。", "ボタンのサイズ"],
  "Props spread to the underlying `Button`.": [
    "透传给底层 `Button` 的属性。",
    "内部の `Button` に渡すプロパティ",
  ],
  "A full-card overlay that activates the attachment. Renders a `<button>` by default.":
    [
      "覆盖整张卡片、用于激活附件的层。默认渲染为 `<button>`。",
      "カード全体を覆い、添付ファイルを有効にするオーバーレイ。既定では `<button>` をレンダリングします。",
    ],
  "Render as a different element, such as a link.": [
    "渲染为其他元素，例如链接。",
    "リンクなど別の要素としてレンダリング",
  ],
  "Props spread to the trigger element.": [
    "透传给触发元素的属性。",
    "トリガー要素に渡すプロパティ",
  ],
  "Lays out attachments in a horizontally scrollable, snapping row.": [
    "把附件排成一行可横向滚动、带吸附的列表。",
    "添付ファイルを、横スクロールとスナップに対応した 1 行に並べます。",
  ],
  "Additional classes to apply to the group.": [
    "应用到分组的额外类名。",
    "グループに追加するクラス",
  ],
} satisfies PageTranslations
