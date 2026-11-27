import type { PageTranslations } from "./types.ts"

export default {
  "Use the following composition to build a `ContextMenu`:": [
    "用以下结构组合出 `ContextMenu`：",
    "次の構成で `ContextMenu` を組み立てます。",
  ],
  "A simple context menu with a few actions.": [
    "包含几个操作的简单右键菜单。",
    "いくつかの操作を含むシンプルなコンテキストメニュー。",
  ],
  "Use `ContextMenuSub` to nest secondary actions.": [
    "用 `ContextMenuSub` 嵌套次级操作。",
    "`ContextMenuSub` で二次的な操作を入れ子にします。",
  ],
  "Add `ContextMenuShortcut` to show keyboard hints.": [
    "添加 `ContextMenuShortcut` 显示键盘提示。",
    "`ContextMenuShortcut` を追加して、キーボードのヒントを表示します。",
  ],
  "Group related actions and separate them with dividers.": [
    "把相关操作分组，并用分隔线隔开。",
    "関連する操作をグループにまとめ、区切り線で分けます。",
  ],
  "Combine icons with labels for quick scanning.": [
    "图标配合文字，便于快速浏览。",
    "アイコンとラベルを組み合わせて、ひと目で見分けやすくします。",
  ],
  Checkboxes: ["复选框", "チェックボックス"],
  "Use `ContextMenuCheckboxItem` for toggles.": [
    "用 `ContextMenuCheckboxItem` 实现开关选项。",
    "オン／オフの切り替えには `ContextMenuCheckboxItem` を使います。",
  ],
  "Use `ContextMenuRadioItem` for exclusive choices.": [
    "用 `ContextMenuRadioItem` 实现单选。",
    "排他的な選択には `ContextMenuRadioItem` を使います。",
  ],
  'Use `variant="destructive"` to style the menu item as destructive.': [
    '用 `variant="destructive"` 把菜单项设为危险操作样式。',
    '`variant="destructive"` で、メニュー項目を破壊的操作のスタイルにします。',
  ],
  "Control submenu placement with side and align props.": [
    "用 side 和 align 属性控制子菜单的位置。",
    "side と align プロパティでサブメニューの位置を制御します。",
  ],
  'Use `side="inline-end"` to place the menu on the logical right side of the trigger.':
    [
      '用 `side="inline-end"` 把菜单放在触发元素的逻辑右侧。',
      '`side="inline-end"` で、メニューをトリガーの論理的な右側に配置します。',
    ],
  "See the [Base UI](https://base-ui.com/react/components/context-menu#api-reference) documentation for more information.":
    [
      "更多信息见 [Base UI](https://base-ui.com/react/components/context-menu#api-reference) 文档。",
      "詳しくは [Base UI](https://base-ui.com/react/components/context-menu#api-reference) のドキュメントを参照してください。",
    ],
} satisfies PageTranslations
