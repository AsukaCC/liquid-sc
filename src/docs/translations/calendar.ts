import type { PageTranslations } from "./types.ts"

export default {
  "The `Calendar` component is built on top of [React DayPicker](https://react-day-picker.js.org).":
    [
      "`Calendar` 组件基于 [React DayPicker](https://react-day-picker.js.org) 构建。",
      "`Calendar` コンポーネントは [React DayPicker](https://react-day-picker.js.org) をベースに作られています。",
    ],
  "You can use the `<Calendar>` component to build a date picker. See the [Date Picker](/docs/components/base/date-picker) page for more information.":
    [
      "可以用 `<Calendar>` 组件构建日期选择器，详见[日期选择器](/docs/components/base/date-picker)页面。",
      "`<Calendar>` コンポーネントで日付ピッカーを作れます。詳しくは[日付ピッカー](/docs/components/base/date-picker)のページを参照してください。",
    ],
  "Persian / Hijri / Jalali Calendar": [
    "波斯历 / 伊斯兰历 / 贾拉里历",
    "ペルシア暦／ヒジュラ暦／ジャラーリー暦",
  ],
  "To use the Persian calendar, edit `components/ui/calendar.tsx` and replace `react-day-picker` with `react-day-picker/persian`.":
    [
      "要使用波斯历，请编辑 `components/ui/calendar.tsx`，把 `react-day-picker` 替换为 `react-day-picker/persian`。",
      "ペルシア暦を使うには、`components/ui/calendar.tsx` を編集し、`react-day-picker` を `react-day-picker/persian` に置き換えます。",
    ],
  "Selected Date (With TimeZone)": [
    "选中日期（带时区）",
    "日付の選択（タイムゾーン指定）",
  ],
  "The Calendar component accepts a `timeZone` prop to ensure dates are displayed and selected in the user's local timezone.":
    [
      "Calendar 组件接受 `timeZone` 属性，确保日期按用户本地时区显示和选择。",
      "Calendar コンポーネントは `timeZone` プロパティを受け取り、日付がユーザーのローカルタイムゾーンで表示・選択されるようにします。",
    ],
  "**Note:** If you notice a selected date offset (for example, selecting the 20th highlights the 19th), make sure the `timeZone` prop is set to the user's local timezone.":
    [
      "**注意：**如果发现选中的日期有偏差（例如选择 20 日却高亮了 19 日），请确认 `timeZone` 属性已设置为用户的本地时区。",
      "**注意：**選択した日付がずれる場合（たとえば 20 日を選ぶと 19 日がハイライトされる）は、`timeZone` プロパティがユーザーのローカルタイムゾーンに設定されているか確認してください。",
    ],
  "**Why client-side?** The timezone is detected using `Intl.DateTimeFormat().resolvedOptions().timeZone` inside a `useEffect` to ensure compatibility with server-side rendering. Detecting the timezone during render would cause hydration mismatches, as the server and client may be in different timezones.":
    [
      "**为什么在客户端检测？**时区是在 `useEffect` 中通过 `Intl.DateTimeFormat().resolvedOptions().timeZone` 检测的，以兼容服务端渲染。如果在渲染期间检测时区，服务端和客户端可能处于不同时区，会导致水合不匹配。",
      "**なぜクライアント側なのか：**サーバーサイドレンダリングとの互換性を保つため、タイムゾーンは `useEffect` 内で `Intl.DateTimeFormat().resolvedOptions().timeZone` を使って検出します。レンダリング中に検出すると、サーバーとクライアントでタイムゾーンが異なる場合にハイドレーションの不一致が起こります。",
    ],
  'A basic calendar component. We used `className="rounded-lg border"` to style the calendar.':
    [
      '基础日历组件。我们用 `className="rounded-lg border"` 设置了日历的样式。',
      '基本的なカレンダーコンポーネントです。`className="rounded-lg border"` でスタイルを付けています。',
    ],
  "Range Calendar": ["范围日历", "範囲カレンダー"],
  'Use the `mode="range"` prop to enable range selection.': [
    '使用 `mode="range"` 属性启用范围选择。',
    '`mode="range"` プロパティで範囲選択を有効にします。',
  ],
  "Month and Year Selector": ["月份和年份选择", "月と年の選択"],
  'Use `captionLayout="dropdown"` to show month and year dropdowns.': [
    '使用 `captionLayout="dropdown"` 显示月份和年份下拉菜单。',
    '`captionLayout="dropdown"` で月と年のドロップダウンを表示します。',
  ],
  Presets: ["预设", "プリセット"],
  "Date and Time Picker": ["日期和时间选择", "日付と時刻の選択"],
  "Booked dates": ["已预订的日期", "予約済みの日付"],
  "Custom Cell Size": ["自定义单元格尺寸", "セルサイズのカスタマイズ"],
  "You can customize the size of calendar cells using the `--cell-size` CSS variable. You can also make it responsive by using breakpoint-specific values:":
    [
      "可以用 CSS 变量 `--cell-size` 自定义日历单元格的尺寸，也可以按断点设置不同的值来实现响应式：",
      "カレンダーのセルサイズは CSS 変数 `--cell-size` でカスタマイズできます。ブレークポイントごとの値を使ってレスポンシブにすることもできます。",
    ],
  "Or use fixed values:": ["或者使用固定值：", "固定値を使うこともできます。"],
  "Week Numbers": ["周数", "週番号"],
  "Use `showWeekNumber` to show week numbers.": [
    "使用 `showWeekNumber` 显示周数。",
    "`showWeekNumber` で週番号を表示します。",
  ],
  "See also the [Hijri Guide](#persian--hijri--jalali-calendar) for enabling the Persian / Hijri / Jalali calendar.":
    [
      "启用波斯历 / 伊斯兰历 / 贾拉里历的方法，另见[伊斯兰历指南](#persian--hijri--jalali-calendar)。",
      "ペルシア暦／ヒジュラ暦／ジャラーリー暦を有効にする方法は、[ヒジュラ暦ガイド](#persian--hijri--jalali-calendar)も参照してください。",
    ],
  "When using RTL, import the locale from `react-day-picker/locale` and pass both the `locale` and `dir` props to the Calendar component:":
    [
      "使用 RTL 时，从 `react-day-picker/locale` 导入语言区域，并同时给 Calendar 组件传入 `locale` 和 `dir` 属性：",
      "RTL で使う場合は、`react-day-picker/locale` からロケールをインポートし、Calendar コンポーネントに `locale` と `dir` の両方のプロパティを渡します。",
    ],
  "See the [React DayPicker](https://react-day-picker.js.org) documentation for more information on the `Calendar` component.":
    [
      "关于 `Calendar` 组件的更多信息，请参阅 [React DayPicker](https://react-day-picker.js.org) 文档。",
      "`Calendar` コンポーネントの詳細は [React DayPicker](https://react-day-picker.js.org) のドキュメントを参照してください。",
    ],
  "If you're upgrading from a previous version of the `Calendar` component, you'll need to apply the following updates to add locale support:":
    [
      "如果从旧版 `Calendar` 组件升级，需要进行以下更新来添加语言区域支持：",
      "以前のバージョンの `Calendar` コンポーネントからアップグレードする場合は、ロケール対応のために次の更新を行う必要があります。",
    ],
  "Import the `Locale` type.": [
    "导入 `Locale` 类型。",
    "`Locale` 型をインポートします。",
  ],
  "Add `Locale` to your imports from `react-day-picker`:": [
    "在从 `react-day-picker` 的导入中加入 `Locale`：",
    "`react-day-picker` からのインポートに `Locale` を追加します。",
  ],
  "Add `locale` prop to the Calendar component.": [
    "给 Calendar 组件添加 `locale` 属性。",
    "Calendar コンポーネントに `locale` プロパティを追加します。",
  ],
  "Add the `locale` prop to the component's props:": [
    "在组件的属性中加入 `locale`：",
    "コンポーネントのプロパティに `locale` を追加します。",
  ],
  "Pass `locale` to DayPicker.": [
    "将 `locale` 传给 DayPicker。",
    "`locale` を DayPicker に渡します。",
  ],
  "Pass the `locale` prop to the `DayPicker` component:": [
    "将 `locale` 属性传给 `DayPicker` 组件：",
    "`DayPicker` コンポーネントに `locale` プロパティを渡します。",
  ],
  "Update CalendarDayButton to accept locale.": [
    "让 CalendarDayButton 接受 locale。",
    "CalendarDayButton が locale を受け取れるようにします。",
  ],
  "Update the `CalendarDayButton` component signature and pass `locale`:": [
    "更新 `CalendarDayButton` 组件的签名并传入 `locale`：",
    "`CalendarDayButton` コンポーネントのシグネチャを更新し、`locale` を渡します。",
  ],
  "Update date formatting in CalendarDayButton.": [
    "更新 CalendarDayButton 中的日期格式化。",
    "CalendarDayButton の日付フォーマットを更新します。",
  ],
  "Use `locale?.code` in the date formatting:": [
    "在日期格式化中使用 `locale?.code`：",
    "日付のフォーマットで `locale?.code` を使います。",
  ],
  "Pass locale to DayButton component.": [
    "将 locale 传给 DayButton 组件。",
    "DayButton コンポーネントに locale を渡します。",
  ],
  "Update the `DayButton` component usage to pass the `locale` prop:": [
    "更新 `DayButton` 组件的用法，传入 `locale` 属性：",
    "`DayButton` コンポーネントの使い方を更新し、`locale` プロパティを渡します。",
  ],
  "Update RTL-aware CSS classes.": [
    "更新支持 RTL 的 CSS 类名。",
    "RTL に対応した CSS クラスに更新します。",
  ],
  "Replace directional classes with logical properties for better RTL support:":
    [
      "将方向类名替换为逻辑属性，以更好地支持 RTL：",
      "RTL によりよく対応するため、方向を表すクラスを論理プロパティに置き換えます。",
    ],
  "After applying these changes, you can use the `locale` prop to provide locale-specific formatting:":
    [
      "完成这些修改后，就可以用 `locale` 属性提供特定语言区域的格式：",
      "これらの変更を適用すると、`locale` プロパティでロケールに応じたフォーマットを指定できます。",
    ],
} satisfies PageTranslations
