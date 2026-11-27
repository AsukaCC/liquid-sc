import type { PageTranslations } from "./types.ts"

export default {
  "The drawer component now uses [Base UI](https://base-ui.com/react/components/drawer) instead of Vaul. If you installed the previous version, see the [migration guide](#migrating-from-vaul).":
    [
      "Drawer 组件现已改用 [Base UI](https://base-ui.com/react/components/drawer)，不再基于 Vaul。如果安装过旧版本，请参阅[迁移指南](#migrating-from-vaul)。",
      "Drawer コンポーネントは Vaul ではなく [Base UI](https://base-ui.com/react/components/drawer) を使うようになりました。以前のバージョンをインストールしている場合は、[移行ガイド](#migrating-from-vaul)を参照してください。",
    ],
  "Add the following to your global styles. On iOS Safari, the drawer overlay is absolutely positioned and requires a positioned `body` to cover the viewport after the page is scrolled. See the [Base UI docs](https://base-ui.com/react/overview/quick-start#ios-26-safari) for details.":
    [
      "在全局样式中添加以下内容。在 iOS Safari 上，抽屉遮罩采用绝对定位，页面滚动后需要 `body` 也是定位元素才能覆盖整个视口。详见 [Base UI 文档](https://base-ui.com/react/overview/quick-start#ios-26-safari)。",
      "グローバルスタイルに次の内容を追加します。iOS Safari ではドロワーのオーバーレイが絶対配置になるため、ページをスクロールした後もビューポート全体を覆うには、`body` に position を指定する必要があります。詳しくは [Base UI のドキュメント](https://base-ui.com/react/overview/quick-start#ios-26-safari)を参照してください。",
    ],
  "Use the following composition to build a `Drawer`:": [
    "按以下结构组合出 `Drawer`：",
    "次の構成で `Drawer` を組み立てます：",
  ],
  "`DrawerContent` composes the portal, overlay, viewport, and popup from Base UI. For lower-level control, `DrawerPortal`, `DrawerOverlay`, and `DrawerSwipeHandle` are also exported.":
    [
      "`DrawerContent` 组合了 Base UI 的 portal、遮罩、视口和弹出层。需要更底层的控制时，还可以使用导出的 `DrawerPortal`、`DrawerOverlay` 和 `DrawerSwipeHandle`。",
      "`DrawerContent` は Base UI のポータル、オーバーレイ、ビューポート、ポップアップをまとめたものです。より細かく制御したい場合のために、`DrawerPortal`、`DrawerOverlay`、`DrawerSwipeHandle` もエクスポートしています。",
    ],
  "Custom Sizes": ["自定义尺寸", "サイズのカスタマイズ"],
  "A vertical drawer sizes itself to its content and is capped at `calc(100dvh - 6rem)` by default. A side drawer spans `75%` of the viewport width, or `24rem` on larger screens.":
    [
      "纵向抽屉的大小随内容而定，默认最高为 `calc(100dvh - 6rem)`。侧边抽屉占视口宽度的 `75%`，在大屏幕上为 `24rem`。",
      "縦方向のドロワーは内容に合わせたサイズになり、既定では最大 `calc(100dvh - 6rem)` です。横方向のドロワーはビューポート幅の `75%`、大きな画面では `24rem` になります。",
    ],
  "To customize the height of a vertical drawer, use the `h-*` and `max-h-*` utilities on `DrawerContent`.":
    [
      "要自定义纵向抽屉的高度，在 `DrawerContent` 上使用 `h-*` 和 `max-h-*` 工具类。",
      "縦方向のドロワーの高さを変えるには、`DrawerContent` に `h-*` と `max-h-*` ユーティリティを指定します。",
    ],
  "To customize the width of a side drawer, use the `w-*` and `max-w-*` utilities on `DrawerContent`.":
    [
      "要自定义侧边抽屉的宽度，在 `DrawerContent` 上使用 `w-*` 和 `max-w-*` 工具类。",
      "横方向のドロワーの幅を変えるには、`DrawerContent` に `w-*` と `max-w-*` ユーティリティを指定します。",
    ],
  "When the same component renders in multiple directions, scope an override to one axis using the `data-[swipe-axis=*]` variants.":
    [
      "同一组件会在多个方向上渲染时，用 `data-[swipe-axis=*]` 变体把覆盖样式限定在某一个轴上。",
      "同じコンポーネントを複数の方向で表示する場合は、`data-[swipe-axis=*]` バリアントで上書きを片方の軸に限定します。",
    ],
  "To make a region of the drawer scrollable, make the scroll container a flex item. Avoid `h-full`, which does not resolve inside a content-sized drawer.":
    [
      "要让抽屉的某个区域可滚动，把滚动容器设为 flex 子项。避免使用 `h-full`，它在随内容定高的抽屉里无法生效。",
      "ドロワーの一部をスクロール可能にするには、スクロールコンテナを flex アイテムにします。内容に合わせたサイズのドロワーでは `h-full` が解決されないため、使わないでください。",
    ],
  Styling: ["样式", "スタイル"],
  "The drawer exposes CSS variables for style-level customization. Set the sizing variables on `DrawerContent`. Set the overlay variable on `[data-slot=drawer-overlay]` in your CSS.":
    [
      "抽屉提供了 CSS 变量用于样式定制。尺寸相关变量设置在 `DrawerContent` 上，遮罩变量在 CSS 中设置在 `[data-slot=drawer-overlay]` 上。",
      "ドロワーはスタイル調整用の CSS 変数を公開しています。サイズ関連の変数は `DrawerContent` に、オーバーレイの変数は CSS で `[data-slot=drawer-overlay]` に設定します。",
    ],
  Variable: ["变量", "変数"],
  "Floats the drawer from the viewport edges.": [
    "让抽屉与视口边缘保持间距，呈悬浮效果。",
    "ドロワーをビューポートの端から離して浮かせる",
  ],
  "Fills the gap behind the drawer on swipe overshoot.": [
    "滑动超出时填充抽屉后方的空隙。",
    "スワイプで行き過ぎたときにドロワーの背後の隙間を埋める",
  ],
  "Minimum overlay opacity. Defaults to `0.5` when snap points are active.": [
    "遮罩的最小不透明度。启用吸附点时默认为 `0.5`。",
    "オーバーレイの最小不透明度。スナップポイントが有効なときの既定値は `0.5`",
  ],
  "The drawer also sets data attributes you can target with variants such as `data-[swipe-direction=down]:` on `DrawerContent`, or `group-data-[swipe-axis=y]/drawer-popup:` on its descendants.":
    [
      "抽屉还会设置一些 data 属性，可以用变体来匹配，例如在 `DrawerContent` 上使用 `data-[swipe-direction=down]:`，或在其后代元素上使用 `group-data-[swipe-axis=y]/drawer-popup:`。",
      "ドロワーは data 属性も設定します。`DrawerContent` では `data-[swipe-direction=down]:`、その子孫では `group-data-[swipe-axis=y]/drawer-popup:` のようなバリアントで対象にできます。",
    ],
  Attribute: ["属性", "属性"],
  Values: ["取值", "値"],
  "Set when": ["设置时机", "設定される条件"],
  "Always.": ["始终。", "常に"],
  Present: ["存在", "あり"],
  "The drawer has snap points.": [
    "抽屉设置了吸附点。",
    "ドロワーにスナップポイントがある",
  ],
  "The drawer is at the full snap point.": [
    "抽屉处于完全展开的吸附点。",
    "ドロワーが最大のスナップポイントにある",
  ],
  "A swipe is in progress.": ["正在滑动。", "スワイプ中"],
  "A nested drawer is open on top.": [
    "上方打开了嵌套抽屉。",
    "上に入れ子のドロワーが開いている",
  ],
  Position: ["位置", "位置"],
  "Use the `swipeDirection` prop to set the side of the drawer.": [
    "用 `swipeDirection` 属性设置抽屉所在的边。",
    "`swipeDirection` プロパティでドロワーを表示する側を設定します。",
  ],
  "Available options are `up`, `right`, `down`, and `left`.": [
    "可选值为 `up`、`right`、`down` 和 `left`。",
    "指定できる値は `up`、`right`、`down`、`left` です。",
  ],
  "Swipe Handle": ["滑动手柄", "スワイプハンドル"],
  "Use `showSwipeHandle` on `Drawer` to render a swipe handle.": [
    "在 `Drawer` 上使用 `showSwipeHandle` 渲染滑动手柄。",
    "`Drawer` に `showSwipeHandle` を指定すると、スワイプハンドルを表示します。",
  ],
  Nested: ["嵌套", "入れ子"],
  "Open drawers from inside another drawer. Parent drawers stay mounted and stack behind the frontmost drawer.":
    [
      "在一个抽屉内打开另一个抽屉。父级抽屉保持挂载，叠放在最前面的抽屉后方。",
      "ドロワーの中から別のドロワーを開きます。親のドロワーはマウントされたまま、最前面のドロワーの背後に重なります。",
    ],
  "Non Modal": ["非模态", "非モーダル"],
  'Set `modal={false}` to allow interaction with the rest of the page while the drawer is open. Combine with `disablePointerDismissal` to prevent the drawer from closing on outside presses. Use `modal="trap-focus"` to keep focus inside the drawer while leaving scroll and pointer interaction unrestricted.':
    [
      '设置 `modal={false}` 后，抽屉打开时仍可与页面其他部分交互。配合 `disablePointerDismissal` 可防止点击外部时关闭抽屉。使用 `modal="trap-focus"` 可把焦点限制在抽屉内，同时不限制滚动和指针交互。',
      '`modal={false}` を設定すると、ドロワーを開いている間もページの他の部分を操作できます。`disablePointerDismissal` と組み合わせると、外側を押してもドロワーが閉じなくなります。`modal="trap-focus"` を使うと、スクロールとポインター操作は制限せずに、フォーカスだけをドロワー内に留めます。',
    ],
  "Snap Points": ["吸附点", "スナップポイント"],
  "Use `snapPoints` to snap a drawer to preset heights. Numbers between `0` and `1` represent fractions of the viewport. Numbers greater than `1` are treated as pixel values. String values support `px` and `rem` units. Snap points apply to vertical drawers.":
    [
      "用 `snapPoints` 让抽屉吸附到预设高度。`0` 到 `1` 之间的数字表示视口的比例，大于 `1` 的数字视为像素值，字符串支持 `px` 和 `rem` 单位。吸附点仅适用于纵向抽屉。",
      "`snapPoints` を使うと、ドロワーをあらかじめ決めた高さにスナップさせられます。`0` から `1` の数値はビューポートに対する割合、`1` より大きい数値はピクセル値として扱います。文字列では `px` と `rem` の単位を使えます。スナップポイントは縦方向のドロワーに適用されます。",
    ],
  "Track the active snap point with the controlled `snapPoint` and `onSnapPointChange` props. At the full snap point, the drawer gets a `data-expanded` attribute you can style with the `data-expanded:` variant.":
    [
      "用受控的 `snapPoint` 和 `onSnapPointChange` 属性跟踪当前吸附点。处于完全展开的吸附点时，抽屉会带上 `data-expanded` 属性，可以用 `data-expanded:` 变体设置样式。",
      "制御された `snapPoint` と `onSnapPointChange` プロパティで、現在のスナップポイントを追跡します。最大のスナップポイントでは、ドロワーに `data-expanded` 属性が付き、`data-expanded:` バリアントでスタイルを指定できます。",
    ],
  Responsive: ["响应式", "レスポンシブ"],
  "You can combine the `Dialog` and `Drawer` components to create a responsive dialog. This renders a `Dialog` component on desktop and a `Drawer` on mobile.":
    [
      "可以组合 `Dialog` 和 `Drawer` 组件做出响应式对话框：桌面端渲染 `Dialog`，移动端渲染 `Drawer`。",
      "`Dialog` と `Drawer` コンポーネントを組み合わせて、レスポンシブなダイアログを作れます。デスクトップでは `Dialog`、モバイルでは `Drawer` を表示します。",
    ],
  "Migrating from Vaul": ["从 Vaul 迁移", "Vaul からの移行"],
  "The base drawer now uses [Base UI](https://base-ui.com/react/components/drawer) instead of Vaul. If you installed the previous base drawer, update your usage to the Base UI API.":
    [
      "base 版抽屉现已改用 [Base UI](https://base-ui.com/react/components/drawer)，不再基于 Vaul。如果安装过旧版 base 抽屉，请将用法更新为 Base UI 的 API。",
      "base 版のドロワーは Vaul ではなく [Base UI](https://base-ui.com/react/components/drawer) を使うようになりました。以前の base 版ドロワーをインストールしている場合は、Base UI の API に合わせて使い方を更新してください。",
    ],
  "Update the dependency.": ["更新依赖。", "依存関係を更新します。"],
  "Replace `direction` with `swipeDirection`.": [
    "把 `direction` 替换为 `swipeDirection`。",
    "`direction` を `swipeDirection` に置き換えます。",
  ],
  "Use `down` instead of `bottom`, and `up` instead of `top`. `left` and `right` stay the same.":
    [
      "用 `down` 代替 `bottom`，用 `up` 代替 `top`。`left` 和 `right` 保持不变。",
      "`bottom` の代わりに `down`、`top` の代わりに `up` を使います。`left` と `right` はそのままです。",
    ],
  "Replace `asChild` with `render`.": [
    "把 `asChild` 替换为 `render`。",
    "`asChild` を `render` に置き換えます。",
  ],
  "For `DrawerTrigger`, pass the trigger element to the `render` prop.": [
    "对于 `DrawerTrigger`，把触发元素传给 `render` 属性。",
    "`DrawerTrigger` では、トリガー要素を `render` プロパティに渡します。",
  ],
  "For `DrawerClose`, pass the close element to the `render` prop.": [
    "对于 `DrawerClose`，把关闭元素传给 `render` 属性。",
    "`DrawerClose` では、閉じる要素を `render` プロパティに渡します。",
  ],
  "Update snap point props.": [
    "更新吸附点属性。",
    "スナップポイントのプロパティを更新します。",
  ],
  "If you use snap points, rename the controlled snap point props and the sequential snap point prop.":
    [
      "如果用到了吸附点，请重命名受控吸附点属性和顺序吸附属性。",
      "スナップポイントを使っている場合は、制御用のスナップポイントのプロパティと、順番にスナップさせるプロパティの名前を変更します。",
    ],
  "Update animation and focus props.": [
    "更新动画和焦点属性。",
    "アニメーションとフォーカスのプロパティを更新します。",
  ],
  "Review Vaul-only props.": [
    "检查 Vaul 独有的属性。",
    "Vaul 固有のプロパティを見直します。",
  ],
  "Vaul props like `handleOnly`, `repositionInputs`, and `shouldScaleBackground` do not have one-to-one replacements in the base drawer API. Use Base UI props such as `disablePointerDismissal`, `modal`, `snapPoints`, or controlled `open` state for the behavior you need.":
    [
      "`handleOnly`、`repositionInputs`、`shouldScaleBackground` 等 Vaul 属性在 base 抽屉 API 中没有一一对应的替代项。请根据需要的行为，改用 `disablePointerDismissal`、`modal`、`snapPoints` 或受控的 `open` 状态等 Base UI 属性。",
      "`handleOnly`、`repositionInputs`、`shouldScaleBackground` などの Vaul のプロパティには、base 版ドロワーの API に 1 対 1 で対応するものがありません。必要な動作に応じて、`disablePointerDismissal`、`modal`、`snapPoints`、制御された `open` 状態などの Base UI のプロパティを使ってください。",
    ],
  "Update custom data attribute selectors.": [
    "更新自定义的 data 属性选择器。",
    "独自の data 属性セレクターを更新します。",
  ],
  "Replace Vaul's `data-vaul-drawer-direction` selectors with Base UI's `data-swipe-direction` selectors.":
    [
      "把 Vaul 的 `data-vaul-drawer-direction` 选择器替换为 Base UI 的 `data-swipe-direction` 选择器。",
      "Vaul の `data-vaul-drawer-direction` セレクターを、Base UI の `data-swipe-direction` セレクターに置き換えます。",
    ],
  "Base UI also exposes attributes like `data-swiping`, `data-starting-style`, and `data-ending-style` for swipe and transition states. Descendants inside `DrawerContent` can use `group-data-[swipe-axis=x]/drawer-popup` and `group-data-[swipe-axis=y]/drawer-popup` for axis-specific styling.":
    [
      "Base UI 还提供 `data-swiping`、`data-starting-style`、`data-ending-style` 等属性，用于表示滑动和过渡状态。`DrawerContent` 内的后代元素可以用 `group-data-[swipe-axis=x]/drawer-popup` 和 `group-data-[swipe-axis=y]/drawer-popup` 按轴设置样式。",
      "Base UI は、スワイプやトランジションの状態を表す `data-swiping`、`data-starting-style`、`data-ending-style` などの属性も公開しています。`DrawerContent` 内の子孫要素では、`group-data-[swipe-axis=x]/drawer-popup` と `group-data-[swipe-axis=y]/drawer-popup` を使って軸ごとにスタイルを指定できます。",
    ],
  "See the [Base UI documentation](https://base-ui.com/react/components/drawer) for the full API reference.":
    [
      "完整的 API 参考见 [Base UI 文档](https://base-ui.com/react/components/drawer)。",
      "API の詳細は [Base UI のドキュメント](https://base-ui.com/react/components/drawer)を参照してください。",
    ],
} satisfies PageTranslations
