import type { PageTranslations } from "./types.ts"

export default {
  "The `Bubble` component displays framed conversational content. Use it for chat text, short structured output, quoted replies, suggestions, and reactions.":
    [
      "`Bubble` 组件用于显示带边框的对话内容，适合聊天文本、简短的结构化输出、引用回复、建议和表情回应。",
      "`Bubble` コンポーネントは、枠付きの会話コンテンツを表示します。チャットのテキスト、短い構造化出力、引用返信、提案、リアクションに使います。",
    ],
  "For full-featured chat interfaces, use the [`Message`](/docs/components/message) component. `Bubble` is intentionally scoped to the bubble surface. Place avatars, names, timestamps, metadata, and message-level actions in [`Message`](/docs/components/message).":
    [
      "如需功能完整的聊天界面，请使用 [`Message`](/docs/components/message) 组件。`Bubble` 只负责气泡本身，头像、名称、时间戳、元数据和消息级操作请放在 [`Message`](/docs/components/message) 中。",
      "本格的なチャット UI には [`Message`](/docs/components/message) コンポーネントを使ってください。`Bubble` はあえて吹き出し部分だけを担当します。アバター、名前、タイムスタンプ、メタデータ、メッセージ単位の操作は [`Message`](/docs/components/message) に配置します。",
    ],
  "Use the following composition to build a bubble:": [
    "按以下结构组合气泡：",
    "吹き出しは次の構成で組み立てます。",
  ],
  "Use `BubbleGroup` to group consecutive bubbles from the same sender:": [
    "用 `BubbleGroup` 将同一发送者的连续气泡分为一组：",
    "同じ送信者の連続した吹き出しは `BubbleGroup` でまとめます。",
  ],
  "Seven visual variants, from a strong primary bubble to unframed ghost content":
    [
      "七种视觉变体，从醒目的主色气泡到无边框的 ghost 内容",
      "強調されたプライマリの吹き出しから枠のない ghost コンテンツまで、7 種類の見た目のバリアント",
    ],
  "Start and end alignment for sender and receiver bubbles": [
    "发送方和接收方气泡的起始、末尾对齐",
    "送信側と受信側の吹き出しに対応する start・end 揃え",
  ],
  "Reactions that anchor to the bubble edge with configurable side and alignment":
    [
      "表情回应锚定在气泡边缘，可配置方位和对齐方式",
      "吹き出しの端に固定されるリアクション（位置と揃えを設定可能）",
    ],
  "Bubbles size to their content, up to 80% of the container width": [
    "气泡宽度随内容变化，最大为容器宽度的 80%",
    "内容に合わせたサイズ（最大でコンテナ幅の 80%）",
  ],
  "Polymorphic content via `render` for link and button bubbles": [
    "通过 `render` 实现多态内容，可作为链接或按钮气泡",
    "`render` による多態的なコンテンツで、リンクやボタンの吹き出しに対応",
  ],
  "Customizable styling through the `className` prop on every part": [
    "每个部件都可通过 `className` 属性自定义样式",
    "すべてのパーツで `className` プロパティによるスタイルのカスタマイズ",
  ],
  "Use `variant` to change the visual treatment of the bubble.": [
    "用 `variant` 改变气泡的视觉样式。",
    "`variant` で吹き出しの見た目を切り替えます。",
  ],
  "A strong primary bubble, usually for the current user.": [
    "醒目的主色气泡，通常用于当前用户。",
    "強調されたプライマリの吹き出し。主に現在のユーザー用。",
  ],
  "The standard neutral bubble for conversation content.": [
    "用于对话内容的标准中性气泡。",
    "会話コンテンツ用の標準的なニュートラルな吹き出し。",
  ],
  "A lower-emphasis bubble for quiet supporting content.": [
    "强调程度较低的气泡，用于不显眼的辅助内容。",
    "控えめな補足コンテンツ用の、強調を抑えた吹き出し。",
  ],
  "A subtle primary-tinted bubble.": [
    "带淡淡主色调的气泡。",
    "プライマリカラーをうっすら帯びた吹き出し。",
  ],
  "A bordered bubble for secondary or rich content.": [
    "带边框的气泡，用于次要内容或富内容。",
    "補助的なコンテンツやリッチコンテンツ用の枠線付き吹き出し。",
  ],
  "Unframed content for assistant text or rich content.": [
    "无边框内容，用于助手文本或富内容。",
    "アシスタントのテキストやリッチコンテンツ用の枠のないコンテンツ。",
  ],
  "A destructive bubble for error or failed actions.": [
    "表示错误或操作失败的 destructive 气泡。",
    "エラーや失敗した操作を示す destructive の吹き出し。",
  ],
  "A bubble sizes to its content, up to 80% of the container width. The `ghost` variant removes the max-width so assistant text and rich content can span the full row.":
    [
      "气泡宽度随内容变化，最大为容器宽度的 80%。`ghost` 变体取消了最大宽度，让助手文本和富内容可以占满整行。",
      "吹き出しは内容に合わせてサイズが決まり、最大でコンテナ幅の 80% になります。`ghost` バリアントは最大幅を外すため、アシスタントのテキストやリッチコンテンツを行いっぱいに表示できます。",
    ],
  Alignment: ["对齐", "揃え"],
  "Use `align` on `Bubble` to align the bubble to the start or end of the conversation.":
    [
      "在 `Bubble` 上用 `align` 将气泡对齐到对话的起始或末尾。",
      "`Bubble` の `align` で、吹き出しを会話の先頭側または末尾側に揃えます。",
    ],
  align: ["align", "align"],
  "Align the bubble to the start of the conversation.": [
    "将气泡对齐到对话的起始侧。",
    "吹き出しを会話の先頭側に揃えます。",
  ],
  "Align the bubble to the end of the conversation.": [
    "将气泡对齐到对话的末尾侧。",
    "吹き出しを会話の末尾側に揃えます。",
  ],
  "**Note:** When building chat interfaces, you probably want to use alignment on the `Message` component itself, not the `Bubble` component. You can use the `role` prop on the `Message` component to automatically align the bubble to the start or end of the conversation.":
    [
      "**注意：**构建聊天界面时，通常应在 `Message` 组件上设置对齐，而不是在 `Bubble` 组件上。可以用 `Message` 组件的 `role` 属性，自动将气泡对齐到对话的起始或末尾。",
      "**注意：**チャット UI を作る場合、揃えは `Bubble` ではなく `Message` コンポーネント側で指定するのが一般的です。`Message` の `role` プロパティを使うと、吹き出しが会話の先頭側または末尾側に自動で揃います。",
    ],
  "Bubble Group": ["气泡组", "吹き出しのグループ"],
  "Use `BubbleGroup` to group consecutive bubbles from the same sender. Note the `align` prop should be set on the `Bubble` component itself, not the `BubbleGroup` component.":
    [
      "用 `BubbleGroup` 将同一发送者的连续气泡分为一组。注意 `align` 属性应设置在 `Bubble` 组件上，而不是 `BubbleGroup` 组件上。",
      "同じ送信者の連続した吹き出しは `BubbleGroup` でまとめます。`align` プロパティは `BubbleGroup` ではなく `Bubble` 自体に指定してください。",
    ],
  "Links and Buttons": ["链接和按钮", "リンクとボタン"],
  "You can turn a bubble into a link or button by using the `render` prop on `BubbleContent`.":
    [
      "在 `BubbleContent` 上使用 `render` 属性，可以把气泡变成链接或按钮。",
      "`BubbleContent` の `render` プロパティで、吹き出しをリンクやボタンにできます。",
    ],
  Reactions: ["表情回应", "リアクション"],
  'Use `BubbleReactions` for bubble reactions. You can use it to display reactions or quick action buttons. Use `side` and `align` to position the row — `side="top"` anchors it to the upper edge. Reactions overlap the bubble edge, so leave vertical space between rows — the examples below use a larger `gap` for this reason.':
    [
      '用 `BubbleReactions` 显示气泡的表情回应，也可以放置快捷操作按钮。用 `side` 和 `align` 定位这一行，`side="top"` 会将其锚定到上边缘。表情回应会压在气泡边缘上，所以行与行之间要留出垂直间距，下面的示例因此使用了更大的 `gap`。',
      '吹き出しのリアクションには `BubbleReactions` を使います。リアクションやクイックアクションのボタンを表示できます。行の位置は `side` と `align` で指定し、`side="top"` で上端に固定します。リアクションは吹き出しの端に重なるため、行の間に縦の余白を空けてください。以下の例ではそのために大きめの `gap` を使っています。',
    ],
  "Show More / Collapsible": ["展开更多 / 折叠", "もっと見る／折りたたみ"],
  "Long bubble content can be composed with [`Collapsible`](/docs/components/collapsible) to allow for a show more or show less interaction. Use the `CollapsibleTrigger` component to trigger the collapsible content.":
    [
      "较长的气泡内容可以与 [`Collapsible`](/docs/components/collapsible) 组合，实现展开更多或收起的交互。用 `CollapsibleTrigger` 组件触发折叠内容。",
      "長い吹き出しの内容は [`Collapsible`](/docs/components/collapsible) と組み合わせて、「もっと見る」「閉じる」の操作を付けられます。折りたたみ内容の切り替えには `CollapsibleTrigger` コンポーネントを使います。",
    ],
  "Wrap a bubble in a [`Tooltip`](/docs/components/tooltip) to reveal metadata on hover, such as when a message was read.":
    [
      "将气泡包在 [`Tooltip`](/docs/components/tooltip) 中，悬停时显示元数据，例如消息的已读时间。",
      "吹き出しを [`Tooltip`](/docs/components/tooltip) で囲むと、ホバー時にメッセージの既読時刻などのメタデータを表示できます。",
    ],
  "Pair a bubble with a [`Popover`](/docs/components/popover) to surface more information on demand, such as the full error message for a failed action.":
    [
      "将气泡与 [`Popover`](/docs/components/popover) 搭配，按需显示更多信息，例如失败操作的完整错误信息。",
      "吹き出しを [`Popover`](/docs/components/popover) と組み合わせると、失敗した操作の詳しいエラーメッセージなどを必要に応じて表示できます。",
    ],
  "`Bubble` renders the presentational message surface. Keep conversation-level semantics on the surrounding container and follow the guidelines below.":
    [
      "`Bubble` 只渲染展示用的消息外观。对话级的语义请放在外层容器上，并遵循以下准则。",
      "`Bubble` は表示用のメッセージ部分だけを描画します。会話レベルのセマンティクスは外側のコンテナに持たせ、以下のガイドラインに従ってください。",
    ],
  "Labeling Reactions": ["为表情回应添加标签", "リアクションのラベル付け"],
  'Reactions render as a row of emoji. A screen reader reads each glyph with no context, and counters like `+8` are announced as "plus eight". Group the row as a single image with a descriptive `aria-label` so it announces once. `role="img"` also hides the individual emoji from assistive tech, so no `aria-hidden` is needed.':
    [
      '表情回应会渲染成一行 emoji。屏幕阅读器会逐个朗读字符，没有上下文，`+8` 这样的计数会被读成"plus eight"。把这一行作为一张图片分组，并加上描述性的 `aria-label`，让它只朗读一次。`role="img"` 还会对辅助技术隐藏其中的各个 emoji，因此无需 `aria-hidden`。',
      'リアクションは絵文字の並びとして描画されます。スクリーンリーダーは各文字を文脈なしで読み上げ、`+8` のようなカウンターは「plus eight」と読まれます。行全体を 1 つの画像としてまとめ、説明的な `aria-label` を付けると、一度だけ読み上げられます。`role="img"` は個々の絵文字も支援技術から隠すため、`aria-hidden` は不要です。',
    ],
  "When reactions are interactive, render buttons instead and give icon-only buttons an `aria-label`.":
    [
      "表情回应可交互时，改为渲染按钮，并为仅含图标的按钮提供 `aria-label`。",
      "リアクションを操作可能にする場合はボタンとして描画し、アイコンだけのボタンには `aria-label` を付けます。",
    ],
  "Interactive Bubbles": ["可交互气泡", "操作可能な吹き出し"],
  "When a bubble is clickable, render it as a real `<button>` or `<a>` with the `render` prop so it is focusable and exposes the correct role. `BubbleContent` ships a visible focus ring for interactive elements, and the accessible name comes from the bubble text. No extra label is needed.":
    [
      "气泡可点击时，用 `render` 属性将其渲染为真正的 `<button>` 或 `<a>`，使其可获得焦点并暴露正确的角色。`BubbleContent` 为可交互元素提供了可见的焦点环，无障碍名称来自气泡文本，无需额外标签。",
      "吹き出しをクリック可能にする場合は、`render` プロパティで本物の `<button>` または `<a>` として描画し、フォーカスできて正しいロールを持つようにします。`BubbleContent` には操作可能な要素向けの見えるフォーカスリングがあり、アクセシブルな名前は吹き出しのテキストから得られるため、追加のラベルは不要です。",
    ],
  "Meaning Beyond Color": ["不只依赖颜色传达含义", "色だけに頼らない"],
  "Bubble variants signal role and tone with color. Pair them with text, alignment, or icons so meaning is not conveyed by color alone. For a `destructive` bubble, keep the error context in the message text rather than relying on the color treatment.":
    [
      "气泡变体用颜色表示角色和语气。请配合文本、对齐方式或图标，避免只靠颜色传达含义。对于 `destructive` 气泡，应在消息文本中说明错误，而不是只依赖颜色。",
      "吹き出しのバリアントは色で役割やトーンを示します。意味が色だけで伝わることのないよう、テキスト、揃え、アイコンを組み合わせてください。`destructive` の吹き出しでは、色に頼らずエラーの内容をメッセージのテキストに含めます。",
    ],
  "The root bubble wrapper.": ["气泡的根容器。", "吹き出しのルートラッパー。"],
  "The bubble visual treatment.": ["气泡的视觉样式。", "吹き出しの見た目。"],
  "The inline alignment of the bubble.": [
    "气泡在行内方向上的对齐方式。",
    "吹き出しのインライン方向の揃え。",
  ],
  "Additional classes to apply to the root element.": [
    "应用到根元素的额外类名。",
    "ルート要素に追加するクラス。",
  ],
  "The bubble content wrapper.": [
    "气泡的内容容器。",
    "吹き出しのコンテンツラッパー。",
  ],
  "Render the content as a different element such as a link.": [
    "将内容渲染为其他元素，例如链接。",
    "コンテンツをリンクなど別の要素として描画。",
  ],
  "Additional classes to apply to the content element.": [
    "应用到内容元素的额外类名。",
    "コンテンツ要素に追加するクラス。",
  ],
  "Displays overlapped reactions for a bubble.": [
    "显示叠在气泡上的表情回应。",
    "吹き出しに重ねてリアクションを表示。",
  ],
  "The side of the bubble to anchor the reactions.": [
    "表情回应锚定在气泡的哪一侧。",
    "リアクションを固定する吹き出しの辺。",
  ],
  "The inline alignment of the reactions.": [
    "表情回应在行内方向上的对齐方式。",
    "リアクションのインライン方向の揃え。",
  ],
  "Additional classes to apply to the reaction row.": [
    "应用到表情回应行的额外类名。",
    "リアクションの行に追加するクラス。",
  ],
  "Groups consecutive bubbles from the same sender.": [
    "将同一发送者的连续气泡分为一组。",
    "同じ送信者の連続した吹き出しをまとめます。",
  ],
  "Additional classes to apply to the group root.": [
    "应用到分组根元素的额外类名。",
    "グループのルートに追加するクラス。",
  ],
} satisfies PageTranslations
