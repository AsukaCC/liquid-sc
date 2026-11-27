import type { PageTranslations } from "./types.ts"

export default {
  "`CodeBlock` displays code, terminal output, logs and diffs. It has a header with a title and actions, line numbers, wrapping, diff and highlighted lines, and a small size for tool output in a [Trace](/docs/components/base/trace).":
    [
      "`CodeBlock` 用于显示代码、终端输出、日志和差异。它支持带标题和操作的头部、行号、自动换行、差异行和高亮行，还有适合 [Trace](/docs/components/base/trace) 中工具输出的小尺寸。",
      "`CodeBlock` は、コード、ターミナル出力、ログ、差分を表示します。タイトルと操作を置くヘッダー、行番号、折り返し、差分行とハイライト行に加え、[Trace](/docs/components/base/trace) 内のツール出力向けの小さいサイズがあります。",
    ],
  "Syntax highlighting is optional and lives in a separate hook, so a block that only shows plain output stays small.":
    [
      "语法高亮是可选的，放在单独的 hook 里，所以只显示纯文本输出的代码块依然很轻量。",
      "シンタックスハイライトは任意で、別のフックに分かれているため、プレーンな出力だけを表示するブロックは軽量なままです。",
    ],
  "`code-block` also installs `useHighlightedCode` for [syntax highlighting](#syntax-highlighting).":
    [
      "`code-block` 还会安装用于 [语法高亮](#syntax-highlighting) 的 `useHighlightedCode`。",
      "`code-block` は [シンタックスハイライト](#syntax-highlighting) 用の `useHighlightedCode` もインストールします。",
    ],
  "`CodeBlockContent` takes a string or a list of `CodeBlockLine`. Use lines when you need line variants or highlighted tokens.":
    [
      "`CodeBlockContent` 接受字符串或 `CodeBlockLine` 列表。需要行变体或高亮 token 时使用行列表。",
      "`CodeBlockContent` は文字列か `CodeBlockLine` のリストを受け取ります。行のバリアントやハイライトされたトークンが必要なときは行を使います。",
    ],
  "**It streams cheaply.** A string child renders as one text node, and the highlighter tokenizes only the new lines as code arrives.":
    [
      "**流式输出开销小。** 字符串子元素渲染为一个文本节点，代码到达时高亮器只对新增的行做分词。",
      "**ストリーミングが軽い。** 文字列の子要素は 1 つのテキストノードとして描画され、ハイライターはコードが届くたびに新しい行だけをトークン化します。",
    ],
  "**It copies cleanly.** Line numbers and diff markers are left out of a selection, and blank lines survive the copy.":
    [
      "**复制干净。** 选中内容不包含行号和差异标记，空行也会保留。",
      "**きれいにコピーできる。** 行番号と差分マーカーは選択範囲から除かれ、空行もそのままコピーされます。",
    ],
  '**It reads left to right.** The content is always `dir="ltr"`. The header follows the page direction.':
    [
      '**从左到右阅读。** 内容始终为 `dir="ltr"`。头部跟随页面方向。',
      '**左から右に読める。** コンテンツは常に `dir="ltr"` です。ヘッダーはページの方向に従います。',
    ],
  "**It highlights without WASM.** `useHighlightedCode` uses Shiki's JavaScript engine, loads each language on first use and renders ANSI colors in terminal output. On the server, `highlightCode` keeps Shiki out of the client bundle.":
    [
      "**高亮无需 WASM。** `useHighlightedCode` 使用 Shiki 的 JavaScript 引擎，每种语言首次使用时才加载，并能渲染终端输出中的 ANSI 颜色。在服务端，`highlightCode` 让 Shiki 不进入客户端包。",
      "**WASM なしでハイライト。** `useHighlightedCode` は Shiki の JavaScript エンジンを使い、各言語を初回使用時に読み込み、ターミナル出力の ANSI カラーも描画します。サーバーでは `highlightCode` により Shiki をクライアントバンドルから外せます。",
    ],
  "**It fits where code shows up.** Use it in a message, a Markdown fence, a Trace line, Tabs, a Dialog or a `typeset` container.":
    [
      "**适配各种代码出现的位置。** 可用于消息、Markdown 代码围栏、Trace 行、Tabs、Dialog 或 `typeset` 容器中。",
      "**コードが現れる場所に馴染む。** メッセージ、Markdown のコードフェンス、Trace の行、Tabs、Dialog、`typeset` コンテナで使えます。",
    ],
  "**It scrolls by keyboard.** The content is focusable, and floating actions show on focus as well as on hover.":
    [
      "**可用键盘滚动。** 内容可获得焦点，浮动操作在聚焦和悬停时都会显示。",
      "**キーボードでスクロールできる。** コンテンツはフォーカス可能で、フローティングの操作はホバー時だけでなくフォーカス時にも表示されます。",
    ],
  "Pass a string to `CodeBlockContent`. It renders as one text node, so it stays cheap while output streams.":
    [
      "给 `CodeBlockContent` 传入字符串。它渲染为一个文本节点，所以流式输出时开销很小。",
      "`CodeBlockContent` に文字列を渡します。1 つのテキストノードとして描画されるため、出力のストリーミング中も軽量です。",
    ],
  Header: ["头部", "ヘッダー"],
  "`CodeBlockHeader` holds a `CodeBlockTitle` and `CodeBlockActions`. `CodeBlockCopyButton` copies its `value`.":
    [
      "`CodeBlockHeader` 包含 `CodeBlockTitle` 和 `CodeBlockActions`。`CodeBlockCopyButton` 复制它的 `value`。",
      "`CodeBlockHeader` には `CodeBlockTitle` と `CodeBlockActions` を入れます。`CodeBlockCopyButton` は `value` をコピーします。",
    ],
  "A long title truncates. To link the title to a file, wrap `CodeBlockTitle` in an anchor.":
    [
      "过长的标题会被截断。要把标题链接到文件，用链接包住 `CodeBlockTitle`。",
      "長いタイトルは切り詰められます。タイトルをファイルにリンクするには、`CodeBlockTitle` をアンカーで囲みます。",
    ],
  "`CodeBlockActions` holds any number of buttons. For a wrap toggle, keep the state yourself and pass it to `wrap`.":
    [
      "`CodeBlockActions` 可放任意数量的按钮。做换行开关时，自己维护状态并传给 `wrap`。",
      "`CodeBlockActions` にはボタンをいくつでも入れられます。折り返しの切り替えは、状態を自分で持って `wrap` に渡します。",
    ],
  "Floating Actions": ["浮动操作", "フローティングの操作"],
  "Without a header, put `CodeBlockActions` directly inside `CodeBlock`. The actions float at the top end and stay hidden until the block is hovered or focused. They always show on touch screens.":
    [
      "没有头部时，把 `CodeBlockActions` 直接放在 `CodeBlock` 里。操作会浮在顶部末端，悬停或聚焦代码块时才显示。在触屏设备上始终显示。",
      "ヘッダーがない場合は、`CodeBlockActions` を `CodeBlock` の直下に置きます。操作は上端の末尾に浮かび、ブロックにホバーまたはフォーカスするまで隠れています。タッチスクリーンでは常に表示されます。",
    ],
  "Line Numbers": ["行号", "行番号"],
  "Add `lineNumbers` to `CodeBlockContent`. A string child is split into lines, and the numbers are not copied with a selection.":
    [
      "给 `CodeBlockContent` 加上 `lineNumbers`。字符串子元素会按行拆分，选中复制时不包含行号。",
      "`CodeBlockContent` に `lineNumbers` を付けます。文字列の子要素は行に分割され、番号は選択範囲と一緒にコピーされません。",
    ],
  "Start Line": ["起始行", "開始行"],
  "Set `startLine` to number lines from a given line, for a snippet from the middle of a file. The gutter grows to fit the widest number.":
    [
      "设置 `startLine` 从指定行开始编号，适合文件中间的代码片段。行号栏会随最宽的数字变宽。",
      "`startLine` を設定すると、指定した行から番号を振ります。ファイル途中のスニペットに使います。行番号の欄は最も幅の広い番号に合わせて広がります。",
    ],
  Wrap: ["自动换行", "折り返し"],
  "Long lines scroll by default. Add `wrap` to wrap them, which suits tool output and error messages. To let the reader toggle it, see [Actions](#actions).":
    [
      "长行默认横向滚动。加上 `wrap` 让它换行，适合工具输出和错误信息。要让读者自行切换，见 [操作](#actions)。",
      "長い行はデフォルトでスクロールします。`wrap` を付けると折り返され、ツール出力やエラーメッセージに向いています。読み手が切り替えられるようにするには [操作](#actions) を参照してください。",
    ],
  "Highlighted Lines": ["高亮行", "ハイライト行"],
  'Render each line as a `CodeBlockLine` and set `variant="highlighted"` on the lines to call out.':
    [
      '把每行渲染为 `CodeBlockLine`，并在需要突出的行上设置 `variant="highlighted"`。',
      '各行を `CodeBlockLine` として描画し、強調したい行に `variant="highlighted"` を設定します。',
    ],
  Diff: ["差异", "差分"],
  'Set `variant="added"` or `variant="removed"` on a `CodeBlockLine`. Each one adds a `+` or `−` marker.':
    [
      '在 `CodeBlockLine` 上设置 `variant="added"` 或 `variant="removed"`。每种都会添加 `+` 或 `−` 标记。',
      '`CodeBlockLine` に `variant="added"` または `variant="removed"` を設定します。それぞれ `+` か `−` のマーカーが付きます。',
    ],
  Height: ["高度", "高さ"],
  "Cap the height with a `max-h-*` class on `CodeBlockContent`. The content scrolls inside the block.":
    [
      "在 `CodeBlockContent` 上用 `max-h-*` 类限制高度。内容会在代码块内滚动。",
      "`CodeBlockContent` に `max-h-*` クラスを付けて高さを制限します。コンテンツはブロック内でスクロールします。",
    ],
  "`CodeBlockContent` fades its edges with [`scroll-fade`](/docs/utils/scroll-fade) as it scrolls: left and right by default, top and bottom when it wraps. Add `scroll-fade-y` to a capped block that does not wrap.":
    [
      "`CodeBlockContent` 滚动时会用 [`scroll-fade`](/docs/utils/scroll-fade) 淡化边缘：默认淡化左右两侧，换行时淡化上下两侧。对不换行但限制了高度的代码块，加上 `scroll-fade-y`。",
      "`CodeBlockContent` はスクロールに合わせて [`scroll-fade`](/docs/utils/scroll-fade) で端をフェードします。デフォルトは左右、折り返し時は上下です。折り返さずに高さを制限したブロックには `scroll-fade-y` を付けます。",
    ],
  "Show More": ["显示更多", "もっと見る"],
  "`CodeBlockFooter` is a slot below the content. For Show More, cap the content while it is collapsed and put a ghost `xs` `Button` in the footer.":
    [
      "`CodeBlockFooter` 是内容下方的插槽。做“显示更多”时，收起状态下限制内容高度，并在底部放一个 ghost `xs` `Button`。",
      "`CodeBlockFooter` はコンテンツの下のスロットです。「もっと見る」を作るには、折りたたみ中はコンテンツの高さを制限し、フッターに ghost の `xs` `Button` を置きます。",
    ],
  "Max Height": ["最大高度", "最大の高さ"],
  "To keep a long block from taking over the page, raise the cap instead of removing it. The expanded content scrolls, and the edges fade as you scroll.":
    [
      "为避免长代码块占满页面，提高高度上限而不是去掉它。展开后的内容可以滚动，滚动时边缘会淡化。",
      "長いブロックがページを占領しないよう、上限は外さずに引き上げます。展開したコンテンツはスクロールでき、スクロール時に端がフェードします。",
    ],
  Size: ["尺寸", "サイズ"],
  'Use `size="sm"` for tool and [Trace](#trace) output. It has tighter padding and `text-xs` text.':
    [
      '工具输出和 [Trace](#trace) 输出用 `size="sm"`。内边距更紧凑，文字为 `text-xs`。',
      'ツールや [Trace](#trace) の出力には `size="sm"` を使います。余白が詰まり、テキストは `text-xs` になります。',
    ],
  'Use `variant="destructive"` for errors and failed output.': [
    '错误和失败的输出用 `variant="destructive"`。',
    'エラーや失敗した出力には `variant="destructive"` を使います。',
  ],
  'Put a `CodeBlock` with `size="sm"` in `TraceCollapsibleContent` for tool and terminal output. Add `wrap` and a `max-h-64` class to `CodeBlockContent` so long output wraps and scrolls inside the trace. The block sets its own text color, so `TraceCollapsibleContent` does not mute it.':
    [
      '工具和终端输出，在 `TraceCollapsibleContent` 里放一个 `size="sm"` 的 `CodeBlock`。给 `CodeBlockContent` 加上 `wrap` 和 `max-h-64` 类，让长输出在 Trace 内换行并滚动。代码块自行设置文字颜色，所以不会被 `TraceCollapsibleContent` 弱化。',
      'ツールやターミナルの出力には、`TraceCollapsibleContent` の中に `size="sm"` の `CodeBlock` を置きます。`CodeBlockContent` に `wrap` と `max-h-64` クラスを付けると、長い出力がトレース内で折り返されてスクロールします。ブロックは自身でテキスト色を設定するため、`TraceCollapsibleContent` によって控えめな色になりません。',
    ],
  "Show several files with [Tabs](/docs/components/base/tabs), one `CodeBlock` in each `TabsContent`.":
    [
      "用 [Tabs](/docs/components/base/tabs) 展示多个文件，每个 `TabsContent` 里放一个 `CodeBlock`。",
      "複数のファイルは [Tabs](/docs/components/base/tabs) で表示し、各 `TabsContent` に `CodeBlock` を 1 つずつ置きます。",
    ],
  "Put a `CodeBlock` between paragraphs inside a [Message](/docs/components/base/message).":
    [
      "在 [Message](/docs/components/base/message) 中的段落之间放一个 `CodeBlock`。",
      "[Message](/docs/components/base/message) の中で、段落の間に `CodeBlock` を置きます。",
    ],
  Typeset: ["Typeset", "Typeset"],
  "A `CodeBlock` inside a [`typeset`](/docs/typeset) container keeps its own styles and gets the same space above as a paragraph.":
    [
      "放在 [`typeset`](/docs/typeset) 容器中的 `CodeBlock` 保留自己的样式，上方间距与段落相同。",
      "[`typeset`](/docs/typeset) コンテナ内の `CodeBlock` は自身のスタイルを保ち、上に段落と同じ余白が付きます。",
    ],
  "To enable RTL support in shadcn/ui, see the [RTL configuration guide](/docs/rtl). Code always reads left to right. The header follows the page direction.":
    [
      "要在 shadcn/ui 中启用 RTL 支持，请参阅 [RTL 配置指南](/docs/rtl)。代码始终从左到右阅读。头部跟随页面方向。",
      "shadcn/ui で RTL サポートを有効にするには、[RTL 設定ガイド](/docs/rtl) を参照してください。コードは常に左から右に読まれます。ヘッダーはページの方向に従います。",
    ],
  "Syntax Highlighting": ["语法高亮", "シンタックスハイライト"],
  "`useHighlightedCode` highlights with [Shiki](https://shiki.style) and returns one React node per line for `CodeBlockLine`.":
    [
      "`useHighlightedCode` 使用 [Shiki](https://shiki.style) 进行高亮，并为 `CodeBlockLine` 每行返回一个 React 节点。",
      "`useHighlightedCode` は [Shiki](https://shiki.style) でハイライトし、`CodeBlockLine` 用に 1 行につき 1 つの React ノードを返します。",
    ],
  "Shiki uses its JavaScript regex engine, so there is no WASM to load.": [
    "Shiki 使用其 JavaScript 正则引擎，因此无需加载 WASM。",
    "Shiki は JavaScript の正規表現エンジンを使うため、読み込む WASM はありません。",
  ],
  Languages: ["语言", "言語"],
  "Each language loads the first time it is used. Edit the list in `lib/highlighter.tsx`. A language that is not in the list renders as plain text.":
    [
      "每种语言在首次使用时加载。在 `lib/highlighter.tsx` 中编辑列表。不在列表中的语言按纯文本渲染。",
      "各言語は初回使用時に読み込まれます。リストは `lib/highlighter.tsx` で編集します。リストにない言語はプレーンテキストとして描画されます。",
    ],
  "The list ships with `bash`, `css`, `diff`, `html`, `javascript`, `json`, `jsx`, `markdown`, `python`, `sql`, `tsx`, `typescript` and `yaml`, plus aliases such as `ts`, `js`, `sh` and `yml`.":
    [
      "列表默认包含 `bash`、`css`、`diff`、`html`、`javascript`、`json`、`jsx`、`markdown`、`python`、`sql`、`tsx`、`typescript` 和 `yaml`，以及 `ts`、`js`、`sh`、`yml` 等别名。",
      "リストには `bash`、`css`、`diff`、`html`、`javascript`、`json`、`jsx`、`markdown`、`python`、`sql`、`tsx`、`typescript`、`yaml` と、`ts`、`js`、`sh`、`yml` などのエイリアスが含まれています。",
    ],
  "Terminal Output": ["终端输出", "ターミナル出力"],
  'Pass `"ansi"` as the language to render the colors in terminal output. Without it, escape codes show as text.':
    [
      '把语言设为 `"ansi"`，即可渲染终端输出中的颜色。否则转义码会按文本显示。',
      '言語に `"ansi"` を渡すと、ターミナル出力の色が描画されます。指定しないと、エスケープコードがテキストとして表示されます。',
    ],
  "ANSI colors do not carry from one line to the next.": [
    "ANSI 颜色不会延续到下一行。",
    "ANSI カラーは次の行に引き継がれません。",
  ],
  "Server Rendering": ["服务端渲染", "サーバーレンダリング"],
  "`highlightCode` is async and works in a Server Component, so Shiki stays out of the client bundle.":
    [
      "`highlightCode` 是异步的，可在 Server Component 中使用，让 Shiki 不进入客户端包。",
      "`highlightCode` は非同期で Server Component 内で動作するため、Shiki をクライアントバンドルから外せます。",
    ],
  Streaming: ["流式输出", "ストリーミング"],
  "While the code streams, the hook tokenizes only the new lines, starting where the last line left off. Lines that did not change keep the same nodes, so React skips them.":
    [
      "代码流式输出时，hook 只对新增的行做分词，从上一行结束处继续。未变化的行保留相同的节点，React 会跳过它们。",
      "コードのストリーミング中、フックは前回の最終行の続きから新しい行だけをトークン化します。変わらない行は同じノードを保つため、React はそれらをスキップします。",
    ],
  Markdown: ["Markdown", "Markdown"],
  "Render the message with [Streamdown](https://streamdown.ai) and route fenced code to a `CodeBlock` with `components.code`. Streamdown sets `data-block` on fenced code only, so inline code stays inline.":
    [
      "用 [Streamdown](https://streamdown.ai) 渲染消息，并通过 `components.code` 把代码围栏交给 `CodeBlock`。Streamdown 只在代码围栏上设置 `data-block`，所以行内代码仍保持行内。",
      "メッセージは [Streamdown](https://streamdown.ai) で描画し、`components.code` でコードフェンスを `CodeBlock` に渡します。Streamdown はコードフェンスにだけ `data-block` を設定するため、インラインコードはインラインのままです。",
    ],
  "`useIsCodeFenceIncomplete` returns `true` until the closing fence arrives. Use it to disable the copy button while the code is incomplete. It only works when Streamdown gets `isAnimating`, so pass `isAnimating` while the message streams.":
    [
      "`useIsCodeFenceIncomplete` 在闭合围栏到达前返回 `true`。用它在代码不完整时禁用复制按钮。只有 Streamdown 收到 `isAnimating` 时才生效，所以在消息流式输出期间要传入 `isAnimating`。",
      "`useIsCodeFenceIncomplete` は閉じるフェンスが届くまで `true` を返します。コードが不完全な間、コピーボタンを無効にするのに使います。Streamdown が `isAnimating` を受け取っているときだけ機能するので、メッセージのストリーミング中は `isAnimating` を渡します。",
    ],
  '`CodeBlockContent` is a `pre` with a `code` element and always sets `dir="ltr"`, so code reads left to right on an RTL page.':
    [
      '`CodeBlockContent` 是包含 `code` 元素的 `pre`，并始终设置 `dir="ltr"`，因此在 RTL 页面上代码也从左到右阅读。',
      '`CodeBlockContent` は `code` 要素を含む `pre` で、常に `dir="ltr"` を設定するため、RTL のページでもコードは左から右に読まれます。',
    ],
  "`CodeBlockContent` has `tabIndex={0}`, so keyboard users can focus it and scroll it. Pass `tabIndex={-1}` to remove the tab stop.":
    [
      "`CodeBlockContent` 带有 `tabIndex={0}`，键盘用户可以聚焦并滚动它。传入 `tabIndex={-1}` 可移除该 Tab 停靠点。",
      "`CodeBlockContent` には `tabIndex={0}` があり、キーボード利用者がフォーカスしてスクロールできます。タブストップを外すには `tabIndex={-1}` を渡します。",
    ],
  "Floating actions show when focus is inside the block, not only on hover, so keyboard users can reach them.":
    [
      "浮动操作在焦点位于代码块内时也会显示，不只在悬停时，方便键盘用户访问。",
      "フローティングの操作はホバー時だけでなく、ブロック内にフォーカスがあるときにも表示されるため、キーボード利用者も操作できます。",
    ],
  "Line numbers are hidden from screen readers.": [
    "行号对读屏软件隐藏。",
    "行番号はスクリーンリーダーから隠されます。",
  ],
  "Diff lines carry a `+` or `−` marker as well as a tint, so the change does not rely on color.":
    [
      "差异行除了着色，还带有 `+` 或 `−` 标记，因此变化不只依赖颜色。",
      "差分行には色に加えて `+` か `−` のマーカーが付くため、変更が色だけに頼りません。",
    ],
  '`CodeBlockCopyButton` is labelled "Copy", and a polite live region announces "Copied" after a successful copy.':
    [
      "`CodeBlockCopyButton` 的标签为“Copy”，复制成功后会通过 polite 实时区域播报“Copied”。",
      "`CodeBlockCopyButton` のラベルは「Copy」で、コピーに成功すると polite なライブリージョンが「Copied」と読み上げます。",
    ],
  "Give a wrap toggle `aria-pressed` so its state is announced.": [
    "给换行开关加上 `aria-pressed`，以便播报其状态。",
    "折り返しの切り替えには `aria-pressed` を付け、状態が読み上げられるようにします。",
  ],
  "Give a Show More button `aria-expanded` and point `aria-controls` at the `id` of `CodeBlockContent`.":
    [
      "给“显示更多”按钮加上 `aria-expanded`，并让 `aria-controls` 指向 `CodeBlockContent` 的 `id`。",
      "「もっと見る」ボタンには `aria-expanded` を付け、`aria-controls` で `CodeBlockContent` の `id` を指定します。",
    ],
  "The surface that holds the header, the content and the footer.": [
    "包含头部、内容和底部的容器。",
    "ヘッダー、コンテンツ、フッターを収めるサーフェス。",
  ],
  "The tone of the block.": ["代码块的色调。", "ブロックのトーン。"],
  '`"sm"` has tighter padding and `text-xs` code, for tool output.': [
    '`"sm"` 内边距更紧凑，代码为 `text-xs`，适合工具输出。',
    '`"sm"` は余白が詰まり、コードが `text-xs` になります。ツール出力向け。',
  ],
  "Additional classes to apply to the block.": [
    "应用到代码块的额外类名。",
    "ブロックに適用する追加のクラス。",
  ],
  "A row above the content for a title and actions.": [
    "内容上方放置标题和操作的一行。",
    "コンテンツの上にある、タイトルと操作用の行。",
  ],
  "Additional classes to apply to the header.": [
    "应用到头部的额外类名。",
    "ヘッダーに適用する追加のクラス。",
  ],
  "A filename or a label, with an optional icon. It truncates.": [
    "文件名或标签，可带图标。会被截断。",
    "ファイル名またはラベル（アイコンは任意）。切り詰められます。",
  ],
  "Additional classes to apply to the title.": [
    "应用到标题的额外类名。",
    "タイトルに適用する追加のクラス。",
  ],
  "Holds buttons at the end of the header. As a direct child of `CodeBlock`, it floats.":
    [
      "放在头部末端的按钮容器。作为 `CodeBlock` 的直接子元素时会浮动显示。",
      "ヘッダーの末尾にボタンを並べます。`CodeBlock` の直接の子にすると浮かんで表示されます。",
    ],
  "Additional classes to apply to the actions.": [
    "应用到操作区的额外类名。",
    "操作エリアに適用する追加のクラス。",
  ],
  "A ghost icon button that copies `value` to the clipboard. It accepts the props of [`Button`](/docs/components/base/button).":
    [
      "把 `value` 复制到剪贴板的 ghost 图标按钮。接受 [`Button`](/docs/components/base/button) 的属性。",
      "`value` をクリップボードにコピーする ghost のアイコンボタン。[`Button`](/docs/components/base/button) のプロパティを受け付けます。",
    ],
  "Required. The text to copy.": [
    "必填。要复制的文本。",
    "必須。コピーするテキスト。",
  ],
  "Additional classes to apply to the button.": [
    "应用到按钮的额外类名。",
    "ボタンに適用する追加のクラス。",
  ],
  "The `pre` that scrolls or wraps.": [
    "可滚动或换行的 `pre`。",
    "スクロールまたは折り返す `pre`。",
  ],
  "A string, or a list of `CodeBlockLine`.": [
    "字符串，或 `CodeBlockLine` 列表。",
    "文字列、または `CodeBlockLine` のリスト。",
  ],
  "Wrap long lines instead of scrolling.": [
    "长行换行而不是滚动。",
    "長い行をスクロールせずに折り返します。",
  ],
  "Number each line. A string child is split into lines.": [
    "为每行编号。字符串子元素会按行拆分。",
    "各行に番号を振ります。文字列の子要素は行に分割されます。",
  ],
  "The number of the first line, when `lineNumbers` is set.": [
    "设置 `lineNumbers` 时第一行的行号。",
    "`lineNumbers` 設定時の最初の行の番号。",
  ],
  "Makes the content focusable so it can be scrolled by keyboard.": [
    "让内容可获得焦点，以便用键盘滚动。",
    "コンテンツをフォーカス可能にし、キーボードでスクロールできるようにします。",
  ],
  "Additional classes to apply to the content, such as `max-h-72`.": [
    "应用到内容的额外类名，比如 `max-h-72`。",
    "コンテンツに適用する追加のクラス（`max-h-72` など）。",
  ],
  "One line of code.": ["一行代码。", "コードの 1 行。"],
  "The state of the line.": ["该行的状态。", "行の状態。"],
  "Additional classes to apply to the line.": [
    "应用到该行的额外类名。",
    "行に適用する追加のクラス。",
  ],
  "A row below the content, such as for a Show More button.": [
    "内容下方的一行，比如放“显示更多”按钮。",
    "コンテンツの下の行（「もっと見る」ボタンなど）。",
  ],
  "Additional classes to apply to the footer.": [
    "应用到底部的额外类名。",
    "フッターに適用する追加のクラス。",
  ],
  useHighlightedCode: ["useHighlightedCode", "useHighlightedCode"],
  "Returns one React node per line. It returns plain lines until the first pass finishes, and for a language that is not in the list.":
    [
      "每行返回一个 React 节点。在首次处理完成前，以及语言不在列表中时，返回纯文本行。",
      "1 行につき 1 つの React ノードを返します。最初の処理が終わるまでと、リストにない言語の場合は、プレーンな行を返します。",
    ],
  Argument: ["参数", "引数"],
  "The code to highlight. A trailing newline is ignored.": [
    "要高亮的代码。末尾的换行会被忽略。",
    "ハイライトするコード。末尾の改行は無視されます。",
  ],
  'A language or alias from `lib/highlighter.tsx`, or `"ansi"`.': [
    '`lib/highlighter.tsx` 中的语言或别名，或 `"ansi"`。',
    '`lib/highlighter.tsx` にある言語またはエイリアス、もしくは `"ansi"`。',
  ],
} satisfies PageTranslations
