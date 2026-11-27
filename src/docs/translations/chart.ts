import type { PageTranslations } from "./types.ts"

export default {
  "**Updated:** The `chart` component now uses Recharts v3. If you're upgrading existing chart code, see [Updating to Recharts v3](#updating-to-recharts-v3).":
    [
      "**更新：**`chart` 组件现已改用 Recharts v3。如需升级现有图表代码，请参阅[升级到 Recharts v3](#updating-to-recharts-v3)。",
      "**更新：**`chart` コンポーネントは Recharts v3 を使うようになりました。既存のチャートコードをアップグレードする場合は、[Recharts v3 へのアップデート](#updating-to-recharts-v3)を参照してください。",
    ],
  "Introducing **Charts**. A collection of chart components that you can copy and paste into your apps.":
    [
      "隆重推出 **Charts**：一组可直接复制粘贴到应用中的图表组件。",
      "**Charts** の登場です。アプリにコピー＆ペーストして使えるチャートコンポーネントのコレクションです。",
    ],
  "Charts are designed to look great out of the box. They work well with the other components and are fully customizable to fit your project.":
    [
      "图表开箱即用，外观出色。它们能与其他组件良好配合，并可完全自定义以适应你的项目。",
      "チャートは導入直後から美しく表示されるよう設計されています。他のコンポーネントともよくなじみ、プロジェクトに合わせて自由にカスタマイズできます。",
    ],
  "[Browse the Charts Library](/charts).": [
    "[浏览图表库](/charts)。",
    "[チャートライブラリを見る](/charts)。",
  ],
  Component: ["组件", "コンポーネント"],
  "We use [Recharts](https://recharts.org/) under the hood.": [
    "底层使用 [Recharts](https://recharts.org/)。",
    "内部では [Recharts](https://recharts.org/) を使っています。",
  ],
  "We designed the `chart` component with composition in mind. **You build your charts using Recharts components and only bring in custom components, such as `ChartTooltip`, when and where you need it**.":
    [
      "`chart` 组件以组合为设计核心。**你用 Recharts 组件构建图表，只在需要的时候、需要的位置引入 `ChartTooltip` 等自定义组件**。",
      "`chart` コンポーネントはコンポジションを前提に設計しています。**チャートは Recharts のコンポーネントで組み立て、`ChartTooltip` などのカスタムコンポーネントは必要な場所でだけ取り入れます**。",
    ],
  "We do not wrap Recharts. This means you're not locked into an abstraction. When a new Recharts version is released, you can follow the official upgrade path to upgrade your charts.":
    [
      "我们没有封装 Recharts，所以你不会被绑定在某个抽象层上。Recharts 发布新版本时，可以按官方升级路径升级你的图表。",
      "Recharts をラップしていないため、独自の抽象化に縛られることはありません。Recharts の新バージョンがリリースされたら、公式のアップグレード手順に沿ってチャートを更新できます。",
    ],
  "**The components are yours**.": [
    "**组件归你所有**。",
    "**コンポーネントはあなたのものです**。",
  ],
  "Updating to Recharts v3": [
    "升级到 Recharts v3",
    "Recharts v3 へのアップデート",
  ],
  "If you're updating older chart code to Recharts v3:": [
    "将旧的图表代码升级到 Recharts v3 时：",
    "古いチャートコードを Recharts v3 に更新する場合：",
  ],
  "Use `var(--chart-1)` instead of `hsl(var(--chart-1))` when you reference chart tokens from your CSS variables.":
    [
      "从 CSS 变量引用图表色值时，使用 `var(--chart-1)`，而不是 `hsl(var(--chart-1))`。",
      "CSS 変数のチャート用トークンを参照するときは、`hsl(var(--chart-1))` ではなく `var(--chart-1)` を使います。",
    ],
  "Use `ChartTooltip.defaultIndex` for initial tooltip state only. Keep persistent active shapes in your own chart state.":
    [
      "`ChartTooltip.defaultIndex` 只用于提示框的初始状态。需要持续高亮的图形请放在你自己的图表状态里管理。",
      "`ChartTooltip.defaultIndex` はツールチップの初期状態にだけ使います。アクティブな図形を保持し続けたい場合は、独自のチャート状態で管理してください。",
    ],
  "Remove `layout` from `<Bar>` when the parent `<BarChart>` already defines it.":
    [
      "父级 `<BarChart>` 已定义 `layout` 时，从 `<Bar>` 上移除它。",
      "親の `<BarChart>` で `layout` を定義している場合は、`<Bar>` から削除します。",
    ],
  "Keep a height, `min-h-*`, or `aspect-*` on `ChartContainer` so `ResponsiveContainer` can measure on first render.":
    [
      "给 `ChartContainer` 保留高度、`min-h-*` 或 `aspect-*`，让 `ResponsiveContainer` 在首次渲染时就能测量尺寸。",
      "`ResponsiveContainer` が初回レンダリング時にサイズを測れるよう、`ChartContainer` には高さ、`min-h-*`、`aspect-*` のいずれかを指定しておきます。",
    ],
  "Your First Chart": ["第一个图表", "最初のチャート"],
  "Let's build your first chart. We'll build a bar chart, add a grid, axis, tooltip and legend.":
    [
      "来构建你的第一个图表。我们会做一个柱状图，并添加网格、坐标轴、提示框和图例。",
      "最初のチャートを作ってみましょう。棒グラフを作り、グリッド、軸、ツールチップ、凡例を追加します。",
    ],
  "Start by defining your data": ["先定义数据", "データを定義する"],
  "The following data represents the number of desktop and mobile users for each month.":
    [
      "以下数据表示每个月的桌面端和移动端用户数。",
      "次のデータは、月ごとのデスクトップとモバイルのユーザー数を表しています。",
    ],
  "**Note:** Your data can be in any shape. You are not limited to the shape of the data below. Use the `dataKey` prop to map your data to the chart.":
    [
      "**注意：**数据可以是任意结构，不限于下面这种形式。用 `dataKey` 属性把数据映射到图表上。",
      "**注：**データの形式は自由で、以下の形に限りません。`dataKey` プロパティでデータをチャートに対応付けます。",
    ],
  "Define your chart config": ["定义图表配置", "チャート設定を定義する"],
  "The chart config holds configuration for the chart. This is where you place human-readable strings, such as labels, icons and color tokens for theming.":
    [
      "图表配置保存图表的各项设置，用来放置便于阅读的字符串，例如标签、图标和用于主题的颜色变量。",
      "チャート設定にはチャートの構成を記述します。ラベルやアイコン、テーマ用のカラートークンなど、人が読める文字列をここに置きます。",
    ],
  "Build your chart": ["构建图表", "チャートを組み立てる"],
  "You can now build your chart using Recharts components.": [
    "现在可以用 Recharts 组件构建图表了。",
    "これで Recharts のコンポーネントを使ってチャートを組み立てられます。",
  ],
  "**Important:** Remember to set a `min-h-[VALUE]` on the `ChartContainer` component. This is required for the chart to be responsive.":
    [
      "**重要：**记得给 `ChartContainer` 组件设置 `min-h-[VALUE]`，这是图表实现响应式的必要条件。",
      "**重要：**`ChartContainer` コンポーネントには必ず `min-h-[VALUE]` を設定してください。チャートをレスポンシブにするために必要です。",
    ],
  "Add a Grid": ["添加网格", "グリッドの追加"],
  "Let's add a grid to the chart.": [
    "给图表添加网格。",
    "チャートにグリッドを追加しましょう。",
  ],
  "Import the `CartesianGrid` component.": [
    "导入 `CartesianGrid` 组件。",
    "`CartesianGrid` コンポーネントをインポートします。",
  ],
  "Add the `CartesianGrid` component to your chart.": [
    "把 `CartesianGrid` 组件添加到图表中。",
    "`CartesianGrid` コンポーネントをチャートに追加します。",
  ],
  "Add an Axis": ["添加坐标轴", "軸の追加"],
  "To add an x-axis to the chart, we'll use the `XAxis` component.": [
    "用 `XAxis` 组件给图表添加 x 轴。",
    "チャートに x 軸を追加するには、`XAxis` コンポーネントを使います。",
  ],
  "Import the `XAxis` component.": [
    "导入 `XAxis` 组件。",
    "`XAxis` コンポーネントをインポートします。",
  ],
  "Add the `XAxis` component to your chart.": [
    "把 `XAxis` 组件添加到图表中。",
    "`XAxis` コンポーネントをチャートに追加します。",
  ],
  "Add Tooltip": ["添加提示框", "ツールチップの追加"],
  "So far we've only used components from Recharts. They look great out of the box thanks to some customization in the `chart` component.":
    [
      "到目前为止只用了 Recharts 的组件。得益于 `chart` 组件中的一些定制，它们开箱即用就很好看。",
      "ここまでは Recharts のコンポーネントだけを使ってきました。`chart` コンポーネントのカスタマイズのおかげで、そのままでも見栄えよく表示されます。",
    ],
  "To add a tooltip, we'll use the custom `ChartTooltip` and `ChartTooltipContent` components from `chart`.":
    [
      "添加提示框时，使用 `chart` 中自定义的 `ChartTooltip` 和 `ChartTooltipContent` 组件。",
      "ツールチップを追加するには、`chart` のカスタムコンポーネント `ChartTooltip` と `ChartTooltipContent` を使います。",
    ],
  "Import the `ChartTooltip` and `ChartTooltipContent` components.": [
    "导入 `ChartTooltip` 和 `ChartTooltipContent` 组件。",
    "`ChartTooltip` と `ChartTooltipContent` コンポーネントをインポートします。",
  ],
  "Add the components to your chart.": [
    "把这两个组件添加到图表中。",
    "これらのコンポーネントをチャートに追加します。",
  ],
  "Hover to see the tooltips. Easy, right? Two components, and we've got a beautiful tooltip.":
    [
      "悬停即可看到提示框。很简单吧？两个组件，就有了漂亮的提示框。",
      "ホバーするとツールチップが表示されます。簡単ですね。2 つのコンポーネントだけで、きれいなツールチップができました。",
    ],
  "Add Legend": ["添加图例", "凡例の追加"],
  "We'll do the same for the legend. We'll use the `ChartLegend` and `ChartLegendContent` components from `chart`.":
    [
      "图例的做法相同，使用 `chart` 中的 `ChartLegend` 和 `ChartLegendContent` 组件。",
      "凡例も同じ方法で追加します。`chart` の `ChartLegend` と `ChartLegendContent` コンポーネントを使います。",
    ],
  "Import the `ChartLegend` and `ChartLegendContent` components.": [
    "导入 `ChartLegend` 和 `ChartLegendContent` 组件。",
    "`ChartLegend` と `ChartLegendContent` コンポーネントをインポートします。",
  ],
  "Done. You've built your first chart! What's next?": [
    "完成，你已经做好了第一个图表！接下来可以看看：",
    "完成です。最初のチャートができました。次は何をしましょうか？",
  ],
  "[Themes and Colors](/docs/components/chart#theming)": [
    "[主题与颜色](/docs/components/chart#theming)",
    "[テーマと色](/docs/components/chart#theming)",
  ],
  "[Tooltip](/docs/components/chart#tooltip)": [
    "[提示框](/docs/components/chart#tooltip)",
    "[ツールチップ](/docs/components/chart#tooltip)",
  ],
  "[Legend](/docs/components/chart#legend)": [
    "[图例](/docs/components/chart#legend)",
    "[凡例](/docs/components/chart#legend)",
  ],
  "Chart Config": ["图表配置", "チャート設定"],
  "The chart config is where you define the labels, icons and colors for a chart.":
    [
      "图表配置用于定义图表的标签、图标和颜色。",
      "チャート設定では、チャートのラベル、アイコン、色を定義します。",
    ],
  "It is intentionally decoupled from chart data.": [
    "它有意与图表数据分离。",
    "チャートデータとはあえて切り離しています。",
  ],
  "This allows you to share config and color tokens between charts. It can also work independently for cases where your data or color tokens live remotely or in a different format.":
    [
      "这样就能在多个图表之间共享配置和颜色变量。当数据或颜色变量存放在远程或采用不同格式时，它也能独立使用。",
      "そのため、設定やカラートークンを複数のチャートで共有できます。データやカラートークンがリモートにある場合や、別の形式で管理されている場合にも、単独で使えます。",
    ],
  Theming: ["主题", "テーマ"],
  "Charts have built-in support for theming. You can use css variables (recommended) or color values in any color format, such as hex, hsl or oklch.":
    [
      "图表内置主题支持。可以使用 CSS 变量（推荐），也可以使用任意格式的颜色值，如 hex、hsl 或 oklch。",
      "チャートはテーマに標準で対応しています。CSS 変数（推奨）のほか、hex、hsl、oklch など任意の形式の色の値も使えます。",
    ],
  "CSS Variables": ["CSS 变量", "CSS 変数"],
  "Define your colors in your css file": [
    "在 CSS 文件中定义颜色",
    "CSS ファイルで色を定義する",
  ],
  "Add the color to your `chartConfig`": [
    "把颜色添加到 `chartConfig`",
    "`chartConfig` に色を追加する",
  ],
  "hex, hsl or oklch": ["hex、hsl 或 oklch", "hex、hsl、oklch"],
  "You can also define your colors directly in the chart config. Use the color format you prefer.":
    [
      "也可以直接在图表配置中定义颜色，使用你喜欢的颜色格式即可。",
      "チャート設定で色を直接定義することもできます。好きな色の形式を使ってください。",
    ],
  "Using Colors": ["使用颜色", "色の使い方"],
  "To use the theme colors in your chart, reference the colors using the format `var(--color-KEY)`.":
    [
      "在图表中使用主题颜色时，按 `var(--color-KEY)` 的格式引用。",
      "チャートでテーマの色を使うには、`var(--color-KEY)` の形式で参照します。",
    ],
  "Chart Data": ["图表数据", "チャートデータ"],
  Tailwind: ["Tailwind", "Tailwind"],
  "A chart tooltip contains a label, name, indicator and value. You can use a combination of these to customize your tooltip.":
    [
      "图表提示框包含标签、名称、指示器和数值，可以组合使用来定制提示框。",
      "チャートのツールチップは、ラベル、名前、インジケーター、値で構成されます。これらを組み合わせてツールチップをカスタマイズできます。",
    ],
  "You can turn on/off any of these using the `hideLabel`, `hideIndicator` props and customize the indicator style using the `indicator` prop.":
    [
      "可以用 `hideLabel`、`hideIndicator` 属性开关其中的部分，并用 `indicator` 属性定制指示器样式。",
      "`hideLabel` や `hideIndicator` プロパティで各要素の表示を切り替え、`indicator` プロパティでインジケーターのスタイルを変更できます。",
    ],
  "Use `labelKey` and `nameKey` to use a custom key for the tooltip label and name.":
    [
      "用 `labelKey` 和 `nameKey` 为提示框的标签和名称指定自定义键。",
      "`labelKey` と `nameKey` で、ツールチップのラベルと名前に独自のキーを使えます。",
    ],
  "Chart comes with the `<ChartTooltip>` and `<ChartTooltipContent>` components. You can use these two components to add custom tooltips to your chart.":
    [
      "Chart 自带 `<ChartTooltip>` 和 `<ChartTooltipContent>` 组件，可以用它们给图表添加自定义提示框。",
      "Chart には `<ChartTooltip>` と `<ChartTooltipContent>` コンポーネントが付属しています。この 2 つでチャートにカスタムツールチップを追加できます。",
    ],
  "Use the following props to customize the tooltip.": [
    "用以下属性定制提示框。",
    "次のプロパティでツールチップをカスタマイズします。",
  ],
  string: ["string", "string"],
  "The config or data key to use for the label.": [
    "用作标签的配置键或数据键。",
    "ラベルに使う設定キーまたはデータキー",
  ],
  "The config or data key to use for the name.": [
    "用作名称的配置键或数据键。",
    "名前に使う設定キーまたはデータキー",
  ],
  "`dot` `line` or `dashed`": [
    "`dot`、`line` 或 `dashed`",
    "`dot`、`line`、`dashed`",
  ],
  "The indicator style for the tooltip.": [
    "提示框的指示器样式。",
    "ツールチップのインジケーターのスタイル",
  ],
  boolean: ["boolean", "boolean"],
  "Whether to hide the label.": [
    "是否隐藏标签。",
    "ラベルを非表示にするかどうか",
  ],
  "Whether to hide the indicator.": [
    "是否隐藏指示器。",
    "インジケーターを非表示にするかどうか",
  ],
  Colors: ["颜色", "色"],
  "Colors are automatically referenced from the chart config.": [
    "颜色会自动从图表配置中引用。",
    "色はチャート設定から自動的に参照されます。",
  ],
  "To use a custom key for tooltip label and names, use the `labelKey` and `nameKey` props.":
    [
      "要为提示框的标签和名称使用自定义键，请使用 `labelKey` 和 `nameKey` 属性。",
      "ツールチップのラベルと名前に独自のキーを使うには、`labelKey` と `nameKey` プロパティを使います。",
    ],
  "This will use `Total Visitors` for label and `Chrome` and `Safari` for the tooltip names.":
    [
      "这样标签会显示 `Total Visitors`，提示框中的名称会显示 `Chrome` 和 `Safari`。",
      "これにより、ラベルには `Total Visitors`、ツールチップの名前には `Chrome` と `Safari` が使われます。",
    ],
  Legend: ["图例", "凡例"],
  "You can use the custom `<ChartLegend>` and `<ChartLegendContent>` components to add a legend to your chart.":
    [
      "可以用自定义的 `<ChartLegend>` 和 `<ChartLegendContent>` 组件给图表添加图例。",
      "カスタムコンポーネント `<ChartLegend>` と `<ChartLegendContent>` で、チャートに凡例を追加できます。",
    ],
  "To use a custom key for legend names, use the `nameKey` prop.": [
    "要为图例名称使用自定义键，请使用 `nameKey` 属性。",
    "凡例の名前に独自のキーを使うには、`nameKey` プロパティを使います。",
  ],
  "This will use `Chrome` and `Safari` for the legend names.": [
    "这样图例名称会显示 `Chrome` 和 `Safari`。",
    "これにより、凡例の名前には `Chrome` と `Safari` が使われます。",
  ],
  "You can turn on the `accessibilityLayer` prop to add an accessible layer to your chart.":
    [
      "开启 `accessibilityLayer` 属性，可以给图表添加无障碍层。",
      "`accessibilityLayer` プロパティを有効にすると、チャートにアクセシビリティ用のレイヤーを追加できます。",
    ],
  "This prop adds keyboard access and screen reader support to your charts.": [
    "该属性为图表提供键盘操作和屏幕阅读器支持。",
    "このプロパティにより、チャートがキーボード操作とスクリーンリーダーに対応します。",
  ],
} satisfies PageTranslations
