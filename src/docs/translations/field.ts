import type { PageTranslations } from "./types.ts"

export default {
  "A single control with label, helper text, and validation.": [
    "单个控件，带标签、辅助文字和校验。",
    "ラベル、補足テキスト、バリデーションを備えた単一のコントロール。",
  ],
  "Related fields in one group. Use `FieldSeparator` between sections when needed.":
    [
      "一组相关字段。需要时在各部分之间使用 `FieldSeparator`。",
      "関連するフィールドのグループ。必要に応じて、セクションの間に `FieldSeparator` を使います。",
    ],
  "Semantic grouping with a legend and description, usually containing a `FieldGroup`.":
    [
      "带图例和说明的语义分组，通常包含一个 `FieldGroup`。",
      "凡例と説明を持つセマンティックなグループ。通常は `FieldGroup` を含みます。",
    ],
  "The `Field` family is designed for composing accessible forms. A typical field is structured as follows:":
    [
      "`Field` 系列组件用于组合无障碍表单。一个典型字段的结构如下：",
      "`Field` ファミリーは、アクセシブルなフォームを組み立てるためのものです。典型的なフィールドの構成は次のとおりです。",
    ],
  "`Field` is the core wrapper for a single field.": [
    "`Field` 是单个字段的核心包装组件。",
    "`Field` は単一フィールドの中核となるラッパーです。",
  ],
  "`FieldContent` is a flex column that groups label and description. Not required if you have no description.":
    [
      "`FieldContent` 是一个纵向 flex 容器，用于组合标签和说明。没有说明时可以不用。",
      "`FieldContent` はラベルと説明をまとめる縦方向の flex コンテナです。説明がなければ不要です。",
    ],
  "Wrap related fields with `FieldGroup`, and use `FieldSet` with `FieldLegend` for semantic grouping.":
    [
      "用 `FieldGroup` 包裹相关字段，用 `FieldSet` 配合 `FieldLegend` 做语义分组。",
      "関連するフィールドは `FieldGroup` で囲み、セマンティックなグループ化には `FieldSet` と `FieldLegend` を使います。",
    ],
  "See the [Form](/docs/forms) documentation for building forms with the `Field` component and [React Hook Form](/docs/forms/react-hook-form), [Tanstack Form](/docs/forms/tanstack-form), or [Formisch](/docs/forms/formisch).":
    [
      "用 `Field` 组件配合 [React Hook Form](/docs/forms/react-hook-form)、[Tanstack Form](/docs/forms/tanstack-form) 或 [Formisch](/docs/forms/formisch) 构建表单，请参阅 [Form](/docs/forms) 文档。",
      "`Field` コンポーネントと [React Hook Form](/docs/forms/react-hook-form)、[Tanstack Form](/docs/forms/tanstack-form)、[Formisch](/docs/forms/formisch) を使ったフォームの作り方は、[Form](/docs/forms) のドキュメントを参照してください。",
    ],
  "Wrap `Field` components inside `FieldLabel` to create selectable field groups. This works with `RadioItem`, `Checkbox` and `Switch` components.":
    [
      "把 `Field` 组件包在 `FieldLabel` 里，即可创建可选择的字段组。适用于 `RadioItem`、`Checkbox` 和 `Switch` 组件。",
      "`Field` コンポーネントを `FieldLabel` で囲むと、選択可能なフィールドグループになります。`RadioItem`、`Checkbox`、`Switch` コンポーネントで使えます。",
    ],
  "Stack `Field` components with `FieldGroup`. Add `FieldSeparator` to divide them.":
    [
      "用 `FieldGroup` 堆叠 `Field` 组件，添加 `FieldSeparator` 进行分隔。",
      "`FieldGroup` で `Field` コンポーネントを積み重ね、`FieldSeparator` で区切ります。",
    ],
  "Responsive Layout": ["响应式布局", "レスポンシブレイアウト"],
  "**Vertical fields:** Default orientation stacks label, control, and helper text—ideal for mobile-first layouts.":
    [
      "**纵向字段：** 默认方向，标签、控件和辅助文字上下堆叠，适合移动优先的布局。",
      "**縦方向のフィールド：** デフォルトの向きで、ラベル、コントロール、補足テキストを縦に積み重ねます。モバイルファーストのレイアウトに最適です。",
    ],
  '**Horizontal fields:** Set `orientation="horizontal"` on `Field` to align the label and control side-by-side. Pair with `FieldContent` to keep descriptions aligned.':
    [
      '**横向字段：** 在 `Field` 上设置 `orientation="horizontal"`，让标签和控件左右并排。配合 `FieldContent` 使用，可保持说明对齐。',
      '**横方向のフィールド：** `Field` に `orientation="horizontal"` を設定すると、ラベルとコントロールが横並びになります。`FieldContent` と組み合わせると説明の位置もそろいます。',
    ],
  '**Responsive fields:** Set `orientation="responsive"` for automatic column layouts inside container-aware parents. Apply `@container/field-group` classes on `FieldGroup` to switch orientations at specific breakpoints.':
    [
      '**响应式字段：** 设置 `orientation="responsive"`，在支持容器查询的父元素中自动切换为分栏布局。在 `FieldGroup` 上应用 `@container/field-group` 类，可在指定断点切换方向。',
      '**レスポンシブなフィールド：** `orientation="responsive"` を設定すると、コンテナクエリに対応した親要素の中で自動的に列レイアウトになります。`FieldGroup` に `@container/field-group` クラスを適用すると、特定のブレークポイントで向きを切り替えられます。',
    ],
  "Add `data-invalid` to `Field` to switch the entire block into an error state.":
    [
      "给 `Field` 添加 `data-invalid`，整个字段块会切换为错误状态。",
      "`Field` に `data-invalid` を付けると、ブロック全体がエラー状態になります。",
    ],
  "Add `aria-invalid` on the input itself for assistive technologies.": [
    "在输入框本身添加 `aria-invalid`，供辅助技术识别。",
    "支援技術のために、入力要素自体に `aria-invalid` を付けます。",
  ],
  "Render `FieldError` immediately after the control or inside `FieldContent` to keep error messages aligned with the field.":
    [
      "把 `FieldError` 紧跟在控件之后，或放在 `FieldContent` 内，让错误信息与字段对齐。",
      "`FieldError` はコントロールの直後か `FieldContent` の中に置き、エラーメッセージをフィールドにそろえます。",
    ],
  "`FieldSet` and `FieldLegend` keep related controls grouped for keyboard and assistive tech users.":
    [
      "`FieldSet` 和 `FieldLegend` 让相关控件保持分组，方便键盘和辅助技术用户使用。",
      "`FieldSet` と `FieldLegend` により、キーボードや支援技術の利用者にとって関連するコントロールがまとまります。",
    ],
  '`Field` outputs `role="group"` so nested controls inherit labeling from `FieldLabel` and `FieldLegend` when combined.':
    [
      '`Field` 输出 `role="group"`，组合使用时，嵌套控件会继承 `FieldLabel` 和 `FieldLegend` 的标注。',
      '`Field` は `role="group"` を出力するため、組み合わせたときにネストされたコントロールが `FieldLabel` と `FieldLegend` のラベルを継承します。',
    ],
  "Apply `FieldSeparator` sparingly to ensure screen readers encounter clear section boundaries.":
    [
      "谨慎使用 `FieldSeparator`，确保屏幕阅读器能识别清晰的分区边界。",
      "スクリーンリーダーがセクションの境界を明確に認識できるよう、`FieldSeparator` は控えめに使います。",
    ],
  "Container that renders a semantic `fieldset` with spacing presets.": [
    "渲染语义化 `fieldset` 的容器，带预设间距。",
    "間隔のプリセットを備え、セマンティックな `fieldset` を描画するコンテナ。",
  ],
  "Legend element for a `FieldSet`. Switch to the `label` variant to align with label sizing.":
    [
      "`FieldSet` 的图例元素。切换到 `label` 变体可与标签尺寸对齐。",
      "`FieldSet` の凡例要素。`label` バリアントに切り替えると、ラベルのサイズにそろいます。",
    ],
  "The `FieldLegend` has two variants: `legend` and `label`. The `label` variant applies label sizing and alignment. Handy if you have nested `FieldSet`.":
    [
      "`FieldLegend` 有两种变体：`legend` 和 `label`。`label` 变体使用标签的尺寸和对齐方式，适合嵌套 `FieldSet` 的场景。",
      "`FieldLegend` には `legend` と `label` の 2 つのバリアントがあります。`label` バリアントはラベルのサイズと配置を適用します。`FieldSet` をネストする場合に便利です。",
    ],
  "Layout wrapper that stacks `Field` components and enables container queries for responsive orientations.":
    [
      "堆叠 `Field` 组件的布局容器，并启用容器查询以实现响应式方向。",
      "`Field` コンポーネントを積み重ね、コンテナクエリでレスポンシブな向きを可能にするレイアウトラッパー。",
    ],
  "The core wrapper for a single field. Provides orientation control, invalid state styling, and spacing.":
    [
      "单个字段的核心包装组件。提供方向控制、无效状态样式和间距。",
      "単一フィールドの中核となるラッパー。向きの制御、無効状態のスタイル、間隔を提供します。",
    ],
  "Flex column that groups control and descriptions when the label sits beside the control. Not required if you have no description.":
    [
      "标签位于控件旁边时，用于组合控件和说明的纵向 flex 容器。没有说明时可以不用。",
      "ラベルをコントロールの横に置くときに、コントロールと説明をまとめる縦方向の flex コンテナ。説明がなければ不要です。",
    ],
  "Label styled for both direct inputs and nested `Field` children.": [
    "同时适用于直接输入框和嵌套 `Field` 子元素的标签。",
    "直接の入力要素にも、ネストされた `Field` の子要素にも使えるラベル。",
  ],
  "Renders a title with label styling inside `FieldContent`.": [
    "在 `FieldContent` 内渲染带标签样式的标题。",
    "`FieldContent` 内にラベルスタイルのタイトルを描画します。",
  ],
  "Helper text slot that automatically balances long lines in horizontal layouts.":
    [
      "辅助文字插槽，在横向布局中会自动平衡长文本的换行。",
      "補足テキストのスロット。横方向のレイアウトでは長い行を自動的にバランスよく折り返します。",
    ],
  "Visual divider to separate sections inside a `FieldGroup`. Accepts optional inline content.":
    [
      "在 `FieldGroup` 内分隔各部分的视觉分隔线，可选择包含行内内容。",
      "`FieldGroup` 内のセクションを区切る視覚的な区切り線。インラインのコンテンツも任意で入れられます。",
    ],
  "Accessible error container that accepts children or an `errors` array (e.g., from `react-hook-form`).":
    [
      "无障碍的错误容器，接受子元素或 `errors` 数组（例如来自 `react-hook-form`）。",
      "子要素または `errors` 配列（例：`react-hook-form` から）を受け取る、アクセシブルなエラーコンテナ。",
    ],
  "When the `errors` array contains multiple messages, the component renders a list automatically.":
    [
      "当 `errors` 数组包含多条消息时，组件会自动渲染为列表。",
      "`errors` 配列に複数のメッセージがある場合、コンポーネントは自動的にリストを描画します。",
    ],
  "`FieldError` also accepts issues produced by any validator that implements [Standard Schema](https://standardschema.dev/), including Zod, Valibot, and ArkType. Pass the `issues` array from the schema result directly to render a unified error list across libraries.":
    [
      "`FieldError` 也接受任何实现了 [Standard Schema](https://standardschema.dev/) 的校验器产生的问题，包括 Zod、Valibot 和 ArkType。直接传入 schema 结果中的 `issues` 数组，即可跨库渲染统一的错误列表。",
      "`FieldError` は、Zod、Valibot、ArkType など [Standard Schema](https://standardschema.dev/) を実装したバリデーターが出力する問題も受け取れます。スキーマの結果の `issues` 配列をそのまま渡すと、ライブラリをまたいで統一されたエラーリストを描画できます。",
    ],
} satisfies PageTranslations
