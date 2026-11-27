import type { PageTranslations } from "./types.ts"

export default {
  "`Trace` is a list of lines. Each line has an icon, a title, and an optional description and status. A line can expand to show more detail, link to a page, or open a dialog or sheet.":
    [
      "`Trace` 是由多行组成的列表。每行有图标、标题，以及可选的描述和状态。一行可以展开显示更多细节、链接到页面，或打开对话框或 Sheet。",
      "`Trace` は行のリストです。各行にはアイコンとタイトルがあり、説明とステータスを付けることもできます。行は展開して詳細を表示したり、ページにリンクしたり、ダイアログや Sheet を開いたりできます。",
    ],
  "Every line has the same shape, so reasoning, tool calls, sources and plans built from `Trace` look and behave the same.":
    [
      "每行结构相同，所以用 `Trace` 构建的推理、工具调用、来源和计划，外观和行为都一致。",
      "どの行も同じ形なので、`Trace` で作った推論、ツール呼び出し、ソース、プランは見た目も動作も揃います。",
    ],
  "Use `Trace` for the steps an agent takes, like calling a tool, running a subagent or editing a file. Use [Message](/docs/components/base/message) for its reply, and [Marker](/docs/components/base/marker) for notes and dividers between turns.":
    [
      "用 `Trace` 展示智能体执行的步骤，比如调用工具、运行子智能体或编辑文件。用 [Message](/docs/components/base/message) 展示它的回复，用 [Marker](/docs/components/base/marker) 展示回合之间的备注和分隔。",
      "`Trace` は、ツールの呼び出し、サブエージェントの実行、ファイルの編集など、エージェントが行うステップに使います。返信には [Message](/docs/components/base/message) を、ターン間のメモや区切りには [Marker](/docs/components/base/marker) を使います。",
    ],
  "Built with Trace": ["基于 Trace 构建", "Trace で作られたもの"],
  "Every pattern below is a composition of `Trace` parts. See [AI Elements](/docs/ai-elements) for examples and code.":
    [
      "下面每种模式都由 `Trace` 的各部分组合而成。示例和代码见 [AI Elements](/docs/ai-elements)。",
      "以下のパターンはすべて `Trace` のパーツを組み合わせたものです。例とコードは [AI Elements](/docs/ai-elements) を参照してください。",
    ],
  Shows: ["展示内容", "表示内容"],
  "[Chain of Thought](/docs/ai-elements/base/chain-of-thought)": [
    "[Chain of Thought](/docs/ai-elements/base/chain-of-thought)",
    "[Chain of Thought](/docs/ai-elements/base/chain-of-thought)",
  ],
  "A summary that expands into the steps behind it.": [
    "一条摘要，展开后显示背后的步骤。",
    "展開すると背後のステップが表示される要約。",
  ],
  "[Plan](/docs/ai-elements/base/plan)": [
    "[Plan](/docs/ai-elements/base/plan)",
    "[Plan](/docs/ai-elements/base/plan)",
  ],
  "The steps the agent plans to take, and how far it has got.": [
    "智能体计划执行的步骤，以及当前进度。",
    "エージェントが予定しているステップと、その進み具合。",
  ],
  "[Queue](/docs/ai-elements/base/queue)": [
    "[Queue](/docs/ai-elements/base/queue)",
    "[Queue](/docs/ai-elements/base/queue)",
  ],
  "The agent's todo list, split into what is left and what is done.": [
    "智能体的待办列表，分为未完成和已完成。",
    "残りと完了に分けた、エージェントの ToDo リスト。",
  ],
  "[Reasoning](/docs/ai-elements/base/reasoning)": [
    "[Reasoning](/docs/ai-elements/base/reasoning)",
    "[Reasoning](/docs/ai-elements/base/reasoning)",
  ],
  "The agent's thinking as it streams.": [
    "智能体流式输出的思考过程。",
    "ストリーミングされるエージェントの思考。",
  ],
  "[Sources](/docs/ai-elements/base/sources)": [
    "[Sources](/docs/ai-elements/base/sources)",
    "[Sources](/docs/ai-elements/base/sources)",
  ],
  "The links the agent used for a reply.": [
    "智能体回复时用到的链接。",
    "エージェントが返信に使ったリンク。",
  ],
  "[Stack Trace](/docs/ai-elements/base/stack-trace)": [
    "[Stack Trace](/docs/ai-elements/base/stack-trace)",
    "[Stack Trace](/docs/ai-elements/base/stack-trace)",
  ],
  "A failed tool call and its stack frames.": [
    "失败的工具调用及其堆栈帧。",
    "失敗したツール呼び出しとそのスタックフレーム。",
  ],
  "[Subagent](/docs/ai-elements/base/subagent)": [
    "[Subagent](/docs/ai-elements/base/subagent)",
    "[Subagent](/docs/ai-elements/base/subagent)",
  ],
  "A subagent run, with its tool calls and result.": [
    "一次子智能体运行，包含其工具调用和结果。",
    "ツール呼び出しと結果を含む、サブエージェントの実行。",
  ],
  "[Task](/docs/ai-elements/base/task)": [
    "[Task](/docs/ai-elements/base/task)",
    "[Task](/docs/ai-elements/base/task)",
  ],
  "The steps the agent takes, as it takes them.": [
    "智能体正在执行的步骤，实时显示。",
    "エージェントが実行中のステップ。",
  ],
  "[Terminal](/docs/ai-elements/base/terminal)": [
    "[Terminal](/docs/ai-elements/base/terminal)",
    "[Terminal](/docs/ai-elements/base/terminal)",
  ],
  "A command the agent runs, with its output as it streams.": [
    "智能体运行的命令，以及流式输出的结果。",
    "エージェントが実行するコマンドと、ストリーミングされる出力。",
  ],
  "[Test Results](/docs/ai-elements/base/test-results)": [
    "[Test Results](/docs/ai-elements/base/test-results)",
    "[Test Results](/docs/ai-elements/base/test-results)",
  ],
  "A test run by the agent, with its suites and failures.": [
    "智能体运行的测试，包含测试套件和失败项。",
    "エージェントが実行したテストと、そのスイートや失敗。",
  ],
  "[Tool](/docs/ai-elements/base/tool)": [
    "[Tool](/docs/ai-elements/base/tool)",
    "[Tool](/docs/ai-elements/base/tool)",
  ],
  "A tool call the agent makes, from input to output.": [
    "智能体发起的工具调用，从输入到输出。",
    "エージェントが行うツール呼び出しの入力から出力まで。",
  ],
  "Use a `TraceLine` for a single step:": [
    "单个步骤用一个 `TraceLine`：",
    "単一のステップには `TraceLine` を使います。",
  ],
  "Wrap the line in a `TraceCollapsible` to show more detail when it expands:":
    [
      "把这一行包在 `TraceCollapsible` 里，展开时显示更多细节：",
      "行を `TraceCollapsible` で囲むと、展開時に詳細を表示できます。",
    ],
  "Use the following composition to build a trace line:": [
    "按以下组合构建一行 Trace：",
    "トレース行は次の構成で作ります。",
  ],
  "`TraceLine` is always the line. To make a line do something, wrap it in that thing's trigger.":
    [
      "`TraceLine` 始终只是这一行本身。要让它能做什么，就把它包在对应功能的触发器里。",
      "`TraceLine` は常に行そのものです。行に動作を持たせるには、その動作のトリガーで囲みます。",
    ],
  "One row for reasoning, tool calls, sources, plans and tasks": [
    "推理、工具调用、来源、计划和任务共用同一种行",
    "推論、ツール呼び出し、ソース、プラン、タスクに共通の行",
  ],
  "Rows that expand, link out, or open a dialog, sheet, drawer or popover": [
    "行可以展开、跳转链接，或打开对话框、Sheet、Drawer 或 Popover",
    "展開、リンク、ダイアログ・Sheet・Drawer・Popover を開く行",
  ],
  "`running`, `error` and `pending` states, with a shimmer while running": [
    "`running`、`error` 和 `pending` 状态，运行时带微光动画",
    "`running`・`error`・`pending` のステータス、実行中はシマー表示",
  ],
  "Nested rows, so a summary expands into steps and a step into its output": [
    "支持嵌套行，摘要可展开为步骤，步骤可展开为输出",
    "ネストした行（要約からステップ、ステップから出力へ展開）",
  ],
  "Works with reasoning, tool and source parts from the AI SDK": [
    "适用于 AI SDK 的 reasoning、tool 和 source 部分",
    "AI SDK の reasoning・tool・source パーツに対応",
  ],
  "Keyboard and screen reader support from the trigger that wraps each row": [
    "由包裹每行的触发器提供键盘和读屏支持",
    "各行を囲むトリガーによるキーボードとスクリーンリーダーのサポート",
  ],
  "Customizable styling through the `className` prop on every part": [
    "每个部分都可通过 `className` 属性自定义样式",
    "すべてのパーツで `className` プロパティによるスタイル調整が可能",
  ],
  "Trace Line": ["Trace 行", "トレース行"],
  "Use a `TraceLine` on its own for a step with no detail to show. It reads as plain text.":
    [
      "没有细节要展示的步骤，单独用一个 `TraceLine` 即可。它读起来就是普通文本。",
      "表示する詳細がないステップには `TraceLine` を単独で使います。プレーンテキストとして読まれます。",
    ],
  Status: ["状态", "ステータス"],
  "Set `status` on `TraceLine` when a step is running, has failed or hasn't started yet.":
    [
      "步骤正在运行、已失败或尚未开始时，在 `TraceLine` 上设置 `status`。",
      "ステップが実行中、失敗、未開始のときは、`TraceLine` に `status` を設定します。",
    ],
  "Use for": ["适用于", "用途"],
  none: ["无", "なし"],
  'Work that is done: "Ran pnpm install".': [
    "已完成的工作：“Ran pnpm install”。",
    "完了した作業：「Ran pnpm install」。",
  ],
  'Work that failed. Say so in the title: "Failed to run pnpm lint".': [
    "失败的工作。在标题里写明：“Failed to run pnpm lint”。",
    "失敗した作業。タイトルにも明記します：「Failed to run pnpm lint」。",
  ],
  'Work in progress. Write the title in the present tense: "Running pnpm build".':
    [
      "进行中的工作。标题用现在进行时：“Running pnpm build”。",
      "進行中の作業。タイトルは現在進行形で書きます：「Running pnpm build」。",
    ],
  'Work that has not started, such as a plan step: "Run pnpm test".': [
    "尚未开始的工作，比如计划中的步骤：“Run pnpm test”。",
    "まだ始まっていない作業（プランのステップなど）：「Run pnpm test」。",
  ],
  "Put secondary text such as a diff stat, a duration or a count in a `TraceDescription` after the `TraceTitle`. It does not truncate.":
    [
      "差异统计、耗时或数量等次要文字，放在 `TraceTitle` 之后的 `TraceDescription` 里。它不会被截断。",
      "差分の統計、所要時間、件数などの補足テキストは、`TraceTitle` の後の `TraceDescription` に入れます。切り詰められません。",
    ],
  "Wrap the line in a `TraceCollapsible` to show more detail when it expands. Put the `TraceLine` inside `TraceCollapsibleTrigger` and the detail in `TraceCollapsibleContent`.":
    [
      "把这一行包在 `TraceCollapsible` 里，展开时显示更多细节。把 `TraceLine` 放进 `TraceCollapsibleTrigger`，细节放进 `TraceCollapsibleContent`。",
      "行を `TraceCollapsible` で囲むと、展開時に詳細を表示できます。`TraceLine` を `TraceCollapsibleTrigger` に、詳細を `TraceCollapsibleContent` に入れます。",
    ],
  "Open State": ["展开状态", "開閉状態"],
  "Rows start closed. Use `defaultOpen` on `TraceCollapsible` to start open, or `open` with `onOpenChange` to control a row.":
    [
      "行默认是收起的。在 `TraceCollapsible` 上用 `defaultOpen` 让它默认展开，或用 `open` 配合 `onOpenChange` 进行受控。",
      "行は閉じた状態で始まります。最初から開くには `TraceCollapsible` に `defaultOpen` を、制御するには `open` と `onOpenChange` を使います。",
    ],
  "To open a row while it streams and let the reader's click win, pass `open ?? running`.":
    [
      "要在流式输出时自动展开，同时让读者的点击优先，传入 `open ?? running`。",
      "ストリーミング中は開き、読み手のクリックを優先させるには `open ?? running` を渡します。",
    ],
  'Wrap the `TraceLine` in an anchor. For a new tab, use an arrow-up-right icon and sr-only "(opens in a new tab)".':
    [
      "把 `TraceLine` 包在一个链接里。在新标签页打开时，使用 arrow-up-right 图标，并加上 sr-only 的“(opens in a new tab)”。",
      "`TraceLine` をアンカーで囲みます。新しいタブで開く場合は arrow-up-right アイコンと、sr-only の「(opens in a new tab)」を付けます。",
    ],
  "Wrap the `TraceLine` in the dialog's trigger. The dialog owns its open state, Escape and focus return.":
    [
      "把 `TraceLine` 包在对话框的触发器里。对话框自己管理展开状态、Escape 键和焦点归还。",
      "`TraceLine` をダイアログのトリガーで囲みます。開閉状態、Escape キー、フォーカスの復帰はダイアログが管理します。",
    ],
  "The same shape as the dialog. Drawer and Popover work the same way.": [
    "结构与对话框相同。Drawer 和 Popover 的用法也一样。",
    "ダイアログと同じ形です。Drawer と Popover も同様に使えます。",
  ],
  "Put rows that sit next to each other in a `Trace`. It also styles any trigger or link that wraps a `TraceLine`.":
    [
      "相邻的行放在一个 `Trace` 里。它也会为包裹 `TraceLine` 的触发器或链接设置样式。",
      "隣り合う行は `Trace` にまとめます。`TraceLine` を囲むトリガーやリンクのスタイルも整えます。",
    ],
  Sources: ["Sources", "Sources"],
  "A collapsible row whose detail is a `Trace` of link rows.": [
    "一个可折叠的行，其细节是由链接行组成的 `Trace`。",
    "詳細がリンク行の `Trace` になっている、折りたたみ可能な行。",
  ],
  "See [Sources](/docs/ai-elements/base/sources) for more examples.": [
    "更多示例见 [Sources](/docs/ai-elements/base/sources)。",
    "その他の例は [Sources](/docs/ai-elements/base/sources) を参照してください。",
  ],
  "Chain of Thought": ["Chain of Thought", "Chain of Thought"],
  "A chain of thought is a collapsible row with step rows inside. Set the parent's status and title from its children.":
    [
      "思维链是一个内含步骤行的可折叠行。根据子项设置父项的状态和标题。",
      "Chain of Thought は、ステップの行を内包する折りたたみ可能な行です。親のステータスとタイトルは子から決めます。",
    ],
  "See [Chain of Thought](/docs/ai-elements/base/chain-of-thought) and [Task](/docs/ai-elements/base/task) for more examples.":
    [
      "更多示例见 [Chain of Thought](/docs/ai-elements/base/chain-of-thought) 和 [Task](/docs/ai-elements/base/task)。",
      "その他の例は [Chain of Thought](/docs/ai-elements/base/chain-of-thought) と [Task](/docs/ai-elements/base/task) を参照してください。",
    ],
  Commit: ["提交", "コミット"],
  "A commit is a collapsible row with a line for each changed file. Say what changed in the title, Added, Edited or Deleted, and put the line counts in the description. Each file opens its diff in a [Sheet](#sheet).":
    [
      "提交是一个可折叠的行，每个改动的文件占一行。在标题里写明改动类型（Added、Edited 或 Deleted），行数放在描述里。每个文件都在 [Sheet](#sheet) 中打开其差异。",
      "コミットは、変更したファイルごとに 1 行を持つ折りたたみ可能な行です。タイトルには Added、Edited、Deleted のいずれかで変更内容を書き、行数は説明に入れます。各ファイルは [Sheet](#sheet) で差分を開きます。",
    ],
  "Whole Turn": ["完整回合", "ターン全体"],
  "Three levels: the turn, a summary, and the rows. Text between steps sits between two `Trace` lists.":
    [
      "三个层级：回合、摘要和行。步骤之间的文字放在两个 `Trace` 列表之间。",
      "ターン、要約、行の 3 階層です。ステップ間のテキストは 2 つの `Trace` リストの間に置きます。",
    ],
  Reasoning: ["Reasoning", "Reasoning"],
  "Render a `reasoning` part from the AI SDK. The row is a `TraceLine` until the first text arrives. See [Open State](#open-state).":
    [
      "渲染 AI SDK 的 `reasoning` 部分。在第一段文字到达之前，这一行是 `TraceLine`。见 [展开状态](#open-state)。",
      "AI SDK の `reasoning` パーツを描画します。最初のテキストが届くまで、行は `TraceLine` です。[開閉状態](#open-state) を参照してください。",
    ],
  "See [Reasoning](/docs/ai-elements/base/reasoning) for more examples.": [
    "更多示例见 [Reasoning](/docs/ai-elements/base/reasoning)。",
    "その他の例は [Reasoning](/docs/ai-elements/base/reasoning) を参照してください。",
  ],
  Tool: ["Tool", "Tool"],
  "Render tool parts from the AI SDK. Map the tool part as in [Tool](/docs/ai-elements/base/tool#states).":
    [
      "渲染 AI SDK 的工具部分。按 [Tool](/docs/ai-elements/base/tool#states) 中的方式映射工具部分。",
      "AI SDK のツールパーツを描画します。ツールパーツは [Tool](/docs/ai-elements/base/tool#states) と同じようにマッピングします。",
    ],
  "See [Tool](/docs/ai-elements/base/tool) for more examples.": [
    "更多示例见 [Tool](/docs/ai-elements/base/tool)。",
    "その他の例は [Tool](/docs/ai-elements/base/tool) を参照してください。",
  ],
  "`Trace` adds no roles of its own. Each line gets its semantics from the element that wraps it.":
    [
      "`Trace` 本身不添加任何角色。每行的语义来自包裹它的元素。",
      "`Trace` 自体はロールを追加しません。各行のセマンティクスは、それを囲む要素から得られます。",
    ],
  "A `TraceLine` on its own is a `span`. It is read as text and is not a tab stop.":
    [
      "单独的 `TraceLine` 是一个 `span`。它按文本读出，不是 Tab 停靠点。",
      "単独の `TraceLine` は `span` です。テキストとして読まれ、タブストップにはなりません。",
    ],
  "Wrap it in a `TraceCollapsibleTrigger` and it becomes a button with `aria-expanded`. Wrap it in a link, or in the trigger for a dialog or sheet, and it takes the keyboard and focus behavior of that element.":
    [
      "包在 `TraceCollapsibleTrigger` 里，它就成为带 `aria-expanded` 的按钮。包在链接里，或包在对话框、Sheet 的触发器里，它就具备该元素的键盘和焦点行为。",
      "`TraceCollapsibleTrigger` で囲むと、`aria-expanded` を持つボタンになります。リンクや、ダイアログ・Sheet のトリガーで囲むと、その要素のキーボード操作とフォーカスの挙動を引き継ぎます。",
    ],
  '`TraceIcon` is hidden from assistive tech, so `TraceTitle` is the accessible name. Write it as a sentence that says what happened, like "Edited trace.tsx", not just "trace.tsx".':
    [
      "`TraceIcon` 对辅助技术隐藏，所以 `TraceTitle` 就是可访问名称。把它写成说明发生了什么的句子，比如“Edited trace.tsx”，而不只是“trace.tsx”。",
      "`TraceIcon` は支援技術から隠されるため、`TraceTitle` がアクセシブルな名前になります。「trace.tsx」だけでなく「Edited trace.tsx」のように、何が起きたかを文で書きます。",
    ],
  'When a link opens a new tab, add "(opens in a new tab)" to the title with `sr-only`.':
    [
      "链接在新标签页打开时，用 `sr-only` 在标题中加上“(opens in a new tab)”。",
      "リンクが新しいタブで開く場合は、`sr-only` でタイトルに「(opens in a new tab)」を加えます。",
    ],
  'Status is shown with color and motion, so put it in the title too. Write "Running pnpm build" while it runs and "Failed to run pnpm build" when it errors.':
    [
      "状态通过颜色和动画表现，所以也要写进标题。运行时写“Running pnpm build”，出错时写“Failed to run pnpm build”。",
      "ステータスは色と動きで示されるため、タイトルにも書きます。実行中は「Running pnpm build」、エラー時は「Failed to run pnpm build」とします。",
    ],
  "The shimmer on a running title stops when the reader prefers reduced motion. The title still says what is happening.":
    [
      "读者偏好减少动态效果时，运行中标题的微光动画会停止。标题仍会说明正在发生什么。",
      "読み手が動きの抑制を設定している場合、実行中のタイトルのシマーは止まります。タイトルには何が起きているかが書かれたままです。",
    ],
  "Inside a [Message Scroller](/docs/components/base/message-scroller), each line is announced once when it is added.":
    [
      "在 [Message Scroller](/docs/components/base/message-scroller) 中，每行在添加时会被播报一次。",
      "[Message Scroller](/docs/components/base/message-scroller) の中では、各行は追加時に一度だけ読み上げられます。",
    ],
  "`TraceCollapsibleContent` mutes its text. If you put a block with a muted background inside it, give the block `text-foreground` so it keeps its contrast. `CodeBlock` sets its own text color.":
    [
      "`TraceCollapsibleContent` 会弱化其中的文字颜色。如果在里面放入带弱化背景的块，给该块加上 `text-foreground` 以保持对比度。`CodeBlock` 会自行设置文字颜色。",
      "`TraceCollapsibleContent` は中のテキストを控えめな色にします。控えめな背景のブロックを入れる場合は、コントラストを保つためにブロックに `text-foreground` を付けます。`CodeBlock` は自身でテキスト色を設定します。",
    ],
  "A list of rows. It also styles any trigger or link that wraps a `TraceLine`.":
    [
      "行的列表。它也会为包裹 `TraceLine` 的触发器或链接设置样式。",
      "行のリスト。`TraceLine` を囲むトリガーやリンクのスタイルも整えます。",
    ],
  "Additional classes to apply to the list.": [
    "应用到列表的额外类名。",
    "リストに適用する追加のクラス。",
  ],
  "One line: an icon and a title. It is a span, so it is not a button or a tab stop. Wrap it in a trigger or a link to make it do something.":
    [
      "一行：图标加标题。它是 span，不是按钮，也不是 Tab 停靠点。包在触发器或链接里才能让它做事。",
      "1 行分：アイコンとタイトル。span なので、ボタンでもタブストップでもありません。動作させるにはトリガーやリンクで囲みます。",
    ],
  "The state of the work the line reports.": [
    "该行所报告工作的状态。",
    "行が示す作業のステータス。",
  ],
  "Additional classes to apply to the line.": [
    "应用到该行的额外类名。",
    "行に適用する追加のクラス。",
  ],
  "A decorative icon slot, hidden from assistive tech. Before the title it names the action; after it, it is the indicator.":
    [
      "装饰性图标位，对辅助技术隐藏。放在标题前表示动作；放在标题后则是指示器。",
      "支援技術から隠される装飾用のアイコンスロット。タイトルの前では動作を表し、後ろではインジケーターになります。",
    ],
  "Additional classes to apply to the icon slot.": [
    "应用到图标位的额外类名。",
    "アイコンスロットに適用する追加のクラス。",
  ],
  "One sentence on one line. It truncates and shimmers while the line is running.":
    [
      "单行的一句话。运行时会截断并显示微光动画。",
      "1 行に収まる 1 文。実行中は切り詰められ、シマー表示になります。",
    ],
  "Additional classes to apply to the title.": [
    "应用到标题的额外类名。",
    "タイトルに適用する追加のクラス。",
  ],
  "Secondary text after the title, such as a count or a duration. It does not truncate.":
    [
      "标题后的次要文字，比如数量或耗时。不会被截断。",
      "タイトルの後の補足テキスト（件数や所要時間など）。切り詰められません。",
    ],
  "Additional classes to apply to the description.": [
    "应用到描述的额外类名。",
    "説明に適用する追加のクラス。",
  ],
  "A row that expands. It accepts the props of [`Collapsible`](/docs/components/base/collapsible).":
    [
      "可展开的行。接受 [`Collapsible`](/docs/components/base/collapsible) 的属性。",
      "展開できる行。[`Collapsible`](/docs/components/base/collapsible) のプロパティを受け付けます。",
    ],
  "The controlled open state. Pass it with `onOpenChange`.": [
    "受控的展开状态。需与 `onOpenChange` 一起传入。",
    "制御された開閉状態。`onOpenChange` と一緒に渡します。",
  ],
  "Whether the row starts open.": [
    "该行是否默认展开。",
    "行を最初から開くかどうか。",
  ],
  "Called when the open state changes.": [
    "展开状态变化时调用。",
    "開閉状態が変わったときに呼ばれます。",
  ],
  "Additional classes to apply to the row.": [
    "应用到该行的额外类名。",
    "行に適用する追加のクラス。",
  ],
  "The button that opens and closes the row. Put a `TraceLine` inside it. It adds a chevron after the line.":
    [
      "展开和收起该行的按钮。在里面放一个 `TraceLine`。它会在行后添加一个箭头。",
      "行を開閉するボタン。中に `TraceLine` を入れます。行の後ろにシェブロンを追加します。",
    ],
  "Additional classes to apply to the trigger.": [
    "应用到触发器的额外类名。",
    "トリガーに適用する追加のクラス。",
  ],
  "The detail of a row that expands.": [
    "可展开行的细节内容。",
    "展開できる行の詳細。",
  ],
  "Keep the detail mounted while closed, so nested rows keep their open state.":
    [
      "收起时保持细节挂载，让嵌套行保留各自的展开状态。",
      "閉じている間も詳細をマウントしたままにし、ネストした行の開閉状態を保ちます。",
    ],
  "Additional classes to apply to the content.": [
    "应用到内容的额外类名。",
    "コンテンツに適用する追加のクラス。",
  ],
} satisfies PageTranslations
