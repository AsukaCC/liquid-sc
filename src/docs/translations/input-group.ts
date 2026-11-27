import type { PageTranslations } from "./types.ts"

export default {
  "Use the following composition to build an `InputGroup`:": [
    "用以下结构组合出 `InputGroup`：",
    "次の構成で `InputGroup` を組み立てます。",
  ],
  "Use the `align` prop on `InputGroupAddon` to position the addon relative to the input.":
    [
      "在 `InputGroupAddon` 上用 `align` 属性设置附加内容相对输入框的位置。",
      "`InputGroupAddon` の `align` プロパティで、入力欄に対するアドオンの位置を指定します。",
    ],
  "For proper focus management, `InputGroupAddon` should always be placed after `InputGroupInput` or `InputGroupTextarea` in the DOM. Use the `align` prop to visually position the addon.":
    [
      "为了正确管理焦点，DOM 中的 `InputGroupAddon` 应始终放在 `InputGroupInput` 或 `InputGroupTextarea` 之后。视觉上的位置用 `align` 属性调整。",
      "フォーカスを正しく管理するため、DOM 上では `InputGroupAddon` を常に `InputGroupInput` または `InputGroupTextarea` の後に配置してください。見た目の位置は `align` プロパティで調整します。",
    ],
  "inline-start": ["inline-start", "inline-start"],
  'Use `align="inline-start"` to position the addon at the start of the input. This is the default.':
    [
      '用 `align="inline-start"` 把附加内容放在输入框开头。这是默认值。',
      '`align="inline-start"` で、アドオンを入力欄の先頭に配置します。これがデフォルトです。',
    ],
  "inline-end": ["inline-end", "inline-end"],
  'Use `align="inline-end"` to position the addon at the end of the input.': [
    '用 `align="inline-end"` 把附加内容放在输入框末尾。',
    '`align="inline-end"` で、アドオンを入力欄の末尾に配置します。',
  ],
  "block-start": ["block-start", "block-start"],
  'Use `align="block-start"` to position the addon above the input.': [
    '用 `align="block-start"` 把附加内容放在输入框上方。',
    '`align="block-start"` で、アドオンを入力欄の上に配置します。',
  ],
  "block-end": ["block-end", "block-end"],
  'Use `align="block-end"` to position the addon below the input.': [
    '用 `align="block-end"` 把附加内容放在输入框下方。',
    '`align="block-end"` で、アドオンを入力欄の下に配置します。',
  ],
  Dropdown: ["下拉菜单", "ドロップダウン"],
  "Custom Input": ["自定义输入框", "カスタム入力"],
  'Add the `data-slot="input-group-control"` attribute to your custom input for automatic focus state handling.':
    [
      '给自定义输入框加上 `data-slot="input-group-control"` 属性，即可自动处理焦点状态。',
      'カスタム入力に `data-slot="input-group-control"` 属性を付けると、フォーカス状態が自動で処理されます。',
    ],
  "Here's an example of a custom resizable textarea from a third-party library.":
    [
      "下面是一个使用第三方库、可调整大小的自定义文本域示例。",
      "サードパーティ製ライブラリを使った、サイズ変更可能なカスタムテキストエリアの例です。",
    ],
  "The main component that wraps inputs and addons.": [
    "包裹输入框和附加内容的主组件。",
    "入力欄とアドオンを囲むメインコンポーネント。",
  ],
  "Displays icons, text, buttons, or other content alongside inputs.": [
    "在输入框旁显示图标、文字、按钮或其他内容。",
    "入力欄の横にアイコン、テキスト、ボタンなどを表示。",
  ],
  "For proper focus navigation, the `InputGroupAddon` component should be placed after the input. Set the `align` prop to position the addon.":
    [
      "为了正确的焦点导航，`InputGroupAddon` 组件应放在输入框之后。用 `align` 属性设置附加内容的位置。",
      "フォーカスを正しく移動させるため、`InputGroupAddon` コンポーネントは入力欄の後に配置してください。アドオンの位置は `align` プロパティで指定します。",
    ],
  "**For `<InputGroupInput />`, use the `inline-start` or `inline-end` alignment. For `<InputGroupTextarea />`, use the `block-start` or `block-end` alignment.**":
    [
      "**`<InputGroupInput />` 使用 `inline-start` 或 `inline-end` 对齐；`<InputGroupTextarea />` 使用 `block-start` 或 `block-end` 对齐。**",
      "**`<InputGroupInput />` には `inline-start` または `inline-end`、`<InputGroupTextarea />` には `block-start` または `block-end` の配置を使います。**",
    ],
  "The `InputGroupAddon` component can have multiple `InputGroupButton` components and icons.":
    [
      "一个 `InputGroupAddon` 里可以放多个 `InputGroupButton` 和图标。",
      "`InputGroupAddon` には、複数の `InputGroupButton` やアイコンを入れられます。",
    ],
  "Displays buttons within input groups.": [
    "在输入框组内显示按钮。",
    "入力グループの中にボタンを表示します。",
  ],
  'Replacement for `<Input />` when building input groups. This component has the input group styles pre-applied and uses the unified `data-slot="input-group-control"` for focus state handling.':
    [
      '在输入框组中替代 `<Input />` 使用。它预先带有输入框组的样式，并通过统一的 `data-slot="input-group-control"` 处理焦点状态。',
      '入力グループを作るときに `<Input />` の代わりに使います。入力グループ用のスタイルがあらかじめ適用されており、フォーカス状態は共通の `data-slot="input-group-control"` で扱います。',
    ],
  "All other props are passed through to the underlying `<Input />` component.":
    [
      "其余属性都会传给底层的 `<Input />` 组件。",
      "その他の props は、内部の `<Input />` にそのまま渡されます。",
    ],
  'Replacement for `<Textarea />` when building input groups. This component has the textarea group styles pre-applied and uses the unified `data-slot="input-group-control"` for focus state handling.':
    [
      '在输入框组中替代 `<Textarea />` 使用。它预先带有多行输入框组的样式，并通过统一的 `data-slot="input-group-control"` 处理焦点状态。',
      '入力グループを作るときに `<Textarea />` の代わりに使います。テキストエリア用のグループスタイルがあらかじめ適用されており、フォーカス状態は共通の `data-slot="input-group-control"` で扱います。',
    ],
  "All other props are passed through to the underlying `<Textarea />` component.":
    [
      "其余属性都会传给底层的 `<Textarea />` 组件。",
      "その他の props は、内部の `<Textarea />` にそのまま渡されます。",
    ],
} satisfies PageTranslations
