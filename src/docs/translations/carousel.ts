import type { PageTranslations } from "./types.ts"

export default {
  "The carousel component is built using the [Embla Carousel](https://www.embla-carousel.com/) library.":
    [
      "轮播组件基于 [Embla Carousel](https://www.embla-carousel.com/) 库构建。",
      "カルーセルコンポーネントは [Embla Carousel](https://www.embla-carousel.com/) ライブラリで構築されています。",
    ],
  "Use the following composition to build a `Carousel`:": [
    "用以下结构组合出 `Carousel`：",
    "次の構成で `Carousel` を組み立てます。",
  ],
  Sizes: ["尺寸", "サイズ"],
  "To set the size of the items, you can use the `basis` utility class on the `<CarouselItem />`.":
    [
      "在 `<CarouselItem />` 上使用 `basis` 工具类设置每一项的尺寸。",
      "各アイテムのサイズは、`<CarouselItem />` に `basis` ユーティリティクラスを指定して設定します。",
    ],
  "To set the spacing between the items, we use a `pl-[VALUE]` utility on the `<CarouselItem />` and a negative `-ml-[VALUE]` on the `<CarouselContent />`.":
    [
      "项目间距通过在 `<CarouselItem />` 上使用 `pl-[VALUE]`，并在 `<CarouselContent />` 上使用负的 `-ml-[VALUE]` 来设置。",
      "アイテム間の余白は、`<CarouselItem />` に `pl-[VALUE]`、`<CarouselContent />` に負の `-ml-[VALUE]` を指定して設定します。",
    ],
  Orientation: ["方向", "向き"],
  "Use the `orientation` prop to set the orientation of the carousel.": [
    "用 `orientation` 属性设置轮播的方向。",
    "`orientation` プロパティでカルーセルの向きを設定します。",
  ],
  Options: ["选项", "オプション"],
  "You can pass options to the carousel using the `opts` prop. See the [Embla Carousel docs](https://www.embla-carousel.com/api/options/) for more information.":
    [
      "可以通过 `opts` 属性向轮播传入选项。详见 [Embla Carousel 文档](https://www.embla-carousel.com/api/options/)。",
      "`opts` プロパティでカルーセルにオプションを渡せます。詳しくは [Embla Carousel のドキュメント](https://www.embla-carousel.com/api/options/) を参照してください。",
    ],
  "Use a state and the `setApi` prop to get an instance of the carousel API.": [
    "用一个 state 配合 `setApi` 属性获取轮播 API 实例。",
    "state と `setApi` プロパティを使って、カルーセル API のインスタンスを取得します。",
  ],
  Events: ["事件", "イベント"],
  "You can listen to events using the api instance from `setApi`.": [
    "可以通过 `setApi` 拿到的 API 实例监听事件。",
    "`setApi` で取得した API インスタンスを使ってイベントを監視できます。",
  ],
  "See the [Embla Carousel docs](https://www.embla-carousel.com/api/events/) for more information on using events.":
    [
      "事件的用法详见 [Embla Carousel 文档](https://www.embla-carousel.com/api/events/)。",
      "イベントの使い方について詳しくは [Embla Carousel のドキュメント](https://www.embla-carousel.com/api/events/) を参照してください。",
    ],
  Plugins: ["插件", "プラグイン"],
  "You can use the `plugins` prop to add plugins to the carousel.": [
    "用 `plugins` 属性给轮播添加插件。",
    "`plugins` プロパティでカルーセルにプラグインを追加できます。",
  ],
  "When localizing the carousel for RTL languages, you need to set the `direction` option in the `opts` prop to match the text direction. This ensures the carousel scrolls in the correct direction.":
    [
      "为 RTL 语言本地化轮播时，需要在 `opts` 属性中设置 `direction` 选项，使其与文字方向一致，确保轮播朝正确的方向滚动。",
      "RTL 言語向けにカルーセルをローカライズする場合は、`opts` プロパティの `direction` オプションを文字の方向に合わせて設定してください。これにより、カルーセルが正しい方向にスクロールします。",
    ],
  'The `direction` option accepts `"ltr"` or `"rtl"` and should match the `dir` prop value. You may also want to rotate the navigation buttons using the `rtl:rotate-180` class to ensure they point in the correct direction.':
    [
      '`direction` 选项接受 `"ltr"` 或 `"rtl"`，应与 `dir` 属性的值一致。还可以用 `rtl:rotate-180` 类旋转导航按钮，让箭头指向正确的方向。',
      '`direction` オプションには `"ltr"` または `"rtl"` を指定し、`dir` プロパティの値と一致させます。ナビゲーションボタンが正しい方向を指すよう、`rtl:rotate-180` クラスで回転させることもできます。',
    ],
  "See the [Embla Carousel docs](https://www.embla-carousel.com/api/) for more information on props and plugins.":
    [
      "属性和插件的更多信息见 [Embla Carousel 文档](https://www.embla-carousel.com/api/)。",
      "プロパティとプラグインについて詳しくは [Embla Carousel のドキュメント](https://www.embla-carousel.com/api/) を参照してください。",
    ],
} satisfies PageTranslations
