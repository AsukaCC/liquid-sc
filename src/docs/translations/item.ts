import type { PageTranslations } from "./types.ts"

export default {
  "The `Item` component is a straightforward flex container that can house nearly any type of content. Use it to display a title, description, and actions. Group it with the `ItemGroup` component to create a list of items.":
    [
      "`Item` 组件是一个简单的 flex 容器，几乎可以容纳任何类型的内容。用它显示标题、说明和操作。配合 `ItemGroup` 组件可以组成一个列表。",
      "`Item` コンポーネントは、ほぼどんな種類のコンテンツも入れられるシンプルな flex コンテナです。タイトル、説明、アクションの表示に使います。`ItemGroup` コンポーネントでまとめると、項目のリストを作れます。",
    ],
  "Use the following composition to build an `Item`:": [
    "按以下结构组合 `Item`：",
    "`Item` は次の構成で組み立てます。",
  ],
  "Item vs Field": ["Item 与 Field", "Item と Field"],
  "Use `Field` if you need to display a form input such as a checkbox, input, radio, or select.":
    [
      "需要显示复选框、输入框、单选框或选择框等表单输入时，使用 `Field`。",
      "チェックボックス、入力欄、ラジオボタン、セレクトなどのフォーム入力を表示するなら `Field` を使います。",
    ],
  "If you only need to display content such as a title, description, and actions, use `Item`.":
    [
      "只需显示标题、说明和操作等内容时，使用 `Item`。",
      "タイトル、説明、アクションなどのコンテンツを表示するだけなら `Item` を使います。",
    ],
  "Use the `variant` prop to change the visual style of the item.": [
    "用 `variant` 属性改变条目的视觉样式。",
    "`variant` プロパティで項目の見た目を変更します。",
  ],
  Size: ["尺寸", "サイズ"],
  "Use the `size` prop to change the size of the item. Available sizes are `default`, `sm`, and `xs`.":
    [
      "用 `size` 属性改变条目的尺寸。可选值为 `default`、`sm` 和 `xs`。",
      "`size` プロパティで項目のサイズを変更します。指定できるサイズは `default`、`sm`、`xs` です。",
    ],
  'Use `ItemMedia` with `variant="icon"` to display an icon.': [
    '使用 `variant="icon"` 的 `ItemMedia` 显示图标。',
    '`variant="icon"` を指定した `ItemMedia` でアイコンを表示します。',
  ],
  'You can use `ItemMedia` with `variant="avatar"` to display an avatar.': [
    '可以使用 `variant="avatar"` 的 `ItemMedia` 显示头像。',
    '`variant="avatar"` を指定した `ItemMedia` でアバターを表示できます。',
  ],
  Image: ["图片", "画像"],
  'Use `ItemMedia` with `variant="image"` to display an image.': [
    '使用 `variant="image"` 的 `ItemMedia` 显示图片。',
    '`variant="image"` を指定した `ItemMedia` で画像を表示します。',
  ],
  "Use `ItemGroup` to group related items together.": [
    "用 `ItemGroup` 将相关条目分组。",
    "`ItemGroup` で関連する項目をまとめます。",
  ],
  Header: ["头部", "ヘッダー"],
  "Use `ItemHeader` to add a header above the item content.": [
    "用 `ItemHeader` 在条目内容上方添加头部。",
    "`ItemHeader` で項目のコンテンツの上にヘッダーを追加します。",
  ],
  "Use the `render` prop to render the item as a link. The hover and focus states will be applied to the anchor element.":
    [
      "用 `render` 属性把条目渲染为链接。悬停和焦点状态会应用到 a 元素上。",
      "`render` プロパティで項目をリンクとして描画します。ホバーとフォーカスの状態はアンカー要素に適用されます。",
    ],
  Dropdown: ["下拉菜单", "ドロップダウン"],
  "The main component for displaying content with media, title, description, and actions.":
    [
      "用于显示媒体、标题、说明和操作的主组件。",
      "メディア、タイトル、説明、アクションを表示するメインコンポーネント。",
    ],
  "A container that groups related items together with consistent styling.": [
    "以一致的样式将相关条目分组的容器。",
    "関連する項目を統一されたスタイルでまとめるコンテナ。",
  ],
  "A separator between items in a group.": [
    "组内条目之间的分隔线。",
    "グループ内の項目間の区切り線。",
  ],
  "Use `ItemMedia` to display media content such as icons, images, or avatars.":
    [
      "用 `ItemMedia` 显示图标、图片或头像等媒体内容。",
      "`ItemMedia` でアイコン、画像、アバターなどのメディアを表示します。",
    ],
  "Wraps the title and description of the item.": [
    "包裹条目的标题和说明。",
    "項目のタイトルと説明を囲みます。",
  ],
  "Displays the title of the item.": [
    "显示条目的标题。",
    "項目のタイトルを表示します。",
  ],
  "Displays the description of the item.": [
    "显示条目的说明。",
    "項目の説明を表示します。",
  ],
  "Container for action buttons or other interactive elements.": [
    "操作按钮或其他交互元素的容器。",
    "アクションボタンなどのインタラクティブな要素のコンテナ。",
  ],
  "Displays a header above the item content.": [
    "在条目内容上方显示头部。",
    "項目のコンテンツの上にヘッダーを表示します。",
  ],
  "Displays a footer below the item content.": [
    "在条目内容下方显示底部。",
    "項目のコンテンツの下にフッターを表示します。",
  ],
} satisfies PageTranslations
