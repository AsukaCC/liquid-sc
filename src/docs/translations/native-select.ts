import type { PageTranslations } from "./types.ts"

export default {
  "Options placed directly under `NativeSelect` (no `NativeSelectOptGroup`).": [
    "选项直接放在 `NativeSelect` 下（不使用 `NativeSelectOptGroup`）。",
    "`NativeSelect` の直下に選択肢を置きます（`NativeSelectOptGroup` は使いません）。",
  ],
  "With groups": ["分组", "グループあり"],
  "Use `NativeSelectOptGroup` to organize options into categories.": [
    "用 `NativeSelectOptGroup` 把选项分类。",
    "`NativeSelectOptGroup` で選択肢をカテゴリーごとにまとめます。",
  ],
  "Add the `disabled` prop to the `NativeSelect` component to disable the select.":
    [
      "给 `NativeSelect` 加上 `disabled` 属性即可禁用选择框。",
      "`NativeSelect` に `disabled` を付けると、セレクトを無効にできます。",
    ],
  "Use `aria-invalid` to show validation errors and the `data-invalid` attribute to the `Field` component for styling.":
    [
      "用 `aria-invalid` 显示校验错误，并给 `Field` 组件加上 `data-invalid` 属性来应用样式。",
      "`aria-invalid` で検証エラーを示し、`Field` に `data-invalid` 属性を付けてスタイルを当てます。",
    ],
  "Native Select vs Select": [
    "Native Select 与 Select",
    "Native Select と Select",
  ],
  "Use `NativeSelect` for native browser behavior, better performance, or mobile-optimized dropdowns.":
    [
      "需要浏览器原生行为、更好的性能或针对移动端优化的下拉框时，用 `NativeSelect`。",
      "ブラウザ標準の挙動、高いパフォーマンス、モバイルに最適化されたドロップダウンが必要なら `NativeSelect` を使います。",
    ],
  "Use `Select` for custom styling, animations, or complex interactions.": [
    "需要自定义样式、动画或复杂交互时，用 `Select`。",
    "独自のスタイル、アニメーション、複雑な操作が必要なら `Select` を使います。",
  ],
  "The main select component that wraps the native HTML select element.": [
    "主选择框组件，包裹原生 HTML select 元素。",
    "ネイティブの HTML select 要素を包むメインのコンポーネントです。",
  ],
  "Represents an individual option within the select.": [
    "表示选择框中的单个选项。",
    "セレクト内の個々の選択肢を表します。",
  ],
  "Groups related options together for better organization.": [
    "把相关选项归为一组，便于整理。",
    "関連する選択肢をまとめて整理します。",
  ],
} satisfies PageTranslations
