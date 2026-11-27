import type { PageTranslations } from "./types.ts"

export default {
  "Use the following composition to build a `Card`:": [
    "按以下结构组合 `Card`：",
    "`Card` は次の構成で組み立てます。",
  ],
  Size: ["尺寸", "サイズ"],
  'Use the `size="sm"` prop to set the size of the card to small. The small size variant uses smaller spacing.':
    [
      '使用 `size="sm"` 属性将卡片设为小尺寸。小尺寸变体使用更小的间距。',
      '`size="sm"` プロパティでカードを小サイズにします。小サイズのバリアントは間隔が狭くなります。',
    ],
  "In addition to the `size` prop, you can use the `--card-spacing` CSS variable to control the spacing between sections and the inset of card parts.":
    [
      "除了 `size` 属性，还可以用 `--card-spacing` CSS 变量控制各部分之间的间距和卡片内容的内边距。",
      "`size` プロパティのほかに、CSS 変数 `--card-spacing` でセクション間の間隔とカード各部のインセットを制御できます。",
    ],
  "Use negative margins with `-mx-(--card-spacing)` to make content go edge to edge while keeping it aligned with the card inset. When the edge-to-edge content sits above a footer, use `-mb-(--card-spacing)` on `CardContent` to remove the section gap.":
    [
      "用负外边距 `-mx-(--card-spacing)` 让内容横向铺满，同时与卡片内边距保持对齐。当铺满的内容位于底部区域上方时，在 `CardContent` 上使用 `-mb-(--card-spacing)` 去掉区块间距。",
      "`-mx-(--card-spacing)` の負のマージンを使うと、カードのインセットにそろえたままコンテンツを端から端まで広げられます。端まで広げたコンテンツがフッターの上にある場合は、`CardContent` に `-mb-(--card-spacing)` を付けてセクション間の隙間をなくします。",
    ],
  Image: ["图片", "画像"],
  "Add an image before the card header to create a card with an image.": [
    "在卡片头部之前添加图片，即可创建带图片的卡片。",
    "カードヘッダーの前に画像を追加すると、画像付きのカードになります。",
  ],
  "The `Card` component is the root container for card content.": [
    "`Card` 组件是卡片内容的根容器。",
    "`Card` コンポーネントはカードコンテンツのルートコンテナです。",
  ],
  "The `CardHeader` component is used for a title, description, and optional action.":
    [
      "`CardHeader` 组件用于标题、说明和可选的操作。",
      "`CardHeader` コンポーネントは、タイトル、説明、任意のアクションに使います。",
    ],
  "The `CardTitle` component is used for the card title.": [
    "`CardTitle` 组件用于卡片标题。",
    "`CardTitle` コンポーネントはカードのタイトルに使います。",
  ],
  "The `CardDescription` component is used for helper text under the title.": [
    "`CardDescription` 组件用于标题下方的辅助文字。",
    "`CardDescription` コンポーネントはタイトル下の補足テキストに使います。",
  ],
  "The `CardAction` component places content in the top-right of the header (for example, a button or a badge).":
    [
      "`CardAction` 组件将内容放在头部右上角（例如按钮或徽标）。",
      "`CardAction` コンポーネントは、ボタンやバッジなどのコンテンツをヘッダーの右上に配置します。",
    ],
  "The `CardContent` component is used for the main card body.": [
    "`CardContent` 组件用于卡片主体。",
    "`CardContent` コンポーネントはカードの本文に使います。",
  ],
  "The `CardFooter` component is used for actions and secondary content at the bottom of the card.":
    [
      "`CardFooter` 组件用于卡片底部的操作和次要内容。",
      "`CardFooter` コンポーネントは、カード下部のアクションや補助的なコンテンツに使います。",
    ],
  "Spacing Variable": ["间距变量", "間隔の変数"],
  "If you're upgrading from a previous version of the `Card` component, you'll need to apply the following updates to use the `--card-spacing` variable:":
    [
      "如果从旧版 `Card` 组件升级，需要做以下更新才能使用 `--card-spacing` 变量：",
      "以前のバージョンの `Card` コンポーネントからアップグレードする場合、`--card-spacing` 変数を使うには次の更新が必要です。",
    ],
  "Update the Card root spacing classes.": [
    "更新 Card 根元素的间距类名。",
    "Card ルートの間隔クラスを更新します。",
  ],
  "Replace the hard-coded gap and vertical padding with `--card-spacing`, and set the default and small size values on the root:":
    [
      "用 `--card-spacing` 替换写死的 gap 和纵向内边距，并在根元素上设置默认尺寸和小尺寸的值：",
      "固定値の gap と縦方向のパディングを `--card-spacing` に置き換え、ルートにデフォルトと小サイズの値を設定します。",
    ],
  "Update CardHeader spacing classes.": [
    "更新 CardHeader 的间距类名。",
    "CardHeader の間隔クラスを更新します。",
  ],
  "Replace the horizontal padding and border spacing with the shared variable:":
    [
      "用共享变量替换横向内边距和边框间距：",
      "横方向のパディングとボーダーの間隔を共通の変数に置き換えます。",
    ],
  "Update CardContent and CardFooter spacing classes.": [
    "更新 CardContent 和 CardFooter 的间距类名。",
    "CardContent と CardFooter の間隔クラスを更新します。",
  ],
  "Use `--card-spacing` for the content inset and footer padding:": [
    "内容内边距和底部内边距使用 `--card-spacing`：",
    "コンテンツのインセットとフッターのパディングに `--card-spacing` を使います。",
  ],
  "After applying these changes, you can customize card spacing by setting `--card-spacing` on the `Card` with an arbitrary property class:":
    [
      "完成这些修改后，可以用任意属性类在 `Card` 上设置 `--card-spacing`，自定义卡片间距：",
      "これらの変更を適用したら、任意プロパティのクラスで `Card` に `--card-spacing` を設定して、カードの間隔をカスタマイズできます。",
    ],
} satisfies PageTranslations
