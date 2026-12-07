import { useMemo, useState, type ReactNode } from "react"
import {
  BellIcon,
  BoldIcon,
  CheckIcon,
  Code2Icon,
  EyeIcon,
  FileTextIcon,
  Grid2x2Icon,
  ImageIcon,
  ItalicIcon,
  LayoutGridIcon,
  SearchIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
  SquareIcon,
  UnderlineIcon,
  Volume2Icon,
  WifiIcon,
} from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion.tsx"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog.tsx"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert.tsx"
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment.tsx"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar.tsx"
import { Badge } from "@/components/ui/badge.tsx"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb.tsx"
import {
  Bubble,
  BubbleContent,
  BubbleReactions,
} from "@/components/ui/bubble.tsx"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group.tsx"
import { Button } from "@/components/ui/button.tsx"
import { Calendar } from "@/components/ui/calendar.tsx"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.tsx"
import { Checkbox } from "@/components/ui/checkbox.tsx"
import {
  CodeBlock as UiCodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block.tsx"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox.tsx"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command.tsx"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu.tsx"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog.tsx"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer.tsx"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu.tsx"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty.tsx"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card.tsx"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group.tsx"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp.tsx"
import { Input } from "@/components/ui/input.tsx"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item.tsx"
import { Kbd, KbdGroup } from "@/components/ui/kbd.tsx"
import { useLiquidLocale } from "@/components/ui/locale.tsx"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar.tsx"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select.tsx"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu.tsx"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination.tsx"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover.tsx"
import { Progress } from "@/components/ui/progress.tsx"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group.tsx"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet.tsx"
import { Slider } from "@/components/ui/slider.tsx"
import { Switch } from "@/components/ui/switch.tsx"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table.tsx"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs.tsx"
import { Textarea } from "@/components/ui/textarea.tsx"
import { createToastManager, Toaster } from "@/components/ui/toast.tsx"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group.tsx"
import { Toggle } from "@/components/ui/toggle.tsx"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip.tsx"
import { GLASS_COMPONENT_META } from "@/docs/glass-meta.ts"
import { useLocale } from "@/docs/locale.tsx"
import { packageName } from "@/docs/parse.ts"
import {
  CodeBlock,
  GRID_BACKDROP_CLASS,
  WALLPAPER_BACKDROP_CLASS,
} from "@/docs/preview.tsx"
import type { LiquidGlassProp } from "@/lib/liquid-glass.ts"
import type { LiquidLocale } from "@/lib/locale.ts"
import { cn } from "cn"

type BackdropKind = "wallpaper" | "grid" | "plain"

type CopyPack = {
  title: string
  subtitle: string
  action: string
  outlineAction: string
  secondaryAction: string
  ghostAction: string
  destructiveAction: string
  cancel: string
  confirm: string
  open: string
  search: string
  rightClick: string
  hoverMe: string
  tabOne: string
  tabTwo: string
  itemOne: string
  itemTwo: string
  itemThree: string
  densitySolid: string
  densityRegular: string
  densityClear: string
  densityThick: string
  labelOn: string
  status: string
  controlCenter: string
  brightness: string
  wifi: string
  notifications: string
  sampleMessage: string
  emptyTitle: string
  emptyDesc: string
  fileName: string
  fileMeta: string
  navOverview: string
  navGlass: string
  toastTitle: string
  toastDesc: string
  showToast: string
  accordionQ: string
  accordionA: string
  tableName: string
  tableState: string
  sidebarHint: string
  sidebarBody: string
  groupLabel: string
  boldLabel: string
  italicLabel: string
  underlineLabel: string
  shortcutGlass: string
  avatarOne: string
  avatarTwo: string
}

const COPY: Record<LiquidLocale, CopyPack> = {
  zh: {
    title: "液态玻璃效果",
    subtitle: "对标苹果 Liquid Glass 材质，支持开关与通透度切换。",
    action: "立即应用",
    outlineAction: "描边按钮",
    secondaryAction: "次要按钮",
    ghostAction: "幽灵按钮",
    destructiveAction: "警告标签",
    cancel: "取消",
    confirm: "确认",
    open: "打开预览",
    search: "搜索组件或命令…",
    rightClick: "在此区域右键打开菜单",
    hoverMe: "悬停预览卡片",
    tabOne: "概览",
    tabTwo: "材质",
    itemOne: "通透模式",
    itemTwo: "标准模式",
    itemThree: "厚重模式",
    densitySolid: "实底模式",
    densityRegular: "标准玻璃",
    densityClear: "高通透玻璃",
    densityThick: "厚重玻璃",
    labelOn: "开启液态玻璃",
    status: "实时预览",
    controlCenter: "控制中心",
    brightness: "通透强度",
    wifi: "无线局域网",
    notifications: "通知摘要",
    sampleMessage: "这条消息气泡支持按需开启液态玻璃折射材质。",
    emptyTitle: "暂无项目",
    emptyDesc: "切换上方 glass 属性，实时对比实底与液态玻璃效果。",
    fileName: "LiquidGlass-Spec.pdf",
    fileMeta: "2.4 MB · 已同步",
    navOverview: "设计概览",
    navGlass: "光学折射",
    toastTitle: "材质已切换",
    toastDesc: "悬浮通知已按当前语言与 glass 属性同步。",
    showToast: "弹出液态通知",
    accordionQ: "如何控制液态玻璃开关？",
    accordionA:
      '传入 glass={false} 关闭，或传入 glass / glass="clear" / glass="thick" 切换通透层级。',
    tableName: "材质层级",
    tableState: "光学特征",
    sidebarHint: "侧边栏玻璃容器",
    sidebarBody: "导航菜单内容",
    groupLabel: "材质",
    boldLabel: "加粗",
    italicLabel: "斜体",
    underlineLabel: "下划线",
    shortcutGlass: "液态",
    avatarOne: "玻",
    avatarTwo: "璃",
  },
  "zh-TW": {
    title: "液態玻璃效果",
    subtitle: "對標蘋果 Liquid Glass 材質，支援開關與通透度切換。",
    action: "立即套用",
    outlineAction: "外框按鈕",
    secondaryAction: "次要按鈕",
    ghostAction: "透明按鈕",
    destructiveAction: "警告標籤",
    cancel: "取消",
    confirm: "確認",
    open: "開啟預覽",
    search: "搜尋元件或指令…",
    rightClick: "在此區域按右鍵開啟選單",
    hoverMe: "懸停預覽卡片",
    tabOne: "概覽",
    tabTwo: "材質",
    itemOne: "通透模式",
    itemTwo: "標準模式",
    itemThree: "厚重模式",
    densitySolid: "實底模式",
    densityRegular: "標準玻璃",
    densityClear: "高通透玻璃",
    densityThick: "厚重玻璃",
    labelOn: "開啟液態玻璃",
    status: "即時預覽",
    controlCenter: "控制中心",
    brightness: "通透強度",
    wifi: "無線網路",
    notifications: "通知摘要",
    sampleMessage: "這則訊息氣泡支援按需開啟液態玻璃折射材質。",
    emptyTitle: "尚無項目",
    emptyDesc: "切換上方 glass 屬性，即時比較實底與液態玻璃效果。",
    fileName: "LiquidGlass-Spec.pdf",
    fileMeta: "2.4 MB · 已同步",
    navOverview: "設計概覽",
    navGlass: "光學折射",
    toastTitle: "材質已切換",
    toastDesc: "懸浮通知已依目前語言與 glass 屬性即時同步。",
    showToast: "顯示液態通知",
    accordionQ: "如何控制液態玻璃開關？",
    accordionA:
      '傳入 glass={false} 關閉，或傳入 glass / glass="clear" / glass="thick" 切換通透層級。',
    tableName: "材質層級",
    tableState: "光學特徵",
    sidebarHint: "側邊欄玻璃容器",
    sidebarBody: "導覽選單內容",
    groupLabel: "材質",
    boldLabel: "粗體",
    italicLabel: "斜體",
    underlineLabel: "底線",
    shortcutGlass: "液態",
    avatarOne: "玻",
    avatarTwo: "璃",
  },
  ja: {
    title: "リキッドグラス効果",
    subtitle:
      "Apple 風の光学ガラス素材。プロパティ一つでオン／オフや透過度を切替できます。",
    action: "適用する",
    outlineAction: "アウトライン",
    secondaryAction: "セカンダリ",
    ghostAction: "ゴースト",
    destructiveAction: "警告ラベル",
    cancel: "キャンセル",
    confirm: "確認",
    open: "プレビューを開く",
    search: "コンポーネントやコマンドを検索…",
    rightClick: "ここを右クリックしてメニューを開く",
    hoverMe: "ホバーしてプレビュー",
    tabOne: "概要",
    tabTwo: "素材",
    itemOne: "クリア",
    itemTwo: "レギュラー",
    itemThree: "シック",
    densitySolid: "不透明",
    densityRegular: "標準グラス",
    densityClear: "クリアグラス",
    densityThick: "シックグラス",
    labelOn: "リキッドグラスを有効化",
    status: "ライブ",
    controlCenter: "コントロールセンター",
    brightness: "透過レベル",
    wifi: "Wi-Fi",
    notifications: "通知の要約",
    sampleMessage:
      "メッセージバブルでも必要に応じてリキッドグラスを切り替えられます。",
    emptyTitle: "項目がありません",
    emptyDesc: "上の glass プロパティを切り替えて質感を比較できます。",
    fileName: "LiquidGlass-Spec.pdf",
    fileMeta: "2.4 MB · 同期済み",
    navOverview: "デザイン概要",
    navGlass: "光学屈折",
    toastTitle: "素材を切り替えました",
    toastDesc: "通知も現在の言語と glass プロパティに連動します。",
    showToast: "通知を表示",
    accordionQ: "リキッドグラスはどう切り替えますか？",
    accordionA:
      'glass={false} でオフ、glass や glass="clear" / "thick" で透過度を変更できます。',
    tableName: "レイヤー",
    tableState: "光学特性",
    sidebarHint: "サイドバーのガラス面",
    sidebarBody: "ナビゲーション項目",
    groupLabel: "素材",
    boldLabel: "太字",
    italicLabel: "斜体",
    underlineLabel: "下線",
    shortcutGlass: "グラス",
    avatarOne: "硝",
    avatarTwo: "子",
  },
  ko: {
    title: "리퀴드 글래스 효과",
    subtitle: "Apple 스타일 광학 글래스 소재. 속성 하나로 켜기/끄기 및 투과도를 조절합니다.",
    action: "적용",
    outlineAction: "아웃라인",
    secondaryAction: "보조 버튼",
    ghostAction: "고스트",
    destructiveAction: "경고",
    cancel: "취소",
    confirm: "확인",
    open: "미리보기 열기",
    search: "컴포넌트 또는 명령 검색…",
    rightClick: "여기를 우클릭하여 메뉴 열기",
    hoverMe: "마우스를 올려 미리보기",
    tabOne: "개요",
    tabTwo: "소재",
    itemOne: "클리어",
    itemTwo: "레귤러",
    itemThree: "두꺼움",
    densitySolid: "불투명",
    densityRegular: "표준 글래스",
    densityClear: "클리어 글래스",
    densityThick: "두꺼운 글래스",
    labelOn: "리퀴드 글래스 활성화",
    status: "실시간",
    controlCenter: "제어 센터",
    brightness: "광학 깊이",
    wifi: "Wi-Fi",
    notifications: "알림 요약",
    sampleMessage: "메시지 말풍선도 필요에 따라 리퀴드 글래스를 적용할 수 있습니다.",
    emptyTitle: "항목 없음",
    emptyDesc: "위 glass 속성을 전환해 불투명과 글래스 효과를 비교해 보세요.",
    fileName: "LiquidGlass-Spec.pdf",
    fileMeta: "2.4 MB · 동기화됨",
    navOverview: "디자인 개요",
    navGlass: "광학 굴절",
    toastTitle: "소재가 업데이트됨",
    toastDesc: "알림이 현재 언어와 glass 속성에 맞춰 즉시 반영됩니다.",
    showToast: "알림 표시",
    accordionQ: "리퀴드 글래스는 어떻게 전환하나요?",
    accordionA: 'glass={false}로 끄거나 glass / glass="clear" / glass="thick"로 투과도를 선택하세요.',
    tableName: "밀도",
    tableState: "광학 특성",
    sidebarHint: "사이드바 글래스 영역",
    sidebarBody: "탐색 메뉴 항목",
    groupLabel: "소재",
    boldLabel: "굵게",
    italicLabel: "기울임",
    underlineLabel: "밑줄",
    shortcutGlass: "글래스",
    avatarOne: "유",
    avatarTwo: "리",
  },
  es: {
    title: "Efecto Vidrio Líquido",
    subtitle: "Material óptico estilo Apple con niveles de densidad ajustables.",
    action: "Aplicar",
    outlineAction: "Contorno",
    secondaryAction: "Secundario",
    ghostAction: "Fantasma",
    destructiveAction: "Alerta",
    cancel: "Cancelar",
    confirm: "Confirmar",
    open: "Abrir vista previa",
    search: "Buscar componentes o comandos…",
    rightClick: "Haz clic derecho aquí para abrir el menú",
    hoverMe: "Pasa el cursor para previsualizar",
    tabOne: "Resumen",
    tabTwo: "Material",
    itemOne: "Claro",
    itemTwo: "Estándar",
    itemThree: "Denso",
    densitySolid: "Sólido",
    densityRegular: "Estándar",
    densityClear: "Claro",
    densityThick: "Denso",
    labelOn: "Activar Vidrio Líquido",
    status: "En vivo",
    controlCenter: "Centro de control",
    brightness: "Profundidad óptica",
    wifi: "Wi-Fi",
    notifications: "Resumen de notificaciones",
    sampleMessage: "Las burbujas de mensaje también admiten vidrio líquido bajo demanda.",
    emptyTitle: "Sin elementos",
    emptyDesc: "Cambia la prop glass arriba para comparar superficies sólidas y translúcidas.",
    fileName: "LiquidGlass-Spec.pdf",
    fileMeta: "2,4 MB · Sincronizado",
    navOverview: "Resumen",
    navGlass: "Refracción",
    toastTitle: "Material actualizado",
    toastDesc: "Las notificaciones se adaptan al idioma y a la prop glass activa.",
    showToast: "Mostrar notificación",
    accordionQ: "¿Cómo alternar el Vidrio Líquido?",
    accordionA: 'Pasa glass={false} para desactivar o glass / glass="clear" / glass="thick" para elegir densidad.',
    tableName: "Densidad",
    tableState: "Perfil óptico",
    sidebarHint: "Barra lateral translúcida",
    sidebarBody: "Elementos de navegación",
    groupLabel: "Vidrio",
    boldLabel: "Negrita",
    italicLabel: "Cursiva",
    underlineLabel: "Subrayado",
    shortcutGlass: "Vidrio",
    avatarOne: "VL",
    avatarTwo: "UI",
  },
  fr: {
    title: "Effet Verre Liquide",
    subtitle: "Matériau optique inspiré d'Apple avec densités modulables.",
    action: "Appliquer",
    outlineAction: "Contour",
    secondaryAction: "Secondaire",
    ghostAction: "Fantôme",
    destructiveAction: "Alerte",
    cancel: "Annuler",
    confirm: "Confirmer",
    open: "Ouvrir l'aperçu",
    search: "Rechercher un composant ou une commande…",
    rightClick: "Clic droit ici pour ouvrir le menu",
    hoverMe: "Survoler pour prévisualiser",
    tabOne: "Aperçu",
    tabTwo: "Matériau",
    itemOne: "Clair",
    itemTwo: "Standard",
    itemThree: "Épais",
    densitySolid: "Opaque",
    densityRegular: "Standard",
    densityClear: "Clair",
    densityThick: "Épais",
    labelOn: "Activer Verre Liquide",
    status: "En direct",
    controlCenter: "Centre de contrôle",
    brightness: "Profondeur optique",
    wifi: "Wi-Fi",
    notifications: "Résumé des notifications",
    sampleMessage: "Les bulles de message peuvent activer le verre liquide à la demande.",
    emptyTitle: "Aucun élément",
    emptyDesc: "Changez la prop glass ci-dessus pour comparer opaque et verre liquide.",
    fileName: "LiquidGlass-Spec.pdf",
    fileMeta: "2,4 Mo · Synchronisé",
    navOverview: "Aperçu",
    navGlass: "Réfraction",
    toastTitle: "Matériau mis à jour",
    toastDesc: "Les notifications suivent immédiatement la langue et la prop glass.",
    showToast: "Afficher la notification",
    accordionQ: "Comment activer ou désactiver le verre liquide ?",
    accordionA: 'Utilisez glass={false} pour désactiver ou glass / glass="clear" / glass="thick".',
    tableName: "Densité",
    tableState: "Profil optique",
    sidebarHint: "Barre latérale en verre",
    sidebarBody: "Éléments de navigation",
    groupLabel: "Verre",
    boldLabel: "Gras",
    italicLabel: "Italique",
    underlineLabel: "Souligné",
    shortcutGlass: "Verre",
    avatarOne: "VL",
    avatarTwo: "UI",
  },
  de: {
    title: "Liquid-Glass-Effekt",
    subtitle: "Optisches Glasmaterial nach Apple-Vorbild mit umschaltbarer Dichte.",
    action: "Anwenden",
    outlineAction: "Kontur",
    secondaryAction: "Sekundär",
    ghostAction: "Ghost",
    destructiveAction: "Hinweis",
    cancel: "Abbrechen",
    confirm: "Bestätigen",
    open: "Vorschau öffnen",
    search: "Komponenten oder Befehle suchen…",
    rightClick: "Hier rechtsklicken, um das Menü zu öffnen",
    hoverMe: "Zum Anzeigen schweben",
    tabOne: "Übersicht",
    tabTwo: "Material",
    itemOne: "Klar",
    itemTwo: "Standard",
    itemThree: "Dicht",
    densitySolid: "Deckend",
    densityRegular: "Standard",
    densityClear: "Klar",
    densityThick: "Dicht",
    labelOn: "Liquid Glass aktivieren",
    status: "Live",
    controlCenter: "Kontrollzentrum",
    brightness: "Optische Tiefe",
    wifi: "WLAN",
    notifications: "Mitteilungsübersicht",
    sampleMessage: "Nachrichtenblasen unterstützen Liquid Glass auf Wunsch per Prop.",
    emptyTitle: "Keine Einträge",
    emptyDesc: "Schalte oben die glass-Prop um und vergleiche deckend mit Liquid Glass.",
    fileName: "LiquidGlass-Spec.pdf",
    fileMeta: "2,4 MB · Synchronisiert",
    navOverview: "Übersicht",
    navGlass: "Lichtbrechung",
    toastTitle: "Material aktualisiert",
    toastDesc: "Benachrichtigungen reagieren sofort auf Sprache und glass-Prop.",
    showToast: "Benachrichtigung zeigen",
    accordionQ: "Wie schalte ich Liquid Glass um?",
    accordionA: 'Mit glass={false} ausschalten oder mit glass / glass="clear" / glass="thick" anpassen.',
    tableName: "Dichte",
    tableState: "Optisches Profil",
    sidebarHint: "Seitenleiste aus Glas",
    sidebarBody: "Navigationseinträge",
    groupLabel: "Glas",
    boldLabel: "Fett",
    italicLabel: "Kursiv",
    underlineLabel: "Unterstrichen",
    shortcutGlass: "Glas",
    avatarOne: "LG",
    avatarTwo: "UI",
  },
  ar: {
    title: "تأثير الزجاج السائل",
    subtitle: "مادة زجاجية بصرية مستوحاة من أبل مع إمكانية التبديل وتعديل الشفافية.",
    action: "تطبيق",
    outlineAction: "محيطي",
    secondaryAction: "ثانوي",
    ghostAction: "شفاف",
    destructiveAction: "تنبيه",
    cancel: "إلغاء",
    confirm: "تأكيد",
    open: "فتح المعاينة",
    search: "ابحث عن مكوّن أو أمر…",
    rightClick: "انقر بزر الفأرة الأيمن هنا لفتح القائمة",
    hoverMe: "مرّر للمعاينة",
    tabOne: "نظرة عامة",
    tabTwo: "المادة",
    itemOne: "شفاف",
    itemTwo: "عادي",
    itemThree: "كثيف",
    densitySolid: "مصمت",
    densityRegular: "زجاج عادي",
    densityClear: "زجاج شفاف",
    densityThick: "زجاج كثيف",
    labelOn: "تفعيل الزجاج السائل",
    status: "مباشر",
    controlCenter: "مركز التحكم",
    brightness: "العمق البصري",
    wifi: "واي فاي",
    notifications: "ملخص الإشعارات",
    sampleMessage: "تدعم فقاعات الرسائل تفعيل مادة الزجاج السائل عند الحاجة.",
    emptyTitle: "لا توجد عناصر",
    emptyDesc: "بدّل خاصية glass أعلاه لمقارنة الأسطح المصمتة والزجاج السائل.",
    fileName: "LiquidGlass-Spec.pdf",
    fileMeta: "2.4 م.ب · متزامن",
    navOverview: "نظرة عامة",
    navGlass: "الانكسار البصري",
    toastTitle: "تم تحديث المادة",
    toastDesc: "تتزامن الإشعارات فوراً مع اللغة الحالية وخاصية glass.",
    showToast: "عرض إشعار زجاجي",
    accordionQ: "كيف أتحكم في تشغيل الزجاج السائل؟",
    accordionA: 'مرّر glass={false} للإيقاف، أو glass / glass="clear" / glass="thick" لتحديد الكثافة.',
    tableName: "الكثافة",
    tableState: "الخصائص البصرية",
    sidebarHint: "شريط جانبي زجاجي",
    sidebarBody: "عناصر التنقل",
    groupLabel: "زجاج",
    boldLabel: "عريض",
    italicLabel: "مائل",
    underlineLabel: "تسطير",
    shortcutGlass: "زجاج",
    avatarOne: "زج",
    avatarTwo: "س",
  },
  en: {
    title: "Liquid Glass Effect",
    subtitle:
      "Apple-inspired optical glass material with toggleable density levels.",
    action: "Apply",
    outlineAction: "Outline",
    secondaryAction: "Secondary",
    ghostAction: "Ghost",
    destructiveAction: "Alert",
    cancel: "Cancel",
    confirm: "Confirm",
    open: "Open Preview",
    search: "Search components or commands…",
    rightClick: "Right-click here to open menu",
    hoverMe: "Hover to preview",
    tabOne: "Overview",
    tabTwo: "Material",
    itemOne: "Clear",
    itemTwo: "Regular",
    itemThree: "Thick",
    densitySolid: "Solid",
    densityRegular: "Regular",
    densityClear: "Clear",
    densityThick: "Thick",
    labelOn: "Enable Liquid Glass",
    status: "Live",
    controlCenter: "Control Center",
    brightness: "Optical Depth",
    wifi: "Wi-Fi",
    notifications: "Notification Summary",
    sampleMessage:
      "Message bubbles can opt into Apple Liquid Glass refraction on demand.",
    emptyTitle: "No items yet",
    emptyDesc:
      "Toggle the glass prop above to compare solid and Liquid Glass surfaces.",
    fileName: "LiquidGlass-Spec.pdf",
    fileMeta: "2.4 MB · Synced",
    navOverview: "Overview",
    navGlass: "Refraction",
    toastTitle: "Material updated",
    toastDesc: "Toasts respond immediately to the active glass prop.",
    showToast: "Show Liquid Toast",
    accordionQ: "How do I toggle Liquid Glass?",
    accordionA:
      'Pass glass={false} to disable, or glass / glass="clear" / glass="thick" to pick a density.',
    tableName: "Density",
    tableState: "Optical Profile",
    sidebarHint: "Sidebar liquid glass surface",
    sidebarBody: "Navigation items",
    groupLabel: "Glass",
    boldLabel: "Bold",
    italicLabel: "Italic",
    underlineLabel: "Underline",
    shortcutGlass: "Glass",
    avatarOne: "LG",
    avatarTwo: "UI",
  },
}

const GLASS_OPTIONS: {
  value: LiquidGlassProp
  code: string
  labelKey: string
}[] = [
  { value: false, code: "glass={false}", labelKey: "Solid" },
  { value: "regular", code: 'glass="regular"', labelKey: "Regular" },
  { value: "clear", code: 'glass="clear"', labelKey: "Clear" },
  { value: "thick", code: 'glass="thick"', labelKey: "Thick" },
]

function formatGlassAttr(glass: LiquidGlassProp, defaultGlass: boolean) {
  if (glass === false) return defaultGlass ? " glass={false}" : ""
  if (glass === "regular") return defaultGlass ? "" : " glass"
  return ` glass="${glass}"`
}

function localizedDensityLabel(glass: LiquidGlassProp, copy: CopyPack) {
  if (glass === false) return copy.densitySolid
  if (glass === "clear") return copy.densityClear
  if (glass === "thick") return copy.densityThick
  return copy.densityRegular
}

function backdropClass(backdrop: BackdropKind) {
  if (backdrop === "wallpaper") return WALLPAPER_BACKDROP_CLASS
  if (backdrop === "grid") return GRID_BACKDROP_CLASS
  return "bg-background"
}

export function LiquidGlassPlayground({ slug }: { slug: string }) {
  const meta = GLASS_COMPONENT_META[slug]
  const { t } = useLocale()
  // Read active locale from the component library's own LiquidLocaleProvider
  const { locale } = useLiquidLocale()
  const [glass, setGlass] = useState<LiquidGlassProp>(() =>
    meta ? meta.defaultVariant : "regular"
  )
  const [backdrop, setBackdrop] = useState<BackdropKind>("wallpaper")
  const [tab, setTab] = useState<"preview" | "code">("preview")

  const copy = COPY[locale]
  const code = useMemo(
    () =>
      meta ? generateSnippet(slug, glass, meta.defaultGlass, locale, copy) : "",
    [slug, glass, meta, locale, copy]
  )

  if (!meta) return null

  const targets = [meta.targetComponent, ...(meta.extraTargets ?? [])]

  return (
    <section
      id="liquid-glass-prop"
      className="scroll-mt-24 overflow-hidden rounded-2xl border bg-background shadow-xs dark:shadow-[inset_0_1px_0_0_oklch(1_0_0/0.05)]"
    >
      <div className="flex flex-col gap-3 border-b bg-muted/30 px-3 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:px-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-link">
            <SparklesIcon className="size-4" />
          </span>
          <div className="min-w-0">
            <h2 className="text-sm font-semibold tracking-tight">
              {t("Liquid Glass Playground")}
            </h2>
            <p className="text-xs text-muted-foreground">
              {meta.defaultGlass
                ? t("Glass enabled by default — toggle off or change density")
                : t("Opt-in glass — toggle on and test density levels")}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:ms-auto">
          <Tabs
            value={String(glass)}
            onValueChange={(next) => {
              const matched = GLASS_OPTIONS.find(
                (o) => String(o.value) === next
              )
              if (matched) setGlass(matched.value)
            }}
          >
            <TabsList
              aria-label={t("glass prop")}
              className="h-8 border border-border/60 bg-muted/75 p-0.5 sm:h-7"
            >
              {GLASS_OPTIONS.map((option) => (
                <TabsTrigger
                  key={String(option.value)}
                  value={String(option.value)}
                  className="shrink-0 px-2.5 text-xs"
                >
                  {t(option.labelKey)}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="inline-flex items-center rounded-lg border bg-background/85 p-0.5">
            <BackdropButton
              active={backdrop === "wallpaper"}
              title={t("Wallpaper")}
              onClick={() => setBackdrop("wallpaper")}
            >
              <ImageIcon className="size-3.5" />
            </BackdropButton>
            <BackdropButton
              active={backdrop === "grid"}
              title={t("Grid")}
              onClick={() => setBackdrop("grid")}
            >
              <Grid2x2Icon className="size-3.5" />
            </BackdropButton>
            <BackdropButton
              active={backdrop === "plain"}
              title={t("Plain")}
              onClick={() => setBackdrop("plain")}
            >
              <SquareIcon className="size-3.5" />
            </BackdropButton>
          </div>

          <Tabs
            value={tab}
            onValueChange={(next) => {
              if (next === "preview" || next === "code") setTab(next)
            }}
          >
            <TabsList className="h-8 border border-border/60 bg-muted/75 p-0.5 sm:h-7">
              <TabsTrigger
                value="preview"
                className="px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3.5"
              >
                <EyeIcon />
                {t("Preview")}
              </TabsTrigger>
              <TabsTrigger
                value="code"
                className="px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3.5"
              >
                <Code2Icon />
                {t("Code")}
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {tab === "preview" ? (
        <div
          key="preview"
          className={cn(
            "flex min-h-52 items-center justify-center overflow-x-auto overscroll-x-contain p-4 transition-colors duration-300 liquid-panel-enter sm:min-h-56 sm:p-10",
            backdropClass(backdrop)
          )}
        >
          <DemoRenderer slug={slug} glass={glass} copy={copy} />
        </div>
      ) : (
        <div key="code" className="liquid-panel-enter">
          <CodeBlock
            code={code}
            lang="tsx"
            title={`${slug}-glass.tsx`}
            localize={false}
            framed={false}
          />
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t bg-muted/20 px-3 py-2.5 text-xs text-muted-foreground sm:px-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <span>{t("Prop")}:</span>
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-foreground">
            {GLASS_OPTIONS.find((o) => o.value === glass)?.code}
          </code>
          <span className="text-muted-foreground/60">·</span>
          <span>{t("Supported on")}:</span>
          {targets.map((name) => (
            <code
              key={name}
              className="rounded bg-muted px-1.5 py-0.5 font-mono text-foreground"
            >
              {name}
            </code>
          ))}
        </div>
        <button
          type="button"
          onClick={() =>
            setTab((cur) => (cur === "preview" ? "code" : "preview"))
          }
          className="rounded-xs font-medium text-link liquid-press outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          {tab === "preview" ? t("View code") : t("Back to preview")}
        </button>
      </div>
    </section>
  )
}

function BackdropButton({
  active,
  title,
  onClick,
  children,
}: {
  active: boolean
  title: string
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex size-7 items-center justify-center rounded-md liquid-press outline-none focus-visible:ring-2 focus-visible:ring-ring/50 sm:size-6",
        active
          ? "bg-primary/12 text-link shadow-2xs"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      {children}
    </button>
  )
}

function DemoRenderer({
  slug,
  glass,
  copy,
}: {
  slug: string
  glass: LiquidGlassProp
  copy: CopyPack
}) {
  const [date, setDate] = useState<Date | undefined>(() => new Date())
  const [page, setPage] = useState(1)
  const [toastManager] = useState(() => createToastManager())

  switch (slug) {
    case "button":
      return (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button variant="default" glass={glass}>
            {copy.action}
          </Button>
          <Button variant="outline" glass={glass}>
            {copy.outlineAction}
          </Button>
          <Button variant="secondary" glass={glass}>
            {copy.secondaryAction}
          </Button>
          <Button variant="ghost" glass={glass}>
            {copy.ghostAction}
          </Button>
        </div>
      )
    case "button-group":
      return (
        <ButtonGroup glass={glass}>
          <ButtonGroupText glass={glass}>{copy.groupLabel}</ButtonGroupText>
          <Button variant="outline" glass={glass}>
            {copy.itemOne}
          </Button>
          <Button variant="outline" glass={glass}>
            {copy.itemTwo}
          </Button>
        </ButtonGroup>
      )
    case "card":
      return (
        <Card glass={glass} className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>{copy.title}</CardTitle>
            <CardDescription>{copy.subtitle}</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-between gap-2">
            <Badge glass={glass} variant="secondary">
              {copy.status}
            </Badge>
            <span className="text-xs text-muted-foreground">
              {localizedDensityLabel(glass, copy)}
            </span>
          </CardContent>
          <CardFooter className="justify-end gap-2">
            <Button variant="outline" size="sm" glass={glass}>
              {copy.cancel}
            </Button>
            <Button size="sm" glass={glass}>
              {copy.action}
            </Button>
          </CardFooter>
        </Card>
      )
    case "dialog":
      return (
        <Dialog>
          <DialogTrigger render={<Button glass={glass} />}>
            {copy.open}
          </DialogTrigger>
          <DialogContent glass={glass}>
            <DialogHeader>
              <DialogTitle>{copy.title}</DialogTitle>
              <DialogDescription>{copy.subtitle}</DialogDescription>
            </DialogHeader>
            <DialogFooter showCloseButton>
              <Button glass={glass}>{copy.confirm}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )
    case "alert-dialog":
      return (
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="outline" glass={glass} />}>
            {copy.open}
          </AlertDialogTrigger>
          <AlertDialogContent glass={glass}>
            <AlertDialogHeader>
              <AlertDialogTitle>{copy.title}</AlertDialogTitle>
              <AlertDialogDescription>{copy.subtitle}</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>{copy.cancel}</AlertDialogCancel>
              <AlertDialogAction>{copy.confirm}</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )
    case "sheet":
      return (
        <Sheet>
          <SheetTrigger render={<Button variant="outline" glass={glass} />}>
            {copy.open}
          </SheetTrigger>
          <SheetContent glass={glass}>
            <SheetHeader>
              <SheetTitle>{copy.title}</SheetTitle>
              <SheetDescription>{copy.subtitle}</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      )
    case "drawer":
      return (
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" glass={glass} />}>
            {copy.open}
          </DrawerTrigger>
          <DrawerContent glass={glass}>
            <DrawerHeader>
              <DrawerTitle>{copy.title}</DrawerTitle>
              <DrawerDescription>{copy.subtitle}</DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <Button glass={glass}>{copy.confirm}</Button>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      )
    case "popover":
      return (
        <Popover>
          <PopoverTrigger render={<Button variant="outline" glass={glass} />}>
            {copy.open}
          </PopoverTrigger>
          <PopoverContent glass={glass}>
            <PopoverHeader>
              <PopoverTitle>{copy.title}</PopoverTitle>
              <PopoverDescription>{copy.subtitle}</PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      )
    case "dropdown-menu":
      return (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="outline" glass={glass} />}
          >
            {copy.open}
          </DropdownMenuTrigger>
          <DropdownMenuContent glass={glass}>
            <DropdownMenuItem>{copy.itemOne}</DropdownMenuItem>
            <DropdownMenuItem>{copy.itemTwo}</DropdownMenuItem>
            <DropdownMenuItem>{copy.itemThree}</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    case "context-menu":
      return (
        <ContextMenu>
          <ContextMenuTrigger className="flex h-32 w-72 items-center justify-center rounded-xl border border-dashed bg-background/40 text-sm text-foreground backdrop-blur-xs">
            {copy.rightClick}
          </ContextMenuTrigger>
          <ContextMenuContent glass={glass}>
            <ContextMenuItem>{copy.itemOne}</ContextMenuItem>
            <ContextMenuItem>{copy.itemTwo}</ContextMenuItem>
            <ContextMenuItem>{copy.itemThree}</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      )
    case "menubar":
      return (
        <Menubar glass={glass}>
          <MenubarMenu>
            <MenubarTrigger>{copy.tabOne}</MenubarTrigger>
            <MenubarContent glass={glass}>
              <MenubarItem>{copy.itemOne}</MenubarItem>
              <MenubarItem>{copy.itemTwo}</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>{copy.tabTwo}</MenubarTrigger>
            <MenubarContent glass={glass}>
              <MenubarItem>{copy.itemThree}</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      )
    case "select":
      return (
        <Select defaultValue="clear">
          <SelectTrigger glass={glass} className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent glass={glass}>
            <SelectItem value="clear">{copy.itemOne}</SelectItem>
            <SelectItem value="regular">{copy.itemTwo}</SelectItem>
            <SelectItem value="thick">{copy.itemThree}</SelectItem>
          </SelectContent>
        </Select>
      )
    case "combobox": {
      const options = [copy.itemOne, copy.itemTwo, copy.itemThree]
      return (
        <Combobox items={options}>
          <ComboboxInput glass={glass} placeholder={copy.search} />
          <ComboboxContent glass={glass}>
            <ComboboxEmpty>{copy.emptyTitle}</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      )
    }
    case "hover-card":
      return (
        <HoverCard>
          <HoverCardTrigger
            render={<Button variant="outline" glass={glass} />}
          >
            {copy.hoverMe}
          </HoverCardTrigger>
          <HoverCardContent glass={glass}>
            <p className="font-medium">{copy.title}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {copy.subtitle}
            </p>
          </HoverCardContent>
        </HoverCard>
      )
    case "navigation-menu":
      return (
        <NavigationMenu glass={glass}>
          <NavigationMenuList glass={glass}>
            <NavigationMenuItem>
              <NavigationMenuTrigger>{copy.navOverview}</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="w-56 p-2">
                  <NavigationMenuLink href="#liquid-glass-prop">
                    {copy.navGlass}
                  </NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      )
    case "toast":
      return (
        <Toaster toastManager={toastManager} glass={glass}>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button
              variant="outline"
              glass={glass}
              onClick={() =>
                toastManager.add({
                  type: "success",
                  description: copy.toastDesc,
                })
              }
            >
              {copy.showToast}
            </Button>
            <Button
              variant="outline"
              glass={glass}
              onClick={() =>
                toastManager.add({
                  type: "warning",
                  description: copy.toastDesc,
                })
              }
            >
              {copy.destructiveAction}
            </Button>
          </div>
        </Toaster>
      )
    case "tabs":
      return (
        <Tabs defaultValue="one" className="w-full max-w-sm">
          <TabsList glass={glass} className="w-full">
            <TabsTrigger value="one">{copy.tabOne}</TabsTrigger>
            <TabsTrigger value="two">{copy.tabTwo}</TabsTrigger>
          </TabsList>
          <TabsContent value="one">
            <Card glass={glass} size="sm" className="mt-2">
              <CardContent className="text-muted-foreground">
                {copy.subtitle}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="two">
            <Card glass={glass} size="sm" className="mt-2">
              <CardContent className="text-muted-foreground">
                {copy.accordionA}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )
    case "badge":
      return (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge glass={glass}>{copy.status}</Badge>
          <Badge variant="success" dot glass={glass}>
            {copy.confirm}
          </Badge>
          <Badge variant="warning" dot glass={glass}>
            {copy.itemTwo}
          </Badge>
          <Badge variant="info" dot glass={glass}>
            {copy.itemOne}
          </Badge>
          <Badge variant="destructive" glass={glass}>
            {copy.destructiveAction}
          </Badge>
          <Badge variant="outline" glass={glass}>
            {copy.outlineAction}
          </Badge>
        </div>
      )
    case "tooltip":
      return (
        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" glass={glass} />}>
            {copy.hoverMe}
          </TooltipTrigger>
          <TooltipContent glass={glass}>{copy.title}</TooltipContent>
        </Tooltip>
      )
    case "alert":
      return (
        <Alert glass={glass} variant="info" closable className="max-w-md">
          <SparklesIcon />
          <AlertTitle>{copy.title}</AlertTitle>
          <AlertDescription>{copy.subtitle}</AlertDescription>
        </Alert>
      )
    case "toggle":
      return (
        <div className="flex items-center gap-2">
          <Toggle glass={glass} defaultPressed aria-label={copy.boldLabel}>
            <BoldIcon />
          </Toggle>
          <Toggle glass={glass} aria-label={copy.italicLabel}>
            <ItalicIcon />
          </Toggle>
        </div>
      )
    case "toggle-group":
      return (
        <ToggleGroup glass={glass} defaultValue={["bold"]}>
          <ToggleGroupItem value="bold" aria-label={copy.boldLabel}>
            <BoldIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label={copy.italicLabel}>
            <ItalicIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label={copy.underlineLabel}>
            <UnderlineIcon />
          </ToggleGroupItem>
        </ToggleGroup>
      )
    case "switch":
      return (
        <Card glass={glass} size="sm" className="w-full max-w-xs">
          <CardContent className="flex items-center justify-between gap-4">
            <span className="text-sm font-medium">{copy.labelOn}</span>
            <Switch glass={glass} defaultChecked />
          </CardContent>
        </Card>
      )
    case "slider":
      return (
        <Card glass={glass} size="sm" className="w-full max-w-xs">
          <CardContent className="flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs font-medium">
              <span>{copy.brightness}</span>
              <span className="text-muted-foreground">0–100%</span>
            </div>
            <Slider
              glass={glass}
              defaultValue={72}
              showTooltip
              tooltipFormatter={(v) => `${v}%`}
            />
          </CardContent>
        </Card>
      )
    case "command":
      return (
        <Command glass={glass} className="max-w-sm">
          <CommandInput placeholder={copy.search} />
          <CommandList>
            <CommandEmpty>{copy.emptyTitle}</CommandEmpty>
            <CommandGroup>
              <CommandItem>{copy.itemOne}</CommandItem>
              <CommandItem>{copy.itemTwo}</CommandItem>
              <CommandItem>{copy.itemThree}</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      )
    case "sidebar":
      return (
        <div
          data-glass={glass === false ? "off" : glass}
          className={cn(
            "flex w-64 flex-col gap-2 rounded-2xl p-4 text-sm text-sidebar-foreground",
            glass === false
              ? "border bg-sidebar"
              : cn(
                  "glass-bar border border-transparent",
                  glass === "clear" && "glass-clear",
                  glass === "thick" && "glass-thick"
                )
          )}
        >
          <div className="flex items-center gap-2 font-medium">
            <LayoutGridIcon className="size-4 text-primary" />
            <span>{copy.sidebarHint}</span>
          </div>
          <div className="rounded-lg bg-sidebar-accent/70 px-2.5 py-1.5 text-xs">
            {copy.navOverview}
          </div>
          <div className="px-2.5 py-1.5 text-xs text-muted-foreground">
            {copy.navGlass}
          </div>
        </div>
      )
    case "input":
      return (
        <div className="flex w-full max-w-xs flex-col gap-2.5">
          <Input
            glass={glass}
            clearable
            startAddon={<SearchIcon />}
            defaultValue="Liquid Glass"
            placeholder={copy.search}
          />
          <Input
            glass={glass}
            type="password"
            clearable
            defaultValue="sk-liquid-2026"
            placeholder="••••••••"
          />
        </div>
      )
    case "textarea":
      return (
        <Textarea
          glass={glass}
          clearable
          showCount
          maxLength={140}
          defaultValue={copy.subtitle}
          placeholder={copy.subtitle}
          className="max-w-sm"
        />
      )
    case "input-group":
      return (
        <InputGroup glass={glass} className="max-w-xs">
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput placeholder={copy.search} />
        </InputGroup>
      )
    case "input-otp":
      return (
        <InputOTP maxLength={4} defaultValue="2608">
          <InputOTPGroup>
            <InputOTPSlot index={0} glass={glass} />
            <InputOTPSlot index={1} glass={glass} />
            <InputOTPSlot index={2} glass={glass} />
            <InputOTPSlot index={3} glass={glass} />
          </InputOTPGroup>
        </InputOTP>
      )
    case "native-select":
      return (
        <NativeSelect glass={glass} defaultValue="clear">
          <NativeSelectOption value="clear">{copy.itemOne}</NativeSelectOption>
          <NativeSelectOption value="regular">{copy.itemTwo}</NativeSelectOption>
          <NativeSelectOption value="thick">{copy.itemThree}</NativeSelectOption>
        </NativeSelect>
      )
    case "accordion":
      return (
        <Accordion glass={glass} defaultValue={["q1"]} className="max-w-md">
          <AccordionItem value="q1">
            <AccordionTrigger>{copy.accordionQ}</AccordionTrigger>
            <AccordionContent>{copy.accordionA}</AccordionContent>
          </AccordionItem>
        </Accordion>
      )
    case "table":
      return (
        <div className="w-full max-w-md">
          <Table glass={glass}>
            <TableHeader>
              <TableRow>
                <TableHead>{copy.tableName}</TableHead>
                <TableHead>{copy.tableState}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">
                  {copy.densityClear}
                </TableCell>
                <TableCell>{copy.itemOne}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">
                  {copy.densityThick}
                </TableCell>
                <TableCell>{copy.itemThree}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      )
    case "calendar":
      return (
        <Calendar
          glass={glass}
          mode="single"
          selected={date}
          onSelect={setDate}
        />
      )
    case "checkbox":
      return (
        <Card glass={glass} size="sm" className="w-full max-w-xs">
          <CardContent className="flex items-center gap-2.5">
            <Checkbox glass={glass} defaultChecked id="glass-checkbox" />
            <label htmlFor="glass-checkbox" className="text-sm font-medium">
              {copy.labelOn}
            </label>
          </CardContent>
        </Card>
      )
    case "radio-group":
      return (
        <Card glass={glass} size="sm" className="w-full max-w-xs">
          <CardContent>
            <RadioGroup defaultValue="clear">
              <label className="flex items-center gap-2 text-sm">
                <RadioGroupItem value="clear" glass={glass} />
                <span>{copy.itemOne}</span>
              </label>
              <label className="flex items-center gap-2 text-sm">
                <RadioGroupItem value="thick" glass={glass} />
                <span>{copy.itemThree}</span>
              </label>
            </RadioGroup>
          </CardContent>
        </Card>
      )
    case "progress":
      return (
        <Card glass={glass} size="sm" className="w-full max-w-xs">
          <CardContent className="flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-xs font-medium">
                <span>{copy.brightness}</span>
                <span className="tabular-nums">68%</span>
              </div>
              <Progress value={68} glass={glass} />
            </div>
            <Progress value={null} variant="info" size="sm" glass={glass} />
          </CardContent>
        </Card>
      )
    case "code-block": {
      const sample = `<Card${formatGlassAttr(glass, false)}>${copy.title}</Card>`
      return (
        <UiCodeBlock glass={glass} className="max-w-sm">
          <CodeBlockHeader>
            <CodeBlockTitle>App.tsx</CodeBlockTitle>
            <CodeBlockCopyButton value={sample} className="ml-auto" />
          </CodeBlockHeader>
          <CodeBlockContent>{sample}</CodeBlockContent>
        </UiCodeBlock>
      )
    }
    case "empty":
      return (
        <Empty glass={glass} className="max-w-sm">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SparklesIcon />
            </EmptyMedia>
            <EmptyTitle>{copy.emptyTitle}</EmptyTitle>
            <EmptyDescription>{copy.emptyDesc}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )
    case "item":
      return (
        <Item glass={glass} variant="outline" className="max-w-sm">
          <ItemMedia variant="icon">
            <SparklesIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{copy.title}</ItemTitle>
            <ItemDescription>{copy.subtitle}</ItemDescription>
          </ItemContent>
        </Item>
      )
    case "kbd":
      return (
        <KbdGroup>
          <Kbd glass={glass}>⌘</Kbd>
          <Kbd glass={glass}>K</Kbd>
          <Kbd glass={glass}>{copy.shortcutGlass}</Kbd>
        </KbdGroup>
      )
    case "bubble":
      return (
        <Bubble variant="ghost">
          <BubbleContent glass={glass}>{copy.sampleMessage}</BubbleContent>
          <BubbleReactions glass={glass}>
            <span>✨</span>
          </BubbleReactions>
        </Bubble>
      )
    case "attachment":
      return (
        <Attachment glass={glass}>
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{copy.fileName}</AttachmentTitle>
            <AttachmentDescription>{copy.fileMeta}</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      )
    case "pagination":
      return (
        <Pagination>
          <PaginationContent glass={glass}>
            <PaginationItem>
              <PaginationPrevious
                href="#liquid-glass-prop"
                glass={glass}
                onClick={(event) => {
                  event.preventDefault()
                  setPage((current) => Math.max(1, current - 1))
                }}
              />
            </PaginationItem>
            {[1, 2, 3].map((num) => (
              <PaginationItem key={num}>
                <PaginationLink
                  href="#liquid-glass-prop"
                  isActive={page === num}
                  glass={glass}
                  onClick={(event) => {
                    event.preventDefault()
                    setPage(num)
                  }}
                >
                  {num}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                href="#liquid-glass-prop"
                glass={glass}
                onClick={(event) => {
                  event.preventDefault()
                  setPage((current) => Math.min(3, current + 1))
                }}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )
    case "breadcrumb":
      return (
        <Breadcrumb>
          <BreadcrumbList glass={glass}>
            <BreadcrumbItem>
              <BreadcrumbLink href="#liquid-glass-prop">
                {copy.navOverview}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{copy.navGlass}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      )
    case "avatar":
      return (
        <AvatarGroup>
          <Avatar size="lg">
            <AvatarFallback glass={glass}>{copy.avatarOne}</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback glass={glass}>{copy.avatarTwo}</AvatarFallback>
          </Avatar>
          <AvatarGroupCount glass={glass}>+3</AvatarGroupCount>
        </AvatarGroup>
      )
    default:
      return null
  }
}

function generateSnippet(
  slug: string,
  glass: LiquidGlassProp,
  defaultGlass: boolean,
  locale: LiquidLocale,
  copy: CopyPack
): string {
  const prop = formatGlassAttr(glass, defaultGlass)
  const from = `"${packageName}/${slug}"`

  switch (slug) {
    case "button":
      return `import { Button } from ${from}\n\nexport function Example() {\n  return (\n    <div className="flex gap-2">\n      <Button${prop}>${copy.action}</Button>\n      <Button variant="outline"${prop}>${copy.outlineAction}</Button>\n      <Button variant="ghost"${prop}>${copy.ghostAction}</Button>\n    </div>\n  )\n}`
    case "card":
      return `import { Card, CardContent, CardDescription, CardHeader, CardTitle } from ${from}\n\nexport function Example() {\n  return (\n    <Card${prop}>\n      <CardHeader>\n        <CardTitle>${copy.title}</CardTitle>\n        <CardDescription>${copy.subtitle}</CardDescription>\n      </CardHeader>\n      <CardContent>${localizedDensityLabel(glass, copy)}</CardContent>\n    </Card>\n  )\n}`
    case "dialog":
      return `import { Button } from "${packageName}/button"\nimport { LiquidLocaleProvider } from "${packageName}/locale"\nimport { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from ${from}\n\nexport function Example() {\n  return (\n    <LiquidLocaleProvider locale="${locale}">\n      <Dialog>\n        <DialogTrigger render={<Button variant="outline"${prop} />}>${copy.open}</DialogTrigger>\n        <DialogContent${prop}>\n          <DialogHeader>\n            <DialogTitle>${copy.title}</DialogTitle>\n            <DialogDescription>${copy.subtitle}</DialogDescription>\n          </DialogHeader>\n          <DialogFooter showCloseButton>\n            <Button${prop}>${copy.confirm}</Button>\n          </DialogFooter>\n        </DialogContent>\n      </Dialog>\n    </LiquidLocaleProvider>\n  )\n}`
    case "pagination":
      return `import { LiquidLocaleProvider } from "${packageName}/locale"\nimport { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from ${from}\n\nexport function Example() {\n  return (\n    <LiquidLocaleProvider locale="${locale}">\n      <Pagination>\n        <PaginationContent${prop}>\n          <PaginationItem><PaginationPrevious href="#"${prop} /></PaginationItem>\n          <PaginationItem><PaginationLink href="#" isActive${prop}>1</PaginationLink></PaginationItem>\n          <PaginationItem><PaginationNext href="#"${prop} /></PaginationItem>\n        </PaginationContent>\n      </Pagination>\n    </LiquidLocaleProvider>\n  )\n}`
    case "popover":
      return `import { Button } from "${packageName}/button"\nimport { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from ${from}\n\nexport function Example() {\n  return (\n    <Popover>\n      <PopoverTrigger render={<Button variant="outline"${prop} />}>${copy.open}</PopoverTrigger>\n      <PopoverContent${prop}>\n        <PopoverHeader>\n          <PopoverTitle>${copy.title}</PopoverTitle>\n          <PopoverDescription>${copy.subtitle}</PopoverDescription>\n        </PopoverHeader>\n      </PopoverContent>\n    </Popover>\n  )\n}`
    case "input":
      return `import { SearchIcon } from "lucide-react"\nimport { Input } from ${from}\n\nexport function Example() {\n  return (\n    <div className="flex flex-col gap-2.5">\n      <Input${prop} clearable startAddon={<SearchIcon />} placeholder="${copy.search}" />\n      <Input${prop} type="password" clearable placeholder="••••••••" />\n    </div>\n  )\n}`
    case "tabs":
      return `import { Tabs, TabsList, TabsTrigger } from ${from}\n\nexport function Example() {\n  return (\n    <Tabs defaultValue="one">\n      <TabsList${prop}>\n        <TabsTrigger value="one">${copy.tabOne}</TabsTrigger>\n        <TabsTrigger value="two">${copy.tabTwo}</TabsTrigger>\n      </TabsList>\n    </Tabs>\n  )\n}`
    case "toast":
      return `import { Button } from "${packageName}/button"\nimport { LiquidLocaleProvider } from "${packageName}/locale"\nimport { Toaster, toast } from ${from}\n\nexport function Example() {\n  return (\n    <LiquidLocaleProvider defaultLocale="auto">\n      <Toaster${prop}>\n        <Button\n          variant="outline"${prop}\n          onClick={() =>\n            toast.add({\n              type: "success",\n              description: "${copy.toastDesc}",\n            })\n          }\n        >\n          ${copy.showToast}\n        </Button>\n      </Toaster>\n    </LiquidLocaleProvider>\n  )\n}`
    case "sidebar":
      return `import { LiquidLocaleProvider } from "${packageName}/locale"\nimport { Sidebar, SidebarProvider } from ${from}\n\nexport function Example() {\n  return (\n    <LiquidLocaleProvider locale="${locale}">\n      <SidebarProvider>\n        <Sidebar${prop}>${copy.sidebarBody}</Sidebar>\n      </SidebarProvider>\n    </LiquidLocaleProvider>\n  )\n}`
    default: {
      const meta = GLASS_COMPONENT_META[slug]
      const target = meta?.targetComponent ?? "Component"
      return `import { ${target} } from ${from}\n\nexport function Example() {\n  return <${target}${prop}>${copy.title}</${target}>\n}`
    }
  }
}

export function LiquidGlassShowcase() {
  const { t } = useLocale()
  const { locale } = useLiquidLocale()
  const [glass, setGlass] = useState<LiquidGlassProp>("clear")
  const [tab, setTab] = useState<"preview" | "code">("preview")
  const [wifiOn, setWifiOn] = useState(true)
  const [level, setLevel] = useState([76])
  const copy = COPY[locale]

  const attr =
    glass === false
      ? " glass={false}"
      : glass === "regular"
        ? " glass"
        : ` glass="${glass}"`

  const code = `import { Badge } from "${packageName}/badge"
import { Button } from "${packageName}/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "${packageName}/card"
import { Input } from "${packageName}/input"
import { LiquidLocaleProvider } from "${packageName}/locale"
import { Slider } from "${packageName}/slider"
import { Switch } from "${packageName}/switch"
import { Tabs, TabsList, TabsTrigger } from "${packageName}/tabs"

export function ControlCenterDemo() {
  return (
    <LiquidLocaleProvider locale="${locale}">
      <Card${attr} className="w-full max-w-md">
        <CardHeader>
          <CardTitle>${copy.controlCenter}</CardTitle>
          <CardDescription>${copy.subtitle}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Tabs defaultValue="one">
            <TabsList${attr} className="w-full">
              <TabsTrigger value="one">${copy.tabOne}</TabsTrigger>
              <TabsTrigger value="two">${copy.tabTwo}</TabsTrigger>
            </TabsList>
          </Tabs>
          <Input${attr} placeholder="${copy.search}" />
          <div className="flex items-center justify-between">
            <span>${copy.wifi}</span>
            <Switch${attr} defaultChecked />
          </div>
          <Slider${attr} defaultValue={[76]} />
          <div className="flex items-center justify-between">
            <Badge${attr} variant="secondary">${localizedDensityLabel(glass, copy)}</Badge>
            <Button${attr} size="sm">${copy.action}</Button>
          </div>
        </CardContent>
      </Card>
    </LiquidLocaleProvider>
  )
}`

  return (
    <div className="overflow-hidden rounded-2xl border bg-background shadow-sm">
      <div className="flex flex-col gap-2.5 border-b bg-muted/30 px-3 py-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:px-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
          <SparklesIcon className="size-3.5 shrink-0 text-link" />
          {t("Interactive Liquid Glass Showcase")}
        </span>
        <div className="flex flex-wrap items-center gap-2 sm:ms-auto">
          <Tabs
            value={String(glass)}
            onValueChange={(next) => {
              const matched = GLASS_OPTIONS.find(
                (o) => String(o.value) === next
              )
              if (matched) setGlass(matched.value)
            }}
          >
            <TabsList className="h-8 border border-border/60 bg-muted/75 p-0.5 sm:h-7">
              {GLASS_OPTIONS.map((option) => (
                <TabsTrigger
                  key={String(option.value)}
                  value={String(option.value)}
                  className="shrink-0 px-2.5 text-xs"
                >
                  {t(option.labelKey)}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <Tabs
            value={tab}
            onValueChange={(next) => {
              if (next === "preview" || next === "code") setTab(next)
            }}
          >
            <TabsList className="h-8 border border-border/60 bg-muted/75 p-0.5 sm:h-7">
              <TabsTrigger
                value="preview"
                className="px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3.5"
              >
                <EyeIcon />
                {t("Preview")}
              </TabsTrigger>
              <TabsTrigger
                value="code"
                className="px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3.5"
              >
                <Code2Icon />
                {t("Code")}
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {tab === "preview" ? (
        <div
          key="preview"
          className={cn(
            "flex items-center justify-center overflow-x-auto overscroll-x-contain p-4 liquid-panel-enter sm:p-10",
            WALLPAPER_BACKDROP_CLASS
          )}
        >
          <Card glass={glass} className="w-full max-w-md rounded-2xl">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="flex items-center gap-2">
                  <SlidersHorizontalIcon className="size-4 text-link" />
                  {copy.controlCenter}
                </CardTitle>
                <Badge glass={glass} variant="secondary">
                  {localizedDensityLabel(glass, copy)}
                </Badge>
              </div>
              <CardDescription>{copy.subtitle}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <Tabs defaultValue="one">
                <TabsList glass={glass} className="w-full">
                  <TabsTrigger value="one">{copy.tabOne}</TabsTrigger>
                  <TabsTrigger value="two">{copy.tabTwo}</TabsTrigger>
                </TabsList>
                <TabsContent value="one" className="mt-3 flex flex-col gap-3.5">
                  <InputGroup glass={glass}>
                    <InputGroupAddon>
                      <SearchIcon />
                    </InputGroupAddon>
                    <InputGroupInput placeholder={copy.search} />
                  </InputGroup>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <WifiIcon className="size-4 text-link" />
                      <span>{copy.wifi}</span>
                    </div>
                    <Switch
                      glass={glass}
                      checked={wifiOn}
                      onCheckedChange={setWifiOn}
                    />
                  </div>
                </TabsContent>
                <TabsContent value="two" className="mt-3 flex flex-col gap-3.5">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="inline-flex items-center gap-1.5">
                        <Volume2Icon className="size-3.5 text-link" />
                        {copy.brightness}
                      </span>
                      <span className="tabular-nums">{level[0]}%</span>
                    </div>
                    <Slider
                      glass={glass}
                      value={level}
                      onValueChange={(next) =>
                        setLevel(Array.isArray(next) ? [...next] : [next])
                      }
                    />
                  </div>
                  <p className="text-xs leading-5 text-muted-foreground">
                    {copy.sampleMessage}
                  </p>
                </TabsContent>
              </Tabs>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <Popover>
                  <PopoverTrigger
                    render={
                      <Button variant="outline" size="sm" glass={glass} />
                    }
                  >
                    <BellIcon data-icon="inline-start" />
                    {copy.notifications}
                  </PopoverTrigger>
                  <PopoverContent glass={glass}>
                    <PopoverHeader>
                      <PopoverTitle>{copy.title}</PopoverTitle>
                      <PopoverDescription>{copy.toastDesc}</PopoverDescription>
                    </PopoverHeader>
                  </PopoverContent>
                </Popover>
                <Dialog>
                  <DialogTrigger render={<Button size="sm" glass={glass} />}>
                    <CheckIcon data-icon="inline-start" />
                    {copy.action}
                  </DialogTrigger>
                  <DialogContent glass={glass}>
                    <DialogHeader>
                      <DialogTitle>{copy.title}</DialogTitle>
                      <DialogDescription>{copy.subtitle}</DialogDescription>
                    </DialogHeader>
                    <DialogFooter showCloseButton />
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div key="code" className="liquid-panel-enter">
          <CodeBlock
            code={code}
            lang="tsx"
            title="control-center.tsx"
            localize={false}
            framed={false}
          />
        </div>
      )}
    </div>
  )
}
