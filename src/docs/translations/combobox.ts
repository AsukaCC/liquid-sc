import type { PageTranslations } from "./types.ts"

export default {
  "A single-line input and a flat list (see [Basic](#basic)).": [
    "单行输入框和扁平列表（参阅 [Basic](#basic)）。",
    "1 行の入力欄とフラットなリスト（[Basic](#basic) を参照）。",
  ],
  "With chips": ["带标签", "チップ付き"],
  "Multi-select with `multiple`, chips, and a chips input (see [Multiple](#multiple)).":
    [
      "使用 `multiple`、标签和标签输入框实现多选（参阅 [Multiple](#multiple)）。",
      "`multiple`、チップ、チップ入力による複数選択（[Multiple](#multiple) を参照）。",
    ],
  "With groups and collection": ["带分组和集合", "グループとコレクション付き"],
  "Nested items per group using `ComboboxCollection` inside each `ComboboxGroup`, with a separator between groups (see [Groups](#groups)).":
    [
      "在每个 `ComboboxGroup` 内用 `ComboboxCollection` 嵌套各组条目，组与组之间带分隔线（参阅 [Groups](#groups)）。",
      "各 `ComboboxGroup` の中で `ComboboxCollection` を使ってグループごとに項目をネストし、グループ間に区切り線を入れます（[Groups](#groups) を参照）。",
    ],
  "Custom Items": ["自定义选项", "カスタム項目"],
  "Use `itemToStringValue` when your items are objects.": [
    "选项是对象时，使用 `itemToStringValue`。",
    "項目がオブジェクトの場合は `itemToStringValue` を使います。",
  ],
  "Multiple Selection": ["多选", "複数選択"],
  "Use `multiple` with chips for multi-select behavior.": [
    "配合标签使用 `multiple`，实现多选。",
    "`multiple` とチップを組み合わせて複数選択にします。",
  ],
  "A simple combobox with a list of frameworks.": [
    "一个带框架列表的简单组合框。",
    "フレームワークのリストを持つシンプルなコンボボックス。",
  ],
  "A combobox with multiple selection using `multiple` and `ComboboxChips`.": [
    "使用 `multiple` 和 `ComboboxChips` 实现多选的组合框。",
    "`multiple` と `ComboboxChips` で複数選択できるコンボボックス。",
  ],
  "Clear Button": ["清除按钮", "クリアボタン"],
  "Use the `showClear` prop to show a clear button.": [
    "用 `showClear` 属性显示清除按钮。",
    "`showClear` プロパティでクリアボタンを表示します。",
  ],
  "Use `ComboboxGroup` and `ComboboxSeparator` to group items.": [
    "用 `ComboboxGroup` 和 `ComboboxSeparator` 对选项分组。",
    "`ComboboxGroup` と `ComboboxSeparator` で項目をグループ化します。",
  ],
  "You can render a custom component inside `ComboboxItem`.": [
    "可以在 `ComboboxItem` 中渲染自定义组件。",
    "`ComboboxItem` の中にカスタムコンポーネントを描画できます。",
  ],
  "Use the `aria-invalid` prop to make the combobox invalid.": [
    "用 `aria-invalid` 属性将组合框设为无效状态。",
    "`aria-invalid` プロパティでコンボボックスを無効な状態にします。",
  ],
  "Use the `disabled` prop to disable the combobox.": [
    "用 `disabled` 属性禁用组合框。",
    "`disabled` プロパティでコンボボックスを無効化します。",
  ],
  "Auto Highlight": ["自动高亮", "自動ハイライト"],
  "Use the `autoHighlight` prop to automatically highlight the first item on filter.":
    [
      "用 `autoHighlight` 属性在筛选时自动高亮第一个选项。",
      "`autoHighlight` プロパティで、絞り込み時に最初の項目を自動的にハイライトします。",
    ],
  Popup: ["弹出层", "ポップアップ"],
  "You can trigger the combobox from a button or any other component by using the `render` prop. Move the `ComboboxInput` inside the `ComboboxContent`.":
    [
      "可以用 `render` 属性从按钮或其他组件触发组合框，并把 `ComboboxInput` 移到 `ComboboxContent` 内。",
      "`render` プロパティを使うと、ボタンなどのコンポーネントからコンボボックスを開けます。`ComboboxInput` は `ComboboxContent` の中に移します。",
    ],
  "You can add an addon to the combobox by using the `InputGroupAddon` component inside the `ComboboxInput`.":
    [
      "在 `ComboboxInput` 内使用 `InputGroupAddon` 组件，可以给组合框添加附加内容。",
      "`ComboboxInput` の中で `InputGroupAddon` コンポーネントを使うと、コンボボックスにアドオンを追加できます。",
    ],
  "See the [Base UI](https://base-ui.com/react/components/combobox#api-reference) documentation for more information.":
    [
      "更多信息请参阅 [Base UI](https://base-ui.com/react/components/combobox#api-reference) 文档。",
      "詳しくは [Base UI](https://base-ui.com/react/components/combobox#api-reference) のドキュメントを参照してください。",
    ],
} satisfies PageTranslations
