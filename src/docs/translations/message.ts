import type { PageTranslations } from "./types.ts"

export default {
  "The `Message` component lays out a single message in a conversation. It handles the avatar, alignment, header, and footer around the message surface.":
    [
      "`Message` 组件用于布局对话中的单条消息，负责消息外观周围的头像、对齐、页眉和页脚。",
      "`Message` コンポーネントは、会話内の 1 件のメッセージをレイアウトします。メッセージ部分の周りにあるアバター、揃え、ヘッダー、フッターを扱います。",
    ],
  "For AI apps, you can render reasoning steps, tool calls and assistant messages using the `Message` component.":
    [
      "在 AI 应用中，可以用 `Message` 组件渲染推理步骤、工具调用和助手消息。",
      "AI アプリでは、`Message` コンポーネントで推論ステップ、ツール呼び出し、アシスタントのメッセージを描画できます。",
    ],
  "**Note:** `Message` owns the row layout—avatar, alignment, header, and footer. Render the visible message surface inside it with [`Bubble`](/docs/components/bubble). For the scroll container around a conversation, use [`MessageScroller`](/docs/components/message-scroller).":
    [
      "**注意：**`Message` 负责行布局，包括头像、对齐、页眉和页脚。可见的消息外观请在其中用 [`Bubble`](/docs/components/bubble) 渲染。对话外层的滚动容器请使用 [`MessageScroller`](/docs/components/message-scroller)。",
      "**注意：**`Message` は行のレイアウト（アバター、揃え、ヘッダー、フッター）を担当します。見えるメッセージ部分はその中で [`Bubble`](/docs/components/bubble) を使って描画します。会話全体のスクロールコンテナには [`MessageScroller`](/docs/components/message-scroller) を使ってください。",
    ],
  "Use the following composition to build a message:": [
    "按以下结构组合消息：",
    "メッセージは次の構成で組み立てます。",
  ],
  "Use `MessageGroup` to stack consecutive messages from the same sender:": [
    "用 `MessageGroup` 堆叠同一发送者的连续消息：",
    "同じ送信者の連続したメッセージは `MessageGroup` で積み重ねます。",
  ],
  "Start and end alignment for sender and receiver rows via the `align` prop": [
    "通过 `align` 属性为发送方和接收方的行设置起始、末尾对齐",
    "`align` プロパティによる送信側・受信側の行の start・end 揃え",
  ],
  "Avatar slot that anchors to the bottom of the message and stays clear of the footer":
    [
      "头像插槽锚定在消息底部，并避开页脚",
      "メッセージの下端に固定され、フッターと重ならないアバタースロット",
    ],
  "Header and footer slots for sender names, status, and message actions": [
    "页眉和页脚插槽，用于发送者名称、状态和消息操作",
    "送信者名、ステータス、メッセージ操作のためのヘッダーとフッターのスロット",
  ],
  'Footer follows the message side; actions stay aligned on `align="end"` rows':
    [
      '页脚跟随消息所在一侧；在 `align="end"` 的行中，操作保持对齐',
      'フッターはメッセージ側に揃い、`align="end"` の行でも操作の揃えを維持',
    ],
  "Group wrapper for stacking consecutive messages from the same sender": [
    "分组容器，用于堆叠同一发送者的连续消息",
    "同じ送信者の連続したメッセージを積み重ねるグループラッパー",
  ],
  "Customizable styling through the `className` prop on every part": [
    "每个部件都可通过 `className` 属性自定义样式",
    "すべてのパーツで `className` プロパティによるスタイルのカスタマイズ",
  ],
  'Use `MessageAvatar` to render an avatar next to the message. Set `align="end"` on the message to align the avatar to the end of the message.':
    [
      '用 `MessageAvatar` 在消息旁渲染头像。在消息上设置 `align="end"`，可将头像对齐到消息末尾。',
      '`MessageAvatar` でメッセージの横にアバターを表示します。メッセージに `align="end"` を設定すると、アバターがメッセージの末尾側に揃います。',
    ],
  align: ["align", "align"],
  "Align the message to the start of the conversation.": [
    "将消息对齐到对话的起始侧。",
    "メッセージを会話の先頭側に揃えます。",
  ],
  "Align the message to the end of the conversation.": [
    "将消息对齐到对话的末尾侧。",
    "メッセージを会話の末尾側に揃えます。",
  ],
  "Use `MessageGroup` to stack consecutive messages from the same sender. Render an empty `MessageAvatar` on the earlier messages to keep them aligned with the avatar on the last one.":
    [
      "用 `MessageGroup` 堆叠同一发送者的连续消息。在前面的消息上渲染一个空的 `MessageAvatar`，使其与最后一条消息的头像保持对齐。",
      "同じ送信者の連続したメッセージは `MessageGroup` で積み重ねます。前のメッセージには空の `MessageAvatar` を置き、最後のメッセージのアバターと揃うようにします。",
    ],
  "Header and Footer": ["页眉和页脚", "ヘッダーとフッター"],
  "Use `MessageHeader` for a sender name and `MessageFooter` for metadata such as a delivery or read status.":
    [
      "用 `MessageHeader` 显示发送者名称，用 `MessageFooter` 显示送达或已读状态等元数据。",
      "送信者名には `MessageHeader`、配信や既読のステータスなどのメタデータには `MessageFooter` を使います。",
    ],
  "Place message-level actions in `MessageFooter`, such as copy, retry, or feedback buttons.":
    [
      "将复制、重试或反馈按钮等消息级操作放在 `MessageFooter` 中。",
      "コピー、再試行、フィードバックのボタンなど、メッセージ単位の操作は `MessageFooter` に配置します。",
    ],
  "`Message` is a presentational layout wrapper. Accessibility comes from the content you place inside it.":
    [
      "`Message` 是展示用的布局容器，无障碍能力来自你放入其中的内容。",
      "`Message` は表示用のレイアウトラッパーです。アクセシビリティは中に置くコンテンツによって決まります。",
    ],
  "Label icon-only actions": [
    "为仅含图标的操作添加标签",
    "アイコンだけの操作にラベルを付ける",
  ],
  "Action buttons in `MessageFooter` are usually icon-only, so give each one an `aria-label`.":
    [
      "`MessageFooter` 中的操作按钮通常只有图标，因此要给每个按钮加上 `aria-label`。",
      "`MessageFooter` の操作ボタンはアイコンだけのことが多いため、それぞれに `aria-label` を付けます。",
    ],
  "Status updates": ["状态更新", "ステータスの更新"],
  'For in-progress messages, use a [`Marker`](/docs/components/marker) with `role="status"` so assistive tech announces the update as it appears.':
    [
      '对于进行中的消息，使用带 `role="status"` 的 [`Marker`](/docs/components/marker)，让辅助技术在更新出现时进行播报。',
      '処理中のメッセージには `role="status"` を付けた [`Marker`](/docs/components/marker) を使い、更新が表示されたときに支援技術が読み上げるようにします。',
    ],
  "The message row wrapper.": ["消息的行容器。", "メッセージの行ラッパー。"],
  "The alignment of the message in the conversation.": [
    "消息在对话中的对齐方式。",
    "会話内でのメッセージの揃え。",
  ],
  "Additional classes to apply to the row.": [
    "应用到行的额外类名。",
    "行に追加するクラス。",
  ],
  "Groups consecutive messages from the same sender.": [
    "将同一发送者的连续消息分为一组。",
    "同じ送信者の連続したメッセージをまとめます。",
  ],
  "Additional classes to apply to the group root.": [
    "应用到分组根元素的额外类名。",
    "グループのルートに追加するクラス。",
  ],
  "The avatar slot, aligned to the bottom of the message. When the message has a `MessageFooter`, the avatar shifts up to stay aligned with the message surface instead of the footer.":
    [
      "头像插槽，对齐到消息底部。消息带有 `MessageFooter` 时，头像会上移，与消息外观而不是页脚保持对齐。",
      "メッセージの下端に揃うアバタースロット。メッセージに `MessageFooter` がある場合は、フッターではなくメッセージ部分に揃うよう上に移動。",
    ],
  "Additional classes to apply to the avatar slot.": [
    "应用到头像插槽的额外类名。",
    "アバタースロットに追加するクラス。",
  ],
  "Wraps the header, message surface, and footer.": [
    "包裹页眉、消息外观和页脚。",
    "ヘッダー、メッセージ部分、フッターを囲むラッパー。",
  ],
  "Additional classes to apply to the content slot.": [
    "应用到内容插槽的额外类名。",
    "コンテンツスロットに追加するクラス。",
  ],
  "Displays content above the message, such as a sender name. Stays aligned to the start regardless of `align`.":
    [
      "在消息上方显示内容，例如发送者名称。无论 `align` 如何，都保持起始对齐。",
      "メッセージの上に送信者名などを表示。`align` にかかわらず先頭側に揃います。",
    ],
  "Additional classes to apply to the header.": [
    "应用到页眉的额外类名。",
    "ヘッダーに追加するクラス。",
  ],
  "Displays content below the message, such as status or actions. Aligns to the message side.":
    [
      "在消息下方显示内容，例如状态或操作。与消息所在一侧对齐。",
      "メッセージの下にステータスや操作などを表示。メッセージ側に揃います。",
    ],
  "Additional classes to apply to the footer.": [
    "应用到页脚的额外类名。",
    "フッターに追加するクラス。",
  ],
} satisfies PageTranslations
