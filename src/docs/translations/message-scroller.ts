import type { PageTranslations } from "./types.ts"

export default {
  "What Makes a Great Streaming Chat Experience": [
    "出色的流式聊天体验需要什么",
    "優れたストリーミングチャット体験とは",
  ],
  "Building a chat interface used to be simple. You create an inverted list with an input. Type a message, it appends at the bottom. When a reply comes in, the list grows and scrolls. Done.":
    [
      "构建聊天界面过去很简单：一个倒序列表加一个输入框。输入消息，追加到底部；收到回复，列表变长并滚动。就这样。",
      "かつてチャット UI の構築はシンプルでした。入力欄付きの逆順リストを作り、メッセージを入力すると末尾に追加されます。返信が届けばリストが伸びてスクロールする。それだけでした。",
    ],
  "Streaming breaks that model. Messages arrive in chunks while you may still be reading, scrolling, or looking somewhere else entirely.":
    [
      "流式输出打破了这种模式。消息分块到达，而你可能还在阅读、滚动，或者正在看别处。",
      "ストリーミングはこのモデルを崩します。メッセージは分割して届き、その間ユーザーは読んでいたり、スクロールしていたり、まったく別の場所を見ていたりします。",
    ],
  "Now the challenge is preserving the reader's place while the conversation keeps changing. Get that wrong and the experience feels jumpy: people are pulled to the bottom, lose context, and have to find their way back.":
    [
      "现在的难点是：对话不断变化时，如何保住读者的阅读位置。处理不好，体验就会跳来跳去：用户被拉到底部，丢失上下文，还得自己找回原处。",
      "課題は、会話が変化し続ける中で読み手の位置を保つことです。これを誤ると操作感がガタつき、下端に引き戻されて文脈を見失い、元の場所を探し直すことになります。",
    ],
  "In practice, this comes down to scroll: when to follow, when to hold, and when to let the reader decide. A great streaming chat should:":
    [
      "归根结底，这是滚动问题：何时跟随，何时停住，何时交给读者决定。出色的流式聊天应当：",
      "実際には、これはスクロールの問題に帰着します。いつ追従し、いつ留まり、いつ読み手に委ねるか。優れたストリーミングチャットは次を満たすべきです。",
    ],
  "**Move only when the reader asked to move.** If someone is reading, don’t pull them somewhere else. Auto-scroll should never be the default.":
    [
      "**只在读者要求时移动。** 有人正在阅读时，不要把他拉到别处。自动滚动永远不应是默认行为。",
      "**読み手が求めたときだけ動く。** 読んでいる最中に別の場所へ引っ張らないでください。自動スクロールを既定にすべきではありません。",
    ],
  "**Follow only while they’re following.** If they’re at the live edge, keep the stream in view. If they scroll away, leave them there.":
    [
      "**只在读者跟随时跟随。** 读者位于实时边缘时，让流式内容保持可见；读者滚走后，就让他留在原处。",
      "**読み手が追っている間だけ追従する。** ライブエッジにいるならストリームを表示し続け、スクロールで離れたらその場に留めます。",
    ],
  "**Every interaction is a signal.** Scrolling is not the only one. Selecting text, using the keyboard, opening a link, or searching should all stop the interface from moving.":
    [
      "**每次交互都是信号。** 滚动不是唯一的信号。选中文本、使用键盘、打开链接或搜索，都应让界面停止移动。",
      "**あらゆる操作がシグナル。** スクロールだけではありません。テキストの選択、キーボード操作、リンクを開く、検索するといった操作でも画面の移動を止めるべきです。",
    ],
  "**Start a new turn near the top of the viewport.** This gives the new turn somewhere it can be read from the beginning.":
    [
      "**新一轮对话从视口顶部附近开始。** 这样新一轮内容可以从头读起。",
      "**新しいターンはビューポート上部付近から始める。** そうすれば新しいターンを最初から読めます。",
    ],
  "**Then stream in the answer.** The answer should grow into the screen, not immediately push everything away.":
    [
      "**然后流式输出回答。** 回答应在屏幕中逐渐展开，而不是立刻把所有内容推走。",
      "**続いて回答をストリーミングする。** 回答は画面内で伸びていくべきで、すぐに他の内容を押し出してはいけません。",
    ],
  "**Keep part of the previous conversation in context.** The prompt and reply should stay visually connected, and enough of the previous turn should remain visible so the reader knows where they are.":
    [
      "**保留部分上一轮对话作为上下文。** 提问和回复在视觉上应保持关联，并让上一轮露出足够多的内容，让读者知道自己在哪。",
      "**直前の会話の一部を文脈として残す。** プロンプトと返信を視覚的につなげ、直前のターンを十分に見せて、読み手が現在地を把握できるようにします。",
    ],
  "**Let new content arrive offscreen.** The conversation can keep streaming without changing what the reader is looking at.":
    [
      "**让新内容在屏幕外到达。** 对话可以继续流式输出，而不改变读者正在看的内容。",
      "**新しいコンテンツは画面外で届くようにする。** 読み手が見ている内容を変えずに、会話はストリーミングを続けられます。",
    ],
  "**Show what’s happening out of view.** Make it clear when a response is still streaming or when new messages have arrived.":
    [
      "**显示视野外发生的事。** 清楚提示回复仍在流式输出，或有新消息到达。",
      "**見えていない場所の状況を示す。** 応答がまだストリーミング中であることや、新しいメッセージが届いたことを明示します。",
    ],
  "**Make it easy to return to the latest reply.** A “Jump to latest” action should bring the reader back and resume following.":
    [
      "**让回到最新回复变得容易。** “跳到最新”操作应把读者带回来，并恢复跟随。",
      "**最新の返信へ簡単に戻れるようにする。** 「最新へ移動」操作で読み手を連れ戻し、追従を再開します。",
    ],
  "**Let people jump anywhere in the conversation.** Long threads need message links, search, unread markers, and direct navigation.":
    [
      "**让用户跳到对话的任意位置。** 长对话需要消息链接、搜索、未读标记和直接导航。",
      "**会話のどこへでも移動できるようにする。** 長いスレッドには、メッセージへのリンク、検索、未読マーカー、直接ナビゲーションが必要です。",
    ],
  "**Reopen where the reader left off.** A saved conversation should open at the last meaningful turn. Often this is the last user message. Not the absolute bottom.":
    [
      "**在读者离开的地方重新打开。** 保存的对话应打开在最后一个有意义的轮次，通常是用户的最后一条消息，而不是最底部。",
      "**読み手が離れた場所から再開する。** 保存された会話は、最後の意味のあるターンで開くべきです。多くの場合はユーザーの最後のメッセージで、最下部ではありません。",
    ],
  "**Keep the reader’s place when layout changes.** Images load. Markdown expands. Code blocks render. Older messages appear above. None of that should make the reader lose their place.":
    [
      "**布局变化时保住读者的位置。** 图片加载、Markdown 展开、代码块渲染、旧消息出现在上方，这些都不应让读者丢失位置。",
      "**レイアウトが変わっても読み手の位置を保つ。** 画像の読み込み、Markdown の展開、コードブロックの描画、上方への古いメッセージの追加。いずれでも位置を見失わせてはいけません。",
    ],
  "**Handle interruptions without stealing position.** Stopping, retrying, regenerating, branching, or errors should not unexpectedly move the conversation.":
    [
      "**处理中断时不抢占位置。** 停止、重试、重新生成、分支或出错，都不应意外移动对话。",
      "**中断時に位置を奪わない。** 停止、再試行、再生成、分岐、エラーによって会話が予期せず動いてはいけません。",
    ],
  "**Stay responsive in long threads.** Streaming text, markdown, code, images, and long history should still feel responsive.":
    [
      "**长对话中保持流畅。** 流式文本、Markdown、代码、图片和很长的历史记录，都应保持响应迅速。",
      "**長いスレッドでも軽快に動く。** ストリーミングされるテキスト、Markdown、コード、画像、長い履歴があっても、応答性を保つべきです。",
    ],
  "**Be accessible without the noise.** Keep the transcript navigable, preserve keyboard focus, and announce important events at a comfortable pace.":
    [
      "**无障碍，但不嘈杂。** 让对话记录可导航，保留键盘焦点，并以舒适的节奏播报重要事件。",
      "**ノイズなくアクセシブルに。** トランスクリプトをナビゲート可能にし、キーボードフォーカスを保ち、重要なイベントを適度なペースで読み上げます。",
    ],
  "**Never move the reader against their intent.**": [
    "**永远不要违背读者意图移动视图。**",
    "**読み手の意図に反して決して動かさない。**",
  ],
  "MessageScroller is a chat transcript scroller built for these behaviors. `MessageScrollerProvider` owns the scroll state and transcript-row behavior: opening position, streamed output, new-turn anchoring, prepended history, visibility, and scroll controls. `MessageScroller` is the styled frame that renders inside it.":
    [
      "MessageScroller 是为这些行为构建的聊天记录滚动容器。`MessageScrollerProvider` 负责滚动状态和记录行的行为：打开位置、流式输出、新轮次锚定、在前面插入历史、可见性和滚动控制。`MessageScroller` 是渲染在其中的带样式框架。",
      "MessageScroller は、こうした挙動のために作られたチャットトランスクリプト用のスクローラーです。`MessageScrollerProvider` がスクロール状態と行の挙動（初期位置、ストリーミング出力、新しいターンのアンカー、履歴の先頭追加、可視性、スクロール操作）を管理します。`MessageScroller` はその中に描画されるスタイル付きのフレームです。",
    ],
  "MessageScroller is scoped to the scroll viewport. It does not own messages, AI state, transport, persistence, branching, or model state. Your product code stays focused on composing messages, markers, tools, attachments, and prompt inputs.":
    [
      "MessageScroller 的作用范围仅限滚动视口。它不管理消息、AI 状态、传输、持久化、分支或模型状态。你的产品代码只需专注于组合消息、标记、工具、附件和输入框。",
      "MessageScroller の対象はスクロールビューポートに限られます。メッセージ、AI の状態、通信、永続化、分岐、モデルの状態は扱いません。プロダクトのコードは、メッセージ、マーカー、ツール、添付ファイル、プロンプト入力の組み立てに集中できます。",
    ],
  "It gives you the scroll behavior that chat needs, without taking over the rest of the chat UI. And it stays fast, even in long conversations with rich markdown.":
    [
      "它提供聊天所需的滚动行为，而不接管聊天界面的其他部分。即使在包含丰富 Markdown 的长对话中，它也依然很快。",
      "チャットに必要なスクロール挙動を提供しつつ、チャット UI の他の部分には踏み込みません。リッチな Markdown を含む長い会話でも高速です。",
    ],
  "`MessageScroller` fills its parent, so place it inside a height-constrained container.":
    [
      "`MessageScroller` 会填满父元素，因此请把它放在有高度限制的容器中。",
      "`MessageScroller` は親要素いっぱいに広がるため、高さが制限されたコンテナ内に配置してください。",
    ],
  "**`MessageScrollerProvider`** — the headless root. Owns scroll state and the behavior props for opening position, auto-scroll, anchoring, scroll commands, and visibility tracking.":
    [
      "**`MessageScrollerProvider`**：无样式的根组件。管理滚动状态，以及打开位置、自动滚动、锚定、滚动命令和可见性追踪等行为属性。",
      "**`MessageScrollerProvider`**：ヘッドレスなルート。スクロール状態と、初期位置、自動スクロール、アンカー、スクロールコマンド、可視性の追跡に関する挙動の props を持ちます。",
    ],
  "**`MessageScroller`** — the styled frame. Lays out the viewport, content, and controls inside the provider.":
    [
      "**`MessageScroller`**：带样式的框架。在 provider 内布局视口、内容和控件。",
      "**`MessageScroller`**：スタイル付きのフレーム。プロバイダー内でビューポート、コンテンツ、コントロールをレイアウトします。",
    ],
  "**`MessageScrollerViewport`** — the scrollable element. Receives native scroll events and preserves the visible row when older messages are prepended.":
    [
      "**`MessageScrollerViewport`**：可滚动元素。接收原生滚动事件，并在前面插入旧消息时保持当前可见的行。",
      "**`MessageScrollerViewport`**：スクロール可能な要素。ネイティブのスクロールイベントを受け取り、古いメッセージが先頭に追加されたときに表示中の行を維持します。",
    ],
  "**`MessageScrollerContent`** — the transcript container. Holds the rows and provides the live-region defaults for new messages.":
    [
      "**`MessageScrollerContent`**：记录容器。承载各行，并为新消息提供默认的 live region 设置。",
      "**`MessageScrollerContent`**：トランスクリプトのコンテナ。行を保持し、新しいメッセージ向けのライブリージョンの既定値を提供します。",
    ],
  '**`MessageScrollerItem`** — the transcript row boundary. Wrap every direct child of the content so the scroller can measure, anchor, preserve position, track visibility, and jump to it. An item can be a message, marker, typing indicator, separator, join/leave event, or "load earlier" row.':
    [
      "**`MessageScrollerItem`**：记录行的边界。content 的每个直接子元素都要用它包裹，滚动容器才能测量、锚定、保持位置、追踪可见性并跳转到该行。一个 item 可以是消息、标记、输入中提示、分隔线、加入/离开事件或“加载更早消息”行。",
      "**`MessageScrollerItem`**：トランスクリプトの行の境界。コンテンツの直接の子はすべてこれで囲み、スクローラーが計測、アンカー、位置の保持、可視性の追跡、ジャンプを行えるようにします。アイテムには、メッセージ、マーカー、入力中インジケーター、区切り線、参加・退出イベント、「以前を読み込む」行などがあります。",
    ],
  "**`MessageScrollerButton`** — the scroll control. Scrolls to the start or end of the transcript and is inert until there is content in its direction.":
    [
      "**`MessageScrollerButton`**：滚动控件。滚动到记录的开头或末尾，在该方向没有内容前处于 inert 状态。",
      "**`MessageScrollerButton`**：スクロール操作。トランスクリプトの先頭または末尾へスクロールし、その方向にコンテンツがあるまでは inert になります。",
    ],
  "Core Concepts": ["核心概念", "基本概念"],
  "Anchoring Turns": ["锚定轮次", "ターンのアンカー"],
  "A turn is the part of the conversation that starts a new exchange. In a simple AI chat, that is usually the user's message and the assistant reply that follows.":
    [
      "轮次是对话中开启一次新交流的部分。在简单的 AI 聊天中，通常就是用户的消息及其后的助手回复。",
      "ターンとは、新しいやり取りを始める会話の一部です。シンプルな AI チャットでは、通常ユーザーのメッセージとそれに続くアシスタントの返信を指します。",
    ],
  "An anchor is the row the viewport should treat as the start of that turn. Mark that row with `scrollAnchor`. When a new anchor is appended, the viewport moves it near the top and keeps a peek of the previous item above it, so the new turn does not feel detached from its context.":
    [
      "锚点是视口应视为该轮次起点的那一行。用 `scrollAnchor` 标记这一行。追加新锚点时，视口会把它移到顶部附近，并在其上方露出上一项的一部分，让新轮次不显得脱离上下文。",
      "アンカーは、ビューポートがそのターンの始まりとして扱う行です。その行に `scrollAnchor` を付けます。新しいアンカーが追加されると、ビューポートはそれを上部付近へ移動し、上に直前のアイテムを少し見せるので、新しいターンが文脈から切り離されて見えません。",
    ],
  "Scroll anchors are not tied to message role. You can turn any row into an anchor: a user message, a system marker, a handoff event, or anything else that starts a meaningful turn. `MessageScroller` only needs to know which row should anchor the viewport.":
    [
      "滚动锚点与消息角色无关。任何行都可以成为锚点：用户消息、系统标记、交接事件，或任何开启有意义轮次的内容。`MessageScroller` 只需知道哪一行用来锚定视口。",
      "スクロールアンカーはメッセージのロールに依存しません。ユーザーメッセージ、システムマーカー、引き継ぎイベントなど、意味のあるターンを始める行ならどれでもアンカーにできます。`MessageScroller` が知る必要があるのは、どの行でビューポートをアンカーするかだけです。",
    ],
  "In the following example, the user's message is anchored. When you send a new message, the viewport anchors it near the top and appends the assistant reply below it. Toggle the anchor to the assistant's message to see the difference.":
    [
      "下面的示例锚定了用户的消息。发送新消息时，视口会把它锚定在顶部附近，并在下方追加助手回复。把锚点切换到助手消息，看看有什么不同。",
      "次の例ではユーザーのメッセージをアンカーにしています。新しいメッセージを送ると、ビューポートはそれを上部付近にアンカーし、その下にアシスタントの返信を追加します。アンカーをアシスタントのメッセージに切り替えて違いを確認してください。",
    ],
  "Group Chat": ["群聊", "グループチャット"],
  'In a group chat, the turn boundary is more specific than "the user message". It is often the message that asks the model to respond, or a marker like "Marcus joined the chat". Typing indicators and history controls usually should not anchor.':
    [
      "在群聊中，轮次边界比“用户消息”更具体。它通常是请求模型回复的那条消息，或是“Marcus 加入了聊天”这样的标记。输入中提示和历史记录控件通常不应作为锚点。",
      "グループチャットでは、ターンの境界は「ユーザーのメッセージ」よりも具体的です。多くの場合、モデルに応答を求めるメッセージや、「Marcus がチャットに参加しました」のようなマーカーです。入力中インジケーターや履歴の操作は通常アンカーにすべきではありません。",
    ],
  "Because anchoring is role-independent, you can anchor a marker just as easily as a message.":
    [
      "由于锚定与角色无关，锚定一个标记和锚定一条消息一样简单。",
      "アンカーはロールに依存しないため、メッセージと同じようにマーカーもアンカーにできます。",
    ],
  "Keeping Context Visible": ["保持上下文可见", "文脈を見せ続ける"],
  "When a new turn starts, it should still feel like part of the same continuous thread. `scrollPreviousItemPeek` keeps a slice of the previous item visible above the anchor, so the reader keeps their context instead of feeling like the conversation restarted on a blank page.":
    [
      "新轮次开始时，它仍应像是同一段连续对话的一部分。`scrollPreviousItemPeek` 会在锚点上方保留上一项的一部分，让读者保有上下文，而不会觉得对话在空白页上重新开始。",
      "新しいターンが始まっても、同じ一続きのスレッドの一部に感じられるべきです。`scrollPreviousItemPeek` はアンカーの上に直前のアイテムを一部表示し続けるので、会話が白紙から再開したように感じず、文脈を保てます。",
    ],
  "Adjust the peek amount in the example below to see how it affects the conversation.":
    [
      "在下面的示例中调整露出量，看看它对对话的影响。",
      "次の例で表示量を調整し、会話への影響を確認してください。",
    ],
  "Following the Live Edge": ["跟随实时边缘", "ライブエッジへの追従"],
  "When the reader is at the live edge, either because they stayed there or returned there, `autoScroll` keeps streamed replies in view as they grow. Scrolling away from the live edge releases the view, whether by wheel, touch, keyboard scroll keys, or dragging the scrollbar. An explicit message jump releases it too. New chunks can then arrive without moving the reader.":
    [
      "当读者位于实时边缘时（无论是一直停在那里还是回到了那里），`autoScroll` 会让流式回复在增长时保持可见。滚离实时边缘就会释放视图，无论是通过滚轮、触摸、键盘滚动键还是拖动滚动条。显式跳转到某条消息也会释放视图。此后新内容块到达时不会移动读者的位置。",
      "読み手がライブエッジにいるとき（留まっていた場合も戻ってきた場合も）、`autoScroll` はストリーミング中の返信が伸びても表示し続けます。ホイール、タッチ、キーボードのスクロールキー、スクロールバーのドラッグでライブエッジから離れると、追従は解除されます。メッセージへの明示的なジャンプでも解除されます。以降は新しいチャンクが届いても読み手の位置は動きません。",
    ],
  "`autoScroll` composes with turn anchoring. When a new turn anchors near the top, the view stays put while the reply streams into the room below it. Once the reply fills the viewport, the reader is back at the live edge and follow-output takes over from the anchor.":
    [
      "`autoScroll` 可与轮次锚定配合使用。新轮次锚定在顶部附近时，视图保持不动，回复在其下方的空间中流式展开。回复填满视口后，读者重新回到实时边缘，跟随输出接替锚定。",
      "`autoScroll` はターンのアンカーと組み合わせて動作します。新しいターンが上部付近にアンカーされると、返信がその下の余白にストリーミングされる間ビューは留まります。返信がビューポートを埋めると読み手は再びライブエッジに戻り、アンカーに代わって出力への追従が始まります。",
    ],
  "Calling `scrollToEnd`, or pressing `MessageScrollerButton`, re-engages follow-output when `autoScroll` is enabled, so a reader who scrolled away can return to the live edge and keep following. The root and viewport expose `data-autoscrolling` while that programmatic scroll to the latest message runs, so you can conditionally apply styles during the transition.":
    [
      "启用 `autoScroll` 时，调用 `scrollToEnd` 或按下 `MessageScrollerButton` 会重新开启跟随输出，让滚走的读者回到实时边缘并继续跟随。在以编程方式滚动到最新消息期间，根元素和视口会带有 `data-autoscrolling`，方便你在过渡期间按条件应用样式。",
      "`autoScroll` が有効な場合、`scrollToEnd` を呼ぶか `MessageScrollerButton` を押すと出力への追従が再開し、スクロールで離れた読み手もライブエッジに戻って追従を続けられます。最新メッセージへのプログラムによるスクロール中は、ルートとビューポートに `data-autoscrolling` が付くため、遷移中に条件付きでスタイルを適用できます。",
    ],
  "Opening Saved Threads": ["打开已保存的对话", "保存されたスレッドを開く"],
  'It can seem reasonable to reopen a saved thread at the absolute end of the transcript, but that often drops the reader into the conversation without enough context. A better default is `"last-anchor"`: show the last meaningful turn, like the user\'s latest message, with the reply below it.':
    [
      '在记录的最末尾重新打开已保存的对话看似合理，但这往往让读者在缺少上下文的情况下进入对话。更好的默认值是 `"last-anchor"`：显示最后一个有意义的轮次，比如用户的最新消息及其下方的回复。',
      '保存されたスレッドをトランスクリプトの最末尾で開くのは妥当に思えますが、文脈が不足したまま会話に放り込むことになりがちです。より良い既定値は `"last-anchor"` で、ユーザーの最新メッセージとその下の返信のように、最後の意味のあるターンを表示します。',
    ],
  "That gives the reader an immediate place in the thread. They can see what they asked, where the answer starts, and continue from there without reconstructing the conversation from the bottom edge.":
    [
      "这让读者立刻在对话中有了定位。他们能看到自己问了什么、回答从哪里开始，然后接着往下读，而不必从底部倒推整段对话。",
      "これにより、読み手はすぐにスレッド内の現在地を把握できます。何を尋ねたか、回答がどこから始まるかがわかり、下端から会話をたどり直さずに続きを読めます。",
    ],
  '`"last-anchor"` is keyed on `scrollAnchor`, not message role. If no anchor exists, or the last anchored turn already fits in the viewport, it falls back to `"end"`.':
    [
      '`"last-anchor"` 依据 `scrollAnchor` 而非消息角色。如果没有锚点，或最后一个锚定的轮次已能完整显示在视口中，则回退为 `"end"`。',
      '`"last-anchor"` はメッセージのロールではなく `scrollAnchor` を基準にします。アンカーがない場合や、最後にアンカーされたターンがすでにビューポートに収まる場合は `"end"` にフォールバックします。',
    ],
  'Use `"start"` when you want to resume at the beginning of a conversation, or `"end"` when the absolute latest message is the right place to land.':
    [
      '想从对话开头继续时使用 `"start"`；最新消息就是合适落点时使用 `"end"`。',
      '会話の先頭から再開したい場合は `"start"`、最新のメッセージが適切な表示位置である場合は `"end"` を使います。',
    ],
  "Avoiding a Flash on Reload": [
    "避免重新加载时闪动",
    "再読み込み時のちらつきを防ぐ",
  ],
  "A scroll container always opens at the top. HTML has no way to set `scrollTop`, so a server-rendered transcript shows the oldest messages first. After JavaScript runs, `defaultScrollPosition` moves the view, and you see a jump.":
    [
      "滚动容器总是从顶部打开。HTML 无法设置 `scrollTop`，因此服务端渲染的记录会先显示最早的消息。JavaScript 运行后，`defaultScrollPosition` 才移动视图，于是你会看到一次跳动。",
      "スクロールコンテナは常に先頭で開きます。HTML では `scrollTop` を設定できないため、サーバーレンダリングされたトランスクリプトは最も古いメッセージから表示されます。JavaScript の実行後に `defaultScrollPosition` がビューを移動するので、ジャンプが見えてしまいます。",
    ],
  'When `defaultScrollPosition` is `"end"` or `"last-anchor"`, the viewport has `data-pending-scroll` until that position is applied. The styled viewport stays hidden while the attribute is present, so you see the frame instead of the jump. `"start"` does not need this.':
    [
      '当 `defaultScrollPosition` 为 `"end"` 或 `"last-anchor"` 时，视口在应用该位置前会带有 `data-pending-scroll`。该属性存在期间，带样式的视口保持隐藏，你看到的是框架而不是跳动。`"start"` 不需要这样处理。',
      '`defaultScrollPosition` が `"end"` または `"last-anchor"` の場合、その位置が適用されるまでビューポートに `data-pending-scroll` が付きます。この属性がある間はスタイル付きのビューポートが非表示になるため、ジャンプではなくフレームが見えます。`"start"` では不要です。',
    ],
  'If you want `"end"` visible on first paint, add an inline script right after the viewport. Give the viewport an `id`, scroll it to the bottom, and remove `data-pending-scroll`.':
    [
      '如果希望首次绘制时就显示 `"end"`，在视口之后紧跟一段内联脚本。给视口一个 `id`，把它滚动到底部，并移除 `data-pending-scroll`。',
      '初回描画で `"end"` を表示したい場合は、ビューポートの直後にインラインスクリプトを追加します。ビューポートに `id` を付け、下端までスクロールし、`data-pending-scroll` を削除します。',
    ],
  'Put the script in your page, not in the scroller. It only works for `"end"`, and only when the messages are already in the HTML. Add `suppressHydrationWarning` on the viewport. If you use a Content Security Policy, pass a `nonce`.':
    [
      '把脚本放在页面中，而不是滚动容器里。它只适用于 `"end"`，且仅在消息已存在于 HTML 中时有效。在视口上添加 `suppressHydrationWarning`。如果使用了内容安全策略，请传入 `nonce`。',
      'スクリプトはスクローラー内ではなくページに置いてください。`"end"` の場合で、かつメッセージがすでに HTML に含まれているときにのみ機能します。ビューポートに `suppressHydrationWarning` を追加します。Content Security Policy を使う場合は `nonce` を渡してください。',
    ],
  'Do not use this script with `"last-anchor"`. Skip it when messages load on the client.':
    [
      '不要在 `"last-anchor"` 时使用这段脚本。消息在客户端加载时也不需要它。',
      '`"last-anchor"` ではこのスクリプトを使わないでください。メッセージをクライアントで読み込む場合も不要です。',
    ],
  "Loading Earlier Messages": ["加载更早的消息", "以前のメッセージの読み込み"],
  "Loading earlier messages should not move the conversation the reader is already looking at. When older rows are prepended above the current transcript, `MessageScrollerViewport` preserves the visible row so the reader stays in the same place while history loads above them.":
    [
      "加载更早的消息不应移动读者正在看的对话。旧行插入到当前记录上方时，`MessageScrollerViewport` 会保持当前可见的行，让读者在上方加载历史时停留在原处。",
      "以前のメッセージを読み込んでも、読み手が見ている会話を動かしてはいけません。古い行が現在のトランスクリプトの上に追加されると、`MessageScrollerViewport` は表示中の行を維持し、上で履歴が読み込まれる間も読み手を同じ位置に留めます。",
    ],
  "This is enabled by default through `preserveScrollOnPrepend`.": [
    "这通过 `preserveScrollOnPrepend` 默认启用。",
    "これは `preserveScrollOnPrepend` によって既定で有効です。",
  ],
  "Use stable `messageId` values for message rows. That gives the scroller a specific row to preserve instead of guessing from whichever pixel happens to sit at the viewport edge.":
    [
      "为消息行使用稳定的 `messageId`。这样滚动容器就有明确的行可以保持，而不必根据恰好位于视口边缘的像素去猜。",
      "メッセージの行には安定した `messageId` を使ってください。そうすればスクローラーは、ビューポートの端にたまたまあるピクセルから推測せず、特定の行を維持できます。",
    ],
  "Animating New Messages": [
    "为新消息添加动画",
    "新しいメッセージのアニメーション",
  ],
  "`MessageScrollerItem` can be animated directly. Create a motion version of the item, keep `messageId` and `scrollAnchor` on it, and use transform and opacity for the entrance.":
    [
      "`MessageScrollerItem` 可以直接添加动画。创建该 item 的 motion 版本，保留其上的 `messageId` 和 `scrollAnchor`，并用 transform 和 opacity 实现入场效果。",
      "`MessageScrollerItem` は直接アニメーションできます。アイテムの motion 版を作り、`messageId` と `scrollAnchor` を付けたまま、transform と opacity で登場アニメーションを付けます。",
    ],
  "A common chat pattern is to animate the user's message when it is sent, then let the assistant reply stream into a regular row below it. Start the user row below its final position so it feels like it rises from the live edge of the viewport.":
    [
      "常见的聊天模式是：用户消息发送时为其添加动画，然后让助手回复在其下方的普通行中流式输出。让用户行从最终位置下方开始，这样它看起来像是从视口的实时边缘升起。",
      "よくあるチャットのパターンは、送信時にユーザーのメッセージをアニメーションし、その下の通常の行にアシスタントの返信をストリーミングするものです。ユーザーの行を最終位置より下から始めると、ビューポートのライブエッジからせり上がるように見えます。",
    ],
  "Avoid animating height, margin, or padding for row entrances; those changes can fight the scroller's positioning work. If the reader prefers reduced motion, skip the entrance animation and keep the scroll behavior the same.":
    [
      "不要通过动画改变 height、margin 或 padding 来实现行入场，这些变化可能与滚动容器的定位逻辑冲突。如果读者偏好减少动态效果，就跳过入场动画，滚动行为保持不变。",
      "行の登場に height、margin、padding のアニメーションは避けてください。スクローラーの位置調整と競合することがあります。読み手が視差効果を減らす設定にしている場合は、登場アニメーションを省き、スクロールの挙動はそのままにします。",
    ],
  "Jumping to Messages": ["跳转到消息", "メッセージへのジャンプ"],
  "Search results, permalinks, outline items, and toolbar buttons often need to drive the transcript from outside the message list. Use `useMessageScroller` for those controls. Because the hooks read from `MessageScrollerProvider`, they work in any component inside the provider, including controls rendered outside the `MessageScroller` frame.":
    [
      "搜索结果、永久链接、大纲项和工具栏按钮经常需要从消息列表外部控制记录。为这些控件使用 `useMessageScroller`。由于这些 hook 从 `MessageScrollerProvider` 读取数据，它们在 provider 内的任何组件中都能使用，包括渲染在 `MessageScroller` 框架之外的控件。",
      "検索結果、パーマリンク、アウトライン項目、ツールバーのボタンは、メッセージリストの外からトランスクリプトを操作する必要がよくあります。こうした操作には `useMessageScroller` を使います。フックは `MessageScrollerProvider` から読み取るため、`MessageScroller` のフレーム外に描画される操作も含め、プロバイダー内のどのコンポーネントでも動作します。",
    ],
  "`scrollToMessage` targets the `messageId` on `MessageScrollerItem`, so rows that need to be addressable should have stable ids. `scrollToMessage` returns `false` when the target is not mounted and cannot be queued.":
    [
      "`scrollToMessage` 以 `MessageScrollerItem` 上的 `messageId` 为目标，因此需要可寻址的行应有稳定的 id。目标未挂载且无法排队时，`scrollToMessage` 返回 `false`。",
      "`scrollToMessage` は `MessageScrollerItem` の `messageId` を対象にするため、指定できるようにしたい行には安定した ID が必要です。対象がマウントされておらず、キューにも入れられない場合、`scrollToMessage` は `false` を返します。",
    ],
  "`scrollToMessage` can queue a target before items exist, which covers client-resolved permalinks while the transcript mounts. After rows have mounted, a missing id returns `false` instead of starting a guessed retry loop. A `true` result means the scroll ran or was queued, not that the row is already in view.":
    [
      "`scrollToMessage` 可以在 item 存在之前把目标加入队列，适用于记录挂载期间在客户端解析的永久链接。行挂载后，找不到的 id 会返回 `false`，而不是开始一个靠猜测的重试循环。返回 `true` 表示滚动已执行或已排队，并不代表该行已经可见。",
      "`scrollToMessage` はアイテムが存在する前に対象をキューに入れられるため、トランスクリプトのマウント中にクライアントで解決されるパーマリンクにも対応できます。行がマウントされた後に ID が見つからない場合は、推測による再試行ループを始めず `false` を返します。`true` はスクロールが実行またはキューに入れられたことを意味し、行がすでに表示されていることを意味しません。",
    ],
  "Tracking the Reader's Position": ["追踪读者位置", "読み手の位置の追跡"],
  "Use `useMessageScrollerVisibility` to track the reader's position in the conversation. A common example is a table-of-contents or a jump menu that highlights the current anchored turn.":
    [
      "使用 `useMessageScrollerVisibility` 追踪读者在对话中的位置。常见的例子是高亮当前锚定轮次的目录或跳转菜单。",
      "`useMessageScrollerVisibility` で、会話内の読み手の位置を追跡します。よくある例は、現在アンカーされているターンをハイライトする目次やジャンプメニューです。",
    ],
  '`currentAnchorId` answers "where am I" by reporting the current anchored turn, and it stays set after that anchor scrolls above the viewport. `visibleMessageIds` answers "what is on screen", in document order.':
    [
      "`currentAnchorId` 通过报告当前锚定的轮次来回答“我在哪”，即使该锚点已滚出视口上方，它也会保持不变。`visibleMessageIds` 按文档顺序回答“屏幕上有什么”。",
      "`currentAnchorId` は現在アンカーされているターンを返して「今どこにいるか」に答え、そのアンカーがビューポートの上へスクロールアウトした後も保持されます。`visibleMessageIds` は「画面に何があるか」をドキュメント順で答えます。",
    ],
  "Visibility is pay-for-what-you-use. Tracking only runs while something subscribes to `useMessageScrollerVisibility`, and rows need a `messageId` to participate.":
    [
      "可见性追踪按需付费。只有在有组件订阅 `useMessageScrollerVisibility` 时才会运行，且行需要带有 `messageId` 才会参与。",
      "可視性の追跡は使った分だけコストがかかります。`useMessageScrollerVisibility` を購読しているものがある間だけ動作し、対象となるには行に `messageId` が必要です。",
    ],
  "Reading Scroll State": ["读取滚动状态", "スクロール状態の読み取り"],
  'Use `useMessageScrollerScrollable` when you need scroll state in JavaScript, such as a status indicator or a custom "jump to latest" control. It reports which edges the viewport can still scroll toward; "at the start/end" is the negation (`!start` / `!end`), and "scrollable at all" is `start || end`. For styling the scroller itself, prefer the `data-scrollable` attribute.':
    [
      "需要在 JavaScript 中获取滚动状态时（例如状态指示器或自定义的“跳到最新”控件），使用 `useMessageScrollerScrollable`。它会报告视口还能朝哪些边缘滚动；“位于开头/末尾”就是取反（`!start` / `!end`），“是否可滚动”则是 `start || end`。为滚动容器本身设置样式时，优先使用 `data-scrollable` 属性。",
      "ステータス表示や独自の「最新へ移動」操作など、JavaScript でスクロール状態が必要な場合は `useMessageScrollerScrollable` を使います。ビューポートがまだどちらの端へスクロールできるかを返します。「先頭／末尾にいる」はその否定（`!start` / `!end`）、「そもそもスクロール可能か」は `start || end` です。スクローラー自体のスタイル付けには `data-scrollable` 属性を優先してください。",
    ],
  Performance: ["性能", "パフォーマンス"],
  "`MessageScroller` is benchmarked against large transcripts with markdown and composed message rows.":
    [
      "`MessageScroller` 针对包含 Markdown 和组合消息行的大型记录进行了基准测试。",
      "`MessageScroller` は、Markdown や組み合わせたメッセージ行を含む大規模なトランスクリプトでベンチマークされています。",
    ],
  "Our performance goal for `MessageScroller` is to keep the scroll hot path outside of React state: no React rerenders for transcript rows, no forced layout on every scroll, and as little off-screen paint work as the browser can avoid.":
    [
      "`MessageScroller` 的性能目标是让滚动热路径不经过 React 状态：记录行不触发 React 重新渲染，不在每次滚动时强制布局，并尽可能减少浏览器在屏幕外的绘制工作。",
      "`MessageScroller` のパフォーマンス目標は、スクロールのホットパスを React の状態の外に置くことです。トランスクリプトの行で React の再レンダリングを起こさず、スクロールごとに強制レイアウトを発生させず、画面外の描画作業をブラウザーが省ける限り省きます。",
    ],
  "Scroll position, anchoring, and follow-output are tracked imperatively and mirrored onto the root and viewport through `data-*` attributes, so scrolling and streaming do not rerender transcript rows.":
    [
      "滚动位置、锚定和跟随输出以命令式方式追踪，并通过 `data-*` 属性同步到根元素和视口上，因此滚动和流式输出不会重新渲染记录行。",
      "スクロール位置、アンカー、出力への追従は命令的に追跡され、`data-*` 属性でルートとビューポートに反映されます。そのため、スクロールやストリーミングでトランスクリプトの行は再レンダリングされません。",
    ],
  "The styled `MessageScrollerItem` also ships with `content-visibility: auto` and `contain-intrinsic-size`. Rows stay in the DOM for selection, copy, find-in-page, SSR, and assistive tech, but the browser can skip rendering work for rows far outside the viewport.":
    [
      "带样式的 `MessageScrollerItem` 还默认带有 `content-visibility: auto` 和 `contain-intrinsic-size`。行始终保留在 DOM 中，以支持选择、复制、页内查找、SSR 和辅助技术，但浏览器可以跳过远离视口的行的渲染工作。",
      "スタイル付きの `MessageScrollerItem` には `content-visibility: auto` と `contain-intrinsic-size` も設定されています。行は選択、コピー、ページ内検索、SSR、支援技術のために DOM に残りますが、ビューポートから遠い行の描画作業はブラウザーが省略できます。",
    ],
  "Visibility tracking is pay-for-what-you-use. A jump menu or active turn indicator costs nothing until something subscribes to `useMessageScrollerVisibility`.":
    [
      "可见性追踪按需付费。在有组件订阅 `useMessageScrollerVisibility` 之前，跳转菜单或当前轮次指示器没有任何开销。",
      "可視性の追跡は使った分だけコストがかかります。`useMessageScrollerVisibility` を購読するまで、ジャンプメニューやアクティブなターンの表示にコストはかかりません。",
    ],
  "This is comfortable for the expected range of a chat transcript: hundreds to low thousands of turns, including messages with markdown and composed components.":
    [
      "这足以从容应对聊天记录的常见规模：数百到数千个轮次，包括带 Markdown 和组合组件的消息。",
      "チャットのトランスクリプトとして想定される規模、つまり Markdown や組み合わせたコンポーネントを含むメッセージで数百から数千ターンまでなら、余裕を持って扱えます。",
    ],
  Virtualization: ["虚拟化", "仮想化"],
  "Virtualization is intentionally left outside the primitive. `MessageScroller` renders real DOM rows and stays fast well into the thousands of turns (see [Performance](#performance)), so most transcripts never need it.":
    [
      "虚拟化有意不放在这个基础组件中。`MessageScroller` 渲染真实的 DOM 行，在数千个轮次下依然很快（见[性能](#performance)），所以大多数记录都不需要虚拟化。",
      "仮想化は意図的にこのプリミティブの外に置いています。`MessageScroller` は実際の DOM 行を描画し、数千ターンでも高速に動作します（[パフォーマンス](#performance)を参照）。そのため、ほとんどのトランスクリプトでは不要です。",
    ],
  "When a transcript is large enough to need virtualization, use `MessageScrollerViewport` as the scroll element and let the virtualizer own the rows.":
    [
      "当记录大到需要虚拟化时，把 `MessageScrollerViewport` 用作滚动元素，并让虚拟化库管理各行。",
      "トランスクリプトが仮想化を必要とするほど大きい場合は、`MessageScrollerViewport` をスクロール要素として使い、行は仮想化ライブラリに任せます。",
    ],
  "`MessageScroller` keeps the scroll container keyboard reachable and the transcript announceable without forcing a specific message UI.":
    [
      "`MessageScroller` 让滚动容器可通过键盘访问、记录内容可被播报，同时不强制使用特定的消息界面。",
      "`MessageScroller` は、特定のメッセージ UI を強制せずに、スクロールコンテナをキーボードで操作可能にし、トランスクリプトを読み上げ可能にします。",
    ],
  '`MessageScrollerViewport` is a labelled, keyboard-focusable scroll region by default. It uses `role="region"`, `aria-label="Messages"`, and `tabIndex={0}`, so keyboard users can focus the transcript and scroll it directly.':
    [
      '`MessageScrollerViewport` 默认是带标签、可通过键盘聚焦的滚动区域。它使用 `role="region"`、`aria-label="Messages"` 和 `tabIndex={0}`，键盘用户可以聚焦记录并直接滚动。',
      '`MessageScrollerViewport` は既定で、ラベル付きのキーボードフォーカス可能なスクロール領域です。`role="region"`、`aria-label="Messages"`、`tabIndex={0}` を使うため、キーボードユーザーはトランスクリプトにフォーカスして直接スクロールできます。',
    ],
  '`MessageScrollerContent` marks the transcript as a live region with `role="log"` and `aria-relevant="additions"`. New rows can be announced, but streamed text mutations do not have to be announced token by token.':
    [
      '`MessageScrollerContent` 用 `role="log"` 和 `aria-relevant="additions"` 把记录标记为 live region。新行可以被播报，而流式文本的变化不必逐个 token 播报。',
      '`MessageScrollerContent` は `role="log"` と `aria-relevant="additions"` でトランスクリプトをライブリージョンとして示します。新しい行は読み上げられますが、ストリーミングされるテキストの変化をトークンごとに読み上げる必要はありません。',
    ],
  "Pass `aria-busy` while a turn streams if announcements should wait for the completed message row.":
    [
      "如果希望等消息行完整后再播报，在轮次流式输出期间传入 `aria-busy`。",
      "メッセージの行が完成するまで読み上げを待たせたい場合は、ターンのストリーミング中に `aria-busy` を渡します。",
    ],
  '`MessageScrollerButton` renders a real button. When there is nothing to scroll toward, it sets `inert`, uses `tabIndex={-1}`, and exposes `data-active="false"` so inactive scroll controls do not create extra focus stops.':
    [
      '`MessageScrollerButton` 渲染真实的按钮。没有可滚动的方向时，它会设置 `inert`，使用 `tabIndex={-1}`，并暴露 `data-active="false"`，让未激活的滚动控件不产生多余的焦点停留。',
      '`MessageScrollerButton` は実際のボタンを描画します。スクロール先がない場合は `inert` を設定し、`tabIndex={-1}` を使い、`data-active="false"` を公開するため、非アクティブなスクロール操作で余計なフォーカス位置が生まれません。',
    ],
  Unstyled: ["无样式", "スタイルなし"],
  "The behavior in `MessageScroller` comes from the `@shadcn/react` package. To use it directly with your own markup and styles, see [Message Scroller](/docs/react/message-scroller) under @shadcn/react.":
    [
      "`MessageScroller` 的行为来自 `@shadcn/react` 包。如果想配合自己的标记和样式直接使用，请参阅 @shadcn/react 下的 [Message Scroller](/docs/react/message-scroller)。",
      "`MessageScroller` の挙動は `@shadcn/react` パッケージによるものです。独自のマークアップとスタイルで直接使う場合は、@shadcn/react の [Message Scroller](/docs/react/message-scroller) を参照してください。",
    ],
  "The props, data attributes, and hooks for every part are documented on the [@shadcn/react Message Scroller](/docs/react/message-scroller#api-reference) page. They are identical for the styled component and the unstyled parts.":
    [
      "各部分的属性、data 属性和 hook 都记录在 [@shadcn/react Message Scroller](/docs/react/message-scroller#api-reference) 页面上。带样式组件和无样式部件的这些内容完全相同。",
      "各パーツの props、data 属性、フックは [@shadcn/react Message Scroller](/docs/react/message-scroller#api-reference) のページに記載しています。スタイル付きコンポーネントとスタイルなしのパーツで同じです。",
    ],
} satisfies PageTranslations
