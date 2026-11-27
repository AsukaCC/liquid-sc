import type { PageTranslations } from "./types.ts"

export default {
  "Use the following composition to build a `ButtonGroup`:": [
    "按以下结构组合 `ButtonGroup`：",
    "`ButtonGroup` は次の構成で組み立てます。",
  ],
  "The `ButtonGroup` component has the `role` attribute set to `group`.": [
    "`ButtonGroup` 组件的 `role` 属性为 `group`。",
    "`ButtonGroup` コンポーネントの `role` 属性は `group` に設定されています。",
  ],
  "Use <Kbd>Tab</Kbd> to navigate between the buttons in the group.": [
    "用 <Kbd>Tab</Kbd> 在组内按钮之间切换。",
    "<Kbd>Tab</Kbd> でグループ内のボタン間を移動します。",
  ],
  "Use `aria-label` or `aria-labelledby` to label the button group.": [
    "用 `aria-label` 或 `aria-labelledby` 为按钮组添加标签。",
    "`aria-label` または `aria-labelledby` でボタングループにラベルを付けます。",
  ],
  "ButtonGroup vs ToggleGroup": [
    "ButtonGroup 与 ToggleGroup",
    "ButtonGroup と ToggleGroup",
  ],
  "Use the `ButtonGroup` component when you want to group buttons that perform an action.":
    [
      "要将执行操作的按钮分组时，使用 `ButtonGroup` 组件。",
      "アクションを実行するボタンをまとめるときは `ButtonGroup` コンポーネントを使います。",
    ],
  "Use the `ToggleGroup` component when you want to group buttons that toggle a state.":
    [
      "要将切换状态的按钮分组时，使用 `ToggleGroup` 组件。",
      "状態を切り替えるボタンをまとめるときは `ToggleGroup` コンポーネントを使います。",
    ],
  Orientation: ["方向", "向き"],
  "Set the `orientation` prop to change the button group layout.": [
    "设置 `orientation` 属性以改变按钮组的布局。",
    "`orientation` プロパティでボタングループのレイアウトを変更します。",
  ],
  Size: ["尺寸", "サイズ"],
  "Control the size of buttons using the `size` prop on individual buttons.": [
    "在各个按钮上使用 `size` 属性控制按钮尺寸。",
    "個々のボタンの `size` プロパティでボタンのサイズを制御します。",
  ],
  Nested: ["嵌套", "ネスト"],
  "Nest `<ButtonGroup>` components to create button groups with spacing.": [
    "嵌套 `<ButtonGroup>` 组件，创建带间距的按钮组。",
    "`<ButtonGroup>` コンポーネントをネストして、間隔のあるボタングループを作ります。",
  ],
  "The `ButtonGroupSeparator` component visually divides buttons within a group.":
    [
      "`ButtonGroupSeparator` 组件在组内对按钮进行视觉分隔。",
      "`ButtonGroupSeparator` コンポーネントは、グループ内のボタンを視覚的に区切ります。",
    ],
  "Buttons with variant `outline` do not need a separator since they have a border. For other variants, a separator is recommended to improve the visual hierarchy.":
    [
      "`outline` 变体的按钮自带边框，不需要分隔线。其他变体建议使用分隔线，以增强视觉层次。",
      "`outline` バリアントのボタンは枠線があるため、区切り線は不要です。ほかのバリアントでは、視覚的な階層をはっきりさせるため区切り線をおすすめします。",
    ],
  Split: ["拆分按钮", "分割ボタン"],
  "Create a split button group by adding two buttons separated by a `ButtonGroupSeparator`.":
    [
      "添加两个按钮并用 `ButtonGroupSeparator` 分隔，即可创建拆分按钮组。",
      "2 つのボタンを `ButtonGroupSeparator` で区切って追加すると、分割ボタングループになります。",
    ],
  "Wrap an `Input` component with buttons.": [
    "用按钮包裹 `Input` 组件。",
    "`Input` コンポーネントをボタンで囲みます。",
  ],
  "Wrap an `InputGroup` component to create complex input layouts.": [
    "包裹 `InputGroup` 组件，创建复杂的输入布局。",
    "`InputGroup` コンポーネントを囲み、複雑な入力レイアウトを作ります。",
  ],
  "Create a split button group with a `DropdownMenu` component.": [
    "配合 `DropdownMenu` 组件创建拆分按钮组。",
    "`DropdownMenu` コンポーネントで分割ボタングループを作ります。",
  ],
  "Pair with a `Select` component.": [
    "与 `Select` 组件搭配使用。",
    "`Select` コンポーネントと組み合わせます。",
  ],
  "Use with a `Popover` component.": [
    "与 `Popover` 组件搭配使用。",
    "`Popover` コンポーネントと一緒に使います。",
  ],
  "The `ButtonGroup` component is a container that groups related buttons together with consistent styling.":
    [
      "`ButtonGroup` 组件是以一致样式将相关按钮分组的容器。",
      "`ButtonGroup` コンポーネントは、関連するボタンを統一されたスタイルでまとめるコンテナです。",
    ],
  "Nest multiple button groups to create complex layouts with spacing. See the [nested](#nested) example for more details.":
    [
      "嵌套多个按钮组，创建带间距的复杂布局。详见 [嵌套](#nested) 示例。",
      "複数のボタングループをネストして、間隔のある複雑なレイアウトを作ります。詳しくは[ネスト](#nested)の例を参照してください。",
    ],
  "Use this component to display text within a button group.": [
    "用该组件在按钮组内显示文字。",
    "ボタングループ内にテキストを表示するためのコンポーネントです。",
  ],
  "Use the `render` prop to render a custom component as the text, for example a label.":
    [
      "用 `render` 属性将文字渲染为自定义组件，例如 label。",
      "`render` プロパティで、テキストをラベルなどのカスタムコンポーネントとして描画します。",
    ],
} satisfies PageTranslations
