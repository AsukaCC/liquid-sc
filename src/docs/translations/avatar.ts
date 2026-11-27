import type { PageTranslations } from "./types.ts"

export default {
  "Use the following composition to build an `Avatar`:": [
    "按以下结构组合 `Avatar`：",
    "`Avatar` は次の構成で組み立てます。",
  ],
  "Use the following composition to build an `AvatarGroup`:": [
    "按以下结构组合 `AvatarGroup`：",
    "`AvatarGroup` は次の構成で組み立てます。",
  ],
  "A basic avatar component with an image and a fallback.": [
    "带图片和后备内容的基础头像组件。",
    "画像とフォールバックを備えた基本的なアバターコンポーネント。",
  ],
  "Use the `AvatarBadge` component to add a badge to the avatar. The badge is positioned at the bottom right of the avatar.":
    [
      "用 `AvatarBadge` 组件给头像添加徽标。徽标位于头像右下角。",
      "`AvatarBadge` コンポーネントでアバターにバッジを追加します。バッジはアバターの右下に配置されます。",
    ],
  "Use the `className` prop to add custom styles to the badge such as custom colors, sizes, etc.":
    [
      "用 `className` 属性为徽标添加自定义样式，例如自定义颜色、尺寸等。",
      "`className` プロパティで、色やサイズなどのカスタムスタイルをバッジに追加します。",
    ],
  "Badge with Icon": ["带图标的徽标", "アイコン付きバッジ"],
  "You can also use an icon inside `<AvatarBadge>`.": [
    "也可以在 `<AvatarBadge>` 中使用图标。",
    "`<AvatarBadge>` の中でアイコンを使うこともできます。",
  ],
  "Avatar Group": ["头像组", "アバターグループ"],
  "Use the `AvatarGroup` component to add a group of avatars.": [
    "用 `AvatarGroup` 组件添加一组头像。",
    "`AvatarGroup` コンポーネントでアバターのグループを追加します。",
  ],
  "Avatar Group Count": ["头像组计数", "アバターグループの件数"],
  "Use `<AvatarGroupCount>` to add a count to the group.": [
    "用 `<AvatarGroupCount>` 为头像组添加计数。",
    "`<AvatarGroupCount>` でグループに件数を追加します。",
  ],
  "Avatar Group with Icon": ["带图标的头像组", "アイコン付きアバターグループ"],
  "You can also use an icon inside `<AvatarGroupCount>`.": [
    "也可以在 `<AvatarGroupCount>` 中使用图标。",
    "`<AvatarGroupCount>` の中でアイコンを使うこともできます。",
  ],
  Sizes: ["尺寸", "サイズ"],
  "Use the `size` prop to change the size of the avatar.": [
    "用 `size` 属性改变头像的尺寸。",
    "`size` プロパティでアバターのサイズを変更します。",
  ],
  Dropdown: ["下拉菜单", "ドロップダウン"],
  "You can use the `Avatar` component as a trigger for a dropdown menu.": [
    "可以把 `Avatar` 组件用作下拉菜单的触发器。",
    "`Avatar` コンポーネントをドロップダウンメニューのトリガーとして使えます。",
  ],
  "The `Avatar` component is the root component that wraps the avatar image and fallback.":
    [
      "`Avatar` 组件是根组件，包裹头像图片和后备内容。",
      "`Avatar` コンポーネントは、アバター画像とフォールバックを囲むルートコンポーネントです。",
    ],
  "The `AvatarImage` component displays the avatar image. It accepts all Base UI Avatar Image props.":
    [
      "`AvatarImage` 组件显示头像图片，接受 Base UI Avatar Image 的所有属性。",
      "`AvatarImage` コンポーネントはアバター画像を表示します。Base UI Avatar Image のすべての props を受け取れます。",
    ],
  "The `AvatarFallback` component displays a fallback when the image fails to load. It accepts all Base UI Avatar Fallback props.":
    [
      "`AvatarFallback` 组件在图片加载失败时显示后备内容，接受 Base UI Avatar Fallback 的所有属性。",
      "`AvatarFallback` コンポーネントは、画像の読み込みに失敗したときにフォールバックを表示します。Base UI Avatar Fallback のすべての props を受け取れます。",
    ],
  "The `AvatarBadge` component displays a badge indicator on the avatar, typically positioned at the bottom right.":
    [
      "`AvatarBadge` 组件在头像上显示徽标指示，通常位于右下角。",
      "`AvatarBadge` コンポーネントはアバターにバッジを表示します。通常は右下に配置されます。",
    ],
  "The `AvatarGroup` component displays a group of avatars with overlapping styling.":
    [
      "`AvatarGroup` 组件以重叠样式显示一组头像。",
      "`AvatarGroup` コンポーネントは、アバターのグループを重ねて表示します。",
    ],
  "The `AvatarGroupCount` component displays a count indicator in an avatar group, typically showing the number of additional avatars.":
    [
      "`AvatarGroupCount` 组件在头像组中显示计数指示，通常表示其余头像的数量。",
      "`AvatarGroupCount` コンポーネントはアバターグループに件数を表示します。通常は残りのアバターの数を示します。",
    ],
  "For more information about Base UI Avatar props, see the [Base UI documentation](https://base-ui.com/react/components/avatar#api-reference).":
    [
      "关于 Base UI Avatar 属性的更多信息，请参阅 [Base UI 文档](https://base-ui.com/react/components/avatar#api-reference)。",
      "Base UI Avatar の props について詳しくは、[Base UI のドキュメント](https://base-ui.com/react/components/avatar#api-reference)を参照してください。",
    ],
} satisfies PageTranslations
