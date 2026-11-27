import type { PageTranslations } from "./types.ts"

export default {
  "Define the collection once: pass it to `Questionnaire` for server-rendered progress, actions, and shortcuts, then map it into the parts.":
    [
      "集合只需定义一次：传给 `Questionnaire` 用于服务端渲染进度、操作和快捷键，再映射到各个部件中。",
      "コレクションは一度だけ定義します。`Questionnaire` に渡して進捗、アクション、ショートカットをサーバーで描画し、それを各パーツにマップします。",
    ],
  "Questionnaire owns the ordered items, active item, answer state, validation, progress, and navigation. The containing page, card, dialog, or drawer owns close and cancellation behavior, persistence, transport, and branching.":
    [
      "Questionnaire 负责有序的题目、当前题目、答案状态、校验、进度和导航。外层的页面、卡片、对话框或抽屉负责关闭与取消行为、持久化、数据传输和分支逻辑。",
      "Questionnaire は、順序付きの項目、アクティブな項目、回答の状態、バリデーション、進捗、ナビゲーションを担います。閉じる・キャンセルの挙動、永続化、通信、分岐は、それを含むページ、カード、ダイアログ、ドロワーが担います。",
    ],
  "Server Rendering": ["服务端渲染", "サーバーレンダリング"],
  "Pass `items` to server-render the active item, progress, actions, and answer shortcuts. See the [headless Questionnaire](/docs/react/questionnaire) for the complete behavior.":
    [
      "传入 `items` 可在服务端渲染当前题目、进度、操作和答案快捷键。完整行为请参阅 [headless Questionnaire](/docs/react/questionnaire)。",
      "`items` を渡すと、アクティブな項目、進捗、アクション、回答のショートカットをサーバーで描画できます。挙動の詳細は [headless Questionnaire](/docs/react/questionnaire) を参照してください。",
    ],
  "Multiple Selection": ["多选", "複数選択"],
  "Use `multiple` for an item that accepts more than one fixed answer.": [
    "对接受多个固定答案的题目使用 `multiple`。",
    "複数の固定回答を受け付ける項目には `multiple` を使います。",
  ],
  "Freeform Answer": ["自由作答", "自由回答"],
  "Compose `QuestionnaireInput` with fixed choices when the user can provide another answer.":
    [
      "当用户可以填写其他答案时，把 `QuestionnaireInput` 与固定选项组合使用。",
      "ユーザーがほかの回答を入力できる場合は、`QuestionnaireInput` を固定の選択肢と組み合わせます。",
    ],
  "Explicit Skip": ["显式跳过", "明示的なスキップ"],
  "Add `QuestionnaireSkip` when an optional item may be intentionally left unanswered.":
    [
      "可选题目允许有意不作答时，添加 `QuestionnaireSkip`。",
      "任意の項目を意図的に未回答のままにできるようにするには、`QuestionnaireSkip` を追加します。",
    ],
  "Assign a letter or number key to each answer with `shortcuts`.": [
    "用 `shortcuts` 为每个答案分配字母或数字键。",
    "`shortcuts` で各回答に文字キーや数字キーを割り当てます。",
  ],
  "Custom Validation": ["自定义校验", "カスタムバリデーション"],
  "Combine controlled navigation with an external schema such as Zod to return to an invalid item and present its error.":
    [
      "将受控导航与 Zod 等外部 schema 结合，返回无效的题目并显示错误。",
      "制御されたナビゲーションと Zod などの外部スキーマを組み合わせ、無効な項目に戻ってエラーを表示します。",
    ],
  "Control the active item from host state, such as returning to an invalid step.":
    [
      "由宿主状态控制当前题目，例如返回到无效的步骤。",
      "無効なステップに戻るなど、ホスト側の状態からアクティブな項目を制御します。",
    ],
  Resume: ["恢复进度", "再開"],
  "Restore a saved active item and default answers, then reset changes back to that saved state.":
    [
      "恢复已保存的当前题目和默认答案，并可将改动重置回该保存状态。",
      "保存済みのアクティブな項目とデフォルトの回答を復元し、変更をその保存状態にリセットします。",
    ],
  "Conditional Items": ["条件题目", "条件付きの項目"],
  "Disable items that do not apply to the user's earlier answers.": [
    "禁用与用户先前答案无关的题目。",
    "ユーザーの以前の回答に当てはまらない項目を無効にします。",
  ],
  "Navigation State": ["导航状态", "ナビゲーションの状態"],
  "Read item status to opt into disabled navigation and custom action styling.":
    [
      "读取题目状态，按需启用禁用导航和自定义操作样式。",
      "項目のステータスを読み取り、ナビゲーションの無効化やアクションのカスタムスタイルを適用します。",
    ],
  "Custom Progress": ["自定义进度", "カスタム進捗"],
  "Use the Progress render state to build a custom progress indicator.": [
    "使用 Progress 的渲染状态构建自定义进度指示器。",
    "Progress の描画状態を使って、カスタムの進捗インジケーターを作ります。",
  ],
  "Animated Items": ["动画题目", "アニメーション付きの項目"],
  "Animate the active item while keeping progress and navigation stationary.": [
    "为当前题目添加动画，同时保持进度和导航不动。",
    "進捗とナビゲーションは固定したまま、アクティブな項目をアニメーションさせます。",
  ],
  "Compose Questionnaire with Card slots while keeping the question title and description semantic.":
    [
      "用 Card 插槽组合 Questionnaire，同时保持题目标题和说明的语义。",
      "質問のタイトルと説明のセマンティクスを保ったまま、Card のスロットで Questionnaire を組み立てます。",
    ],
  "Compose Questionnaire inside a Dialog while keeping cancellation and dismissal host-owned.":
    [
      "在 Dialog 中组合 Questionnaire，取消和关闭仍由宿主负责。",
      "キャンセルと閉じる操作はホスト側に任せたまま、Dialog の中で Questionnaire を組み立てます。",
    ],
  "`QuestionnaireItem` renders a `fieldset`, and `QuestionnaireTitle` renders its `legend`. Descriptions and active errors are associated with the current item, and invalid items and answer controls expose `aria-invalid`.":
    [
      "`QuestionnaireItem` 渲染为 `fieldset`，`QuestionnaireTitle` 渲染为它的 `legend`。说明和当前错误会关联到当前题目，无效的题目和答案控件会暴露 `aria-invalid`。",
      "`QuestionnaireItem` は `fieldset` を、`QuestionnaireTitle` はその `legend` を描画します。説明とアクティブなエラーは現在の項目に関連付けられ、無効な項目と回答コントロールは `aria-invalid` を公開します。",
    ],
  "Fixed choices preserve native radio and checkbox behavior. Progress is exposed as a named progressbar, navigation uses real buttons, and inactive items and actions are hidden and inert. Successful navigation focuses the newly active item; failed validation focuses an available answer control.":
    [
      "固定选项保留原生单选框和复选框的行为。进度以带名称的 progressbar 暴露，导航使用真实按钮，非当前的题目和操作会被隐藏并设为 inert。导航成功后焦点移到新的当前题目；校验失败时焦点移到可用的答案控件。",
      "固定の選択肢はネイティブのラジオボタンとチェックボックスの挙動を保ちます。進捗は名前付きの progressbar として公開され、ナビゲーションには実際のボタンを使い、非アクティブな項目とアクションは非表示かつ inert になります。ナビゲーションに成功すると新しいアクティブな項目に、バリデーションに失敗すると利用可能な回答コントロールにフォーカスが移ります。",
    ],
  "Always give `QuestionnaireInput` an accessible name with a visible label, `aria-label`, or `aria-labelledby`. A placeholder is not a label. See the [Questionnaire accessibility guide](/docs/react/questionnaire#accessibility) for labeling custom compositions and the complete keyboard behavior.":
    [
      "务必通过可见标签、`aria-label` 或 `aria-labelledby` 为 `QuestionnaireInput` 提供无障碍名称。placeholder 不能代替标签。自定义组合的标注方式和完整的键盘行为，请参阅 [Questionnaire 无障碍指南](/docs/react/questionnaire#accessibility)。",
      "`QuestionnaireInput` には、表示ラベル、`aria-label`、`aria-labelledby` のいずれかで必ずアクセシブルな名前を付けてください。プレースホルダーはラベルの代わりになりません。カスタム構成でのラベル付けとキーボード操作の詳細は、[Questionnaire のアクセシビリティガイド](/docs/react/questionnaire#accessibility)を参照してください。",
    ],
  Unstyled: ["无样式版本", "スタイルなし"],
  "The behavior in `Questionnaire` comes from the `@shadcn/react` package. To use it directly with your own markup and styles, see [Questionnaire](/docs/react/questionnaire) under @shadcn/react.":
    [
      "`Questionnaire` 的行为来自 `@shadcn/react` 包。如需配合自己的标记和样式直接使用，请参阅 @shadcn/react 下的 [Questionnaire](/docs/react/questionnaire)。",
      "`Questionnaire` の挙動は `@shadcn/react` パッケージから来ています。独自のマークアップとスタイルで直接使うには、@shadcn/react の [Questionnaire](/docs/react/questionnaire) を参照してください。",
    ],
  "The props, data attributes, and render states for every part are documented on the [@shadcn/react Questionnaire](/docs/react/questionnaire#api-reference) page. The styled components inherit the corresponding unstyled props. Navigation components also accept Button `size` and `variant` props, and `QuestionnaireActions` is a styled-only layout helper.":
    [
      "每个部件的属性、data 属性和渲染状态都记录在 [@shadcn/react Questionnaire](/docs/react/questionnaire#api-reference) 页面中。带样式的组件继承对应无样式组件的属性。导航组件还接受 Button 的 `size` 和 `variant` 属性，`QuestionnaireActions` 是仅用于带样式版本的布局辅助组件。",
      "各パーツの props、data 属性、描画状態は [@shadcn/react Questionnaire](/docs/react/questionnaire#api-reference) のページに記載されています。スタイル付きコンポーネントは、対応するスタイルなしの props を引き継ぎます。ナビゲーションコンポーネントは Button の `size` と `variant` も受け取り、`QuestionnaireActions` はスタイル付き版専用のレイアウト補助です。",
    ],
} satisfies PageTranslations
