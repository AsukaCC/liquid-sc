export type LiquidLocale =
  "en" | "zh" | "zh-TW" | "ja" | "ko" | "es" | "fr" | "de" | "ar"

export type LiquidDirection = "ltr" | "rtl"

export interface LiquidMessages {
  close: string
  closeToast: string
  notifications: string
  toastSuccess: string
  toastInfo: string
  toastWarning: string
  toastError: string
  toastLoading: string
  previous: string
  next: string
  previousPageLabel: string
  nextPageLabel: string
  morePages: string
  more: string
  skip: string
  submit: string
  copy: string
  copied: string
  loading: string
  commandPalette: string
  commandSearchDescription: string
  sidebar: string
  sidebarMobileDescription: string
  toggleSidebar: string
  previousSlide: string
  nextSlide: string
  scrollToEnd: string
  scrollToStart: string
  clearInput: string
  showPassword: string
  hidePassword: string
  breadcrumb: string
  pagination: string
  remove: string
  messages: string
  typing: string
  reset: string
  previousMonth: string
  nextMonth: string
  questionnaireProgress: string
  questionnaireChooseError: string
}

export const LIQUID_LOCALES: readonly LiquidLocale[] = [
  "en",
  "zh",
  "zh-TW",
  "ja",
  "ko",
  "es",
  "fr",
  "de",
  "ar",
] as const

export const LIQUID_LOCALE_LABELS: Record<LiquidLocale, string> = {
  en: "English",
  zh: "简体中文",
  "zh-TW": "繁體中文",
  ja: "日本語",
  ko: "한국어",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
  ar: "العربية",
}

export const LIQUID_LOCALE_TAG: Record<LiquidLocale, string> = {
  en: "en-US",
  zh: "zh-CN",
  "zh-TW": "zh-TW",
  ja: "ja-JP",
  ko: "ko-KR",
  es: "es-ES",
  fr: "fr-FR",
  de: "de-DE",
  ar: "ar-SA",
}

export const LIQUID_LOCALE_DIR: Record<LiquidLocale, LiquidDirection> = {
  en: "ltr",
  zh: "ltr",
  "zh-TW": "ltr",
  ja: "ltr",
  ko: "ltr",
  es: "ltr",
  fr: "ltr",
  de: "ltr",
  ar: "rtl",
}

export const LIQUID_MESSAGES: Record<LiquidLocale, LiquidMessages> = {
  en: {
    close: "Close",
    closeToast: "Close notification",
    notifications: "Notifications",
    toastSuccess: "Success",
    toastInfo: "Info",
    toastWarning: "Warning",
    toastError: "Error",
    toastLoading: "Loading…",
    previous: "Previous",
    next: "Next",
    previousPageLabel: "Go to previous page",
    nextPageLabel: "Go to next page",
    morePages: "More pages",
    more: "More",
    skip: "Skip",
    submit: "Submit",
    copy: "Copy",
    copied: "Copied",
    loading: "Loading",
    commandPalette: "Command Palette",
    commandSearchDescription: "Search for a command to run...",
    sidebar: "Sidebar",
    sidebarMobileDescription: "Displays the mobile sidebar.",
    toggleSidebar: "Toggle Sidebar",
    previousSlide: "Previous slide",
    nextSlide: "Next slide",
    scrollToEnd: "Scroll to end",
    scrollToStart: "Scroll to start",
    clearInput: "Clear input",
    showPassword: "Show password",
    hidePassword: "Hide password",
    breadcrumb: "Breadcrumb",
    pagination: "Pagination",
    remove: "Remove",
    messages: "Messages",
    typing: "Typing…",
    reset: "Reset",
    previousMonth: "Go to previous month",
    nextMonth: "Go to next month",
    questionnaireProgress: "Questionnaire progress",
    questionnaireChooseError: "Choose an answer to continue.",
  },
  zh: {
    close: "关闭",
    closeToast: "关闭通知",
    notifications: "通知",
    toastSuccess: "成功",
    toastInfo: "提示",
    toastWarning: "警告",
    toastError: "错误",
    toastLoading: "加载中…",
    previous: "上一页",
    next: "下一页",
    previousPageLabel: "跳转到上一页",
    nextPageLabel: "跳转到下一页",
    morePages: "更多页码",
    more: "更多",
    skip: "跳过",
    submit: "提交",
    copy: "复制",
    copied: "已复制",
    loading: "加载中",
    commandPalette: "命令面板",
    commandSearchDescription: "搜索要执行的命令…",
    sidebar: "侧边栏",
    sidebarMobileDescription: "显示移动端侧边栏。",
    toggleSidebar: "切换侧边栏",
    previousSlide: "上一张幻灯片",
    nextSlide: "下一张幻灯片",
    scrollToEnd: "滚动到底部",
    scrollToStart: "滚动到顶部",
    clearInput: "清除输入",
    showPassword: "显示密码",
    hidePassword: "隐藏密码",
    breadcrumb: "面包屑导航",
    pagination: "分页导航",
    remove: "移除",
    messages: "消息列表",
    typing: "正在输入…",
    reset: "重置",
    previousMonth: "上个月",
    nextMonth: "下个月",
    questionnaireProgress: "问卷进度",
    questionnaireChooseError: "请选择一个答案以继续。",
  },
  "zh-TW": {
    close: "關閉",
    closeToast: "關閉通知",
    notifications: "通知",
    toastSuccess: "成功",
    toastInfo: "資訊",
    toastWarning: "警告",
    toastError: "錯誤",
    toastLoading: "載入中…",
    previous: "上一頁",
    next: "下一頁",
    previousPageLabel: "前往上一頁",
    nextPageLabel: "前往下一頁",
    morePages: "更多頁碼",
    more: "更多",
    skip: "略過",
    submit: "送出",
    copy: "複製",
    copied: "已複製",
    loading: "載入中",
    commandPalette: "指令面板",
    commandSearchDescription: "搜尋要執行的指令…",
    sidebar: "側邊欄",
    sidebarMobileDescription: "顯示行動版側邊欄。",
    toggleSidebar: "切換側邊欄",
    previousSlide: "上一張投影片",
    nextSlide: "下一張投影片",
    scrollToEnd: "捲動至底部",
    scrollToStart: "捲動至頂部",
    clearInput: "清除輸入",
    showPassword: "顯示密碼",
    hidePassword: "隱藏密碼",
    breadcrumb: "麵包屑導覽",
    pagination: "分頁導覽",
    remove: "移除",
    messages: "訊息列表",
    typing: "正在輸入…",
    reset: "重設",
    previousMonth: "上個月",
    nextMonth: "下個月",
    questionnaireProgress: "問卷進度",
    questionnaireChooseError: "請選擇一個答案以繼續。",
  },
  ja: {
    close: "閉じる",
    closeToast: "通知を閉じる",
    notifications: "通知",
    toastSuccess: "成功",
    toastInfo: "情報",
    toastWarning: "警告",
    toastError: "エラー",
    toastLoading: "読み込み中…",
    previous: "前へ",
    next: "次へ",
    previousPageLabel: "前のページへ",
    nextPageLabel: "次のページへ",
    morePages: "その他のページ",
    more: "その他",
    skip: "スキップ",
    submit: "送信",
    copy: "コピー",
    copied: "コピーしました",
    loading: "読み込み中",
    commandPalette: "コマンドパレット",
    commandSearchDescription: "実行するコマンドを検索…",
    sidebar: "サイドバー",
    sidebarMobileDescription: "モバイル用サイドバーを表示します。",
    toggleSidebar: "サイドバーを切り替え",
    previousSlide: "前のスライド",
    nextSlide: "次のスライド",
    scrollToEnd: "末尾へスクロール",
    scrollToStart: "先頭へスクロール",
    clearInput: "入力をクリア",
    showPassword: "パスワードを表示",
    hidePassword: "パスワードを隠す",
    breadcrumb: "パンくずリスト",
    pagination: "ページネーション",
    remove: "削除",
    messages: "メッセージ一覧",
    typing: "入力中…",
    reset: "リセット",
    previousMonth: "前の月へ",
    nextMonth: "次の月へ",
    questionnaireProgress: "アンケートの進捗",
    questionnaireChooseError: "続行するには回答を選択してください。",
  },
  ko: {
    close: "닫기",
    closeToast: "알림 닫기",
    notifications: "알림",
    toastSuccess: "성공",
    toastInfo: "정보",
    toastWarning: "경고",
    toastError: "오류",
    toastLoading: "불러오는 중…",
    previous: "이전",
    next: "다음",
    previousPageLabel: "이전 페이지로 이동",
    nextPageLabel: "다음 페이지로 이동",
    morePages: "더 많은 페이지",
    more: "더 보기",
    skip: "건너뛰기",
    submit: "제출",
    copy: "복사",
    copied: "복사됨",
    loading: "불러오는 중",
    commandPalette: "명령 팔레트",
    commandSearchDescription: "실행할 명령을 검색하세요…",
    sidebar: "사이드바",
    sidebarMobileDescription: "모바일 사이드바를 표시합니다.",
    toggleSidebar: "사이드바 전환",
    previousSlide: "이전 슬라이드",
    nextSlide: "다음 슬라이드",
    scrollToEnd: "맨 아래로 스크롤",
    scrollToStart: "맨 위로 스크롤",
    clearInput: "입력 지우기",
    showPassword: "비밀번호 표시",
    hidePassword: "비밀번호 숨기기",
    breadcrumb: "이동 경로",
    pagination: "페이지네이션",
    remove: "제거",
    messages: "메시지",
    typing: "입력 중…",
    reset: "초기화",
    previousMonth: "이전 달로 이동",
    nextMonth: "다음 달로 이동",
    questionnaireProgress: "설문 진행률",
    questionnaireChooseError: "계속하려면 답변을 선택하세요.",
  },
  es: {
    close: "Cerrar",
    closeToast: "Cerrar notificación",
    notifications: "Notificaciones",
    toastSuccess: "Éxito",
    toastInfo: "Información",
    toastWarning: "Advertencia",
    toastError: "Error",
    toastLoading: "Cargando…",
    previous: "Anterior",
    next: "Siguiente",
    previousPageLabel: "Ir a la página anterior",
    nextPageLabel: "Ir a la página siguiente",
    morePages: "Más páginas",
    more: "Más",
    skip: "Omitir",
    submit: "Enviar",
    copy: "Copiar",
    copied: "Copiado",
    loading: "Cargando",
    commandPalette: "Paleta de comandos",
    commandSearchDescription: "Busca un comando para ejecutar…",
    sidebar: "Barra lateral",
    sidebarMobileDescription: "Muestra la barra lateral móvil.",
    toggleSidebar: "Alternar barra lateral",
    previousSlide: "Diapositiva anterior",
    nextSlide: "Diapositiva siguiente",
    scrollToEnd: "Ir al final",
    scrollToStart: "Ir al principio",
    clearInput: "Borrar entrada",
    showPassword: "Mostrar contraseña",
    hidePassword: "Ocultar contraseña",
    breadcrumb: "Ruta de navegación",
    pagination: "Paginación",
    remove: "Eliminar",
    messages: "Mensajes",
    typing: "Escribiendo…",
    reset: "Restablecer",
    previousMonth: "Ir al mes anterior",
    nextMonth: "Ir al mes siguiente",
    questionnaireProgress: "Progreso del cuestionario",
    questionnaireChooseError: "Elige una respuesta para continuar.",
  },
  fr: {
    close: "Fermer",
    closeToast: "Fermer la notification",
    notifications: "Notifications",
    toastSuccess: "Succès",
    toastInfo: "Information",
    toastWarning: "Avertissement",
    toastError: "Erreur",
    toastLoading: "Chargement…",
    previous: "Précédent",
    next: "Suivant",
    previousPageLabel: "Aller à la page précédente",
    nextPageLabel: "Aller à la page suivante",
    morePages: "Plus de pages",
    more: "Plus",
    skip: "Ignorer",
    submit: "Envoyer",
    copy: "Copier",
    copied: "Copié",
    loading: "Chargement",
    commandPalette: "Palette de commandes",
    commandSearchDescription: "Rechercher une commande à exécuter…",
    sidebar: "Barre latérale",
    sidebarMobileDescription: "Affiche la barre latérale mobile.",
    toggleSidebar: "Basculer la barre latérale",
    previousSlide: "Diapositive précédente",
    nextSlide: "Diapositive suivante",
    scrollToEnd: "Défiler vers la fin",
    scrollToStart: "Défiler vers le début",
    clearInput: "Effacer la saisie",
    showPassword: "Afficher le mot de passe",
    hidePassword: "Masquer le mot de passe",
    breadcrumb: "Fil d'Ariane",
    pagination: "Pagination",
    remove: "Supprimer",
    messages: "Messages",
    typing: "En train d'écrire…",
    reset: "Réinitialiser",
    previousMonth: "Mois précédent",
    nextMonth: "Mois suivant",
    questionnaireProgress: "Progression du questionnaire",
    questionnaireChooseError: "Choisissez une réponse pour continuer.",
  },
  de: {
    close: "Schließen",
    closeToast: "Benachrichtigung schließen",
    notifications: "Benachrichtigungen",
    toastSuccess: "Erfolg",
    toastInfo: "Info",
    toastWarning: "Warnung",
    toastError: "Fehler",
    toastLoading: "Wird geladen…",
    previous: "Zurück",
    next: "Weiter",
    previousPageLabel: "Zur vorherigen Seite",
    nextPageLabel: "Zur nächsten Seite",
    morePages: "Weitere Seiten",
    more: "Mehr",
    skip: "Überspringen",
    submit: "Absenden",
    copy: "Kopieren",
    copied: "Kopiert",
    loading: "Wird geladen",
    commandPalette: "Befehlspalette",
    commandSearchDescription: "Nach einem Befehl suchen…",
    sidebar: "Seitenleiste",
    sidebarMobileDescription: "Zeigt die mobile Seitenleiste an.",
    toggleSidebar: "Seitenleiste umschalten",
    previousSlide: "Vorherige Folie",
    nextSlide: "Nächste Folie",
    scrollToEnd: "Ans Ende scrollen",
    scrollToStart: "An den Anfang scrollen",
    clearInput: "Eingabe löschen",
    showPassword: "Passwort anzeigen",
    hidePassword: "Passwort verbergen",
    breadcrumb: "Brotkrumen",
    pagination: "Seitennummerierung",
    remove: "Entfernen",
    messages: "Nachrichten",
    typing: "Schreibt…",
    reset: "Zurücksetzen",
    previousMonth: "Zum vorherigen Monat",
    nextMonth: "Zum nächsten Monat",
    questionnaireProgress: "Fortschritt des Fragebogens",
    questionnaireChooseError: "Wähle eine Antwort aus, um fortzufahren.",
  },
  ar: {
    close: "إغلاق",
    closeToast: "إغلاق الإشعار",
    notifications: "الإشعارات",
    toastSuccess: "نجاح",
    toastInfo: "معلومات",
    toastWarning: "تحذير",
    toastError: "خطأ",
    toastLoading: "جاري التحميل…",
    previous: "السابق",
    next: "التالي",
    previousPageLabel: "الانتقال إلى الصفحة السابقة",
    nextPageLabel: "الانتقال إلى الصفحة التالية",
    morePages: "المزيد من الصفحات",
    more: "المزيد",
    skip: "تخطي",
    submit: "إرسال",
    copy: "نسخ",
    copied: "تم النسخ",
    loading: "جاري التحميل",
    commandPalette: "لوحة الأوامر",
    commandSearchDescription: "ابحث عن أمر لتنفيذه…",
    sidebar: "الشريط الجانبي",
    sidebarMobileDescription: "يعرض الشريط الجانبي للجوال.",
    toggleSidebar: "تبديل الشريط الجانبي",
    previousSlide: "الشريحة السابقة",
    nextSlide: "الشريحة التالية",
    scrollToEnd: "التمرير إلى النهاية",
    scrollToStart: "التمرير إلى البداية",
    clearInput: "مسح الإدخال",
    showPassword: "إظهار كلمة المرور",
    hidePassword: "إخفاء كلمة المرور",
    breadcrumb: "مسار التنقل",
    pagination: "ترقيم الصفحات",
    remove: "إزالة",
    messages: "الرسائل",
    typing: "يكتب…",
    reset: "إعادة تعيين",
    previousMonth: "الانتقال إلى الشهر السابق",
    nextMonth: "الانتقال إلى الشهر التالي",
    questionnaireProgress: "تقدم الاستبيان",
    questionnaireChooseError: "اختر إجابة للمتابعة.",
  },
}

export function isLiquidLocale(value: string | null): value is LiquidLocale {
  return value !== null && (LIQUID_LOCALES as readonly string[]).includes(value)
}

export function matchLocaleTag(tag: string): LiquidLocale | null {
  const normalized = tag.trim().toLowerCase().replaceAll("_", "-")
  if (!normalized) return null

  if (
    normalized === "zh-tw" ||
    normalized === "zh-hk" ||
    normalized === "zh-mo" ||
    normalized.startsWith("zh-hant")
  ) {
    return "zh-TW"
  }
  if (normalized === "zh" || normalized.startsWith("zh-")) return "zh"
  if (normalized === "ja" || normalized.startsWith("ja-")) return "ja"
  if (normalized === "ko" || normalized.startsWith("ko-")) return "ko"
  if (normalized === "es" || normalized.startsWith("es-")) return "es"
  if (normalized === "fr" || normalized.startsWith("fr-")) return "fr"
  if (normalized === "de" || normalized.startsWith("de-")) return "de"
  if (normalized === "ar" || normalized.startsWith("ar-")) return "ar"
  if (normalized === "en" || normalized.startsWith("en-")) return "en"
  return null
}

/**
 * Matches the browser's preferred language list (`navigator.languages` and
 * `navigator.language`) against supported locales, falling back to `"en"`.
 */
export function detectBrowserLocale(
  languages?: readonly string[]
): LiquidLocale {
  const candidates =
    languages ??
    (typeof navigator !== "undefined"
      ? [
          ...(Array.isArray(navigator.languages) ? navigator.languages : []),
          navigator.language,
        ].filter(Boolean)
      : [])

  for (const candidate of candidates) {
    const matched = matchLocaleTag(candidate)
    if (matched) return matched
  }
  return "en"
}

export function getLiquidDirection(locale: LiquidLocale): LiquidDirection {
  return LIQUID_LOCALE_DIR[locale] ?? "ltr"
}

export function resolveLiquidMessages(
  locale: LiquidLocale,
  overrides?: Partial<LiquidMessages>
): LiquidMessages {
  const base = LIQUID_MESSAGES[locale] ?? LIQUID_MESSAGES.en
  if (!overrides) return base
  return { ...base, ...overrides }
}
