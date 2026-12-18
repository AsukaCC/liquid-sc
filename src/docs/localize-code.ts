import { useEffect, type RefObject } from "react"

import type { Locale } from "@/docs/i18n.ts"

type MultiText = readonly [
  zh: string,
  zhTW: string,
  ja: string,
  ko: string,
  es: string,
  fr: string,
  de: string,
  ar: string,
]

const LOCALE_IDX: Record<Exclude<Locale, "en">, number> = {
  zh: 0,
  "zh-TW": 1,
  ja: 2,
  ko: 3,
  es: 4,
  fr: 5,
  de: 6,
  ar: 7,
}

const TEXT_MAP: Record<string, MultiText> = {
  Button: [
    "按钮",
    "按鈕",
    "ボタン",
    "버튼",
    "Botón",
    "Bouton",
    "Schaltfläche",
    "زر",
  ],
  "Click me": [
    "点击这里",
    "點擊這裡",
    "クリック",
    "클릭하세요",
    "Haz clic",
    "Cliquez ici",
    "Klick mich",
    "انقر هنا",
  ],
  "Toggle theme": [
    "切换主题",
    "切換主題",
    "テーマを切り替える",
    "테마 전환",
    "Cambiar tema",
    "Changer de thème",
    "Design wechseln",
    "تبديل السمة",
  ],
  "Floating panel": [
    "悬浮面板",
    "懸浮面板",
    "フローティングパネル",
    "플로팅 패널",
    "Panel flotante",
    "Panneau flottant",
    "Schwebendes Panel",
    "لوحة عائمة",
  ],
  Open: ["打开", "開啟", "開く", "열기", "Abrir", "Ouvrir", "Öffnen", "فتح"],
  "Open Dialog": [
    "打开对话框",
    "開啟對話框",
    "ダイアログを開く",
    "대화상자 열기",
    "Abrir diálogo",
    "Ouvrir le dialogue",
    "Dialog öffnen",
    "فتح مربع الحوار",
  ],
  "Open Sheet": [
    "打开侧边抽屉",
    "開啟側邊面板",
    "シートを開く",
    "시트 열기",
    "Abrir panel",
    "Ouvrir le panneau",
    "Sheet öffnen",
    "فتح اللوحة",
  ],
  "Open Drawer": [
    "打开抽屉",
    "開啟抽屜",
    "ドロワーを開く",
    "드로어 열기",
    "Abrir cajón",
    "Ouvrir le tiroir",
    "Drawer öffnen",
    "فتح الدرج",
  ],
  "Open Popover": [
    "打开弹出框",
    "開啟彈出框",
    "ポップオーバーを開く",
    "팝오버 열기",
    "Abrir popover",
    "Ouvrir le popover",
    "Popover öffnen",
    "فتح النافذة المنبثقة",
  ],
  "Show Dialog": [
    "显示对话框",
    "顯示對話框",
    "ダイアログを表示",
    "대화상자 표시",
    "Mostrar diálogo",
    "Afficher le dialogue",
    "Dialog anzeigen",
    "عرض مربع الحوار",
  ],
  "Show Toast": [
    "显示通知",
    "顯示通知",
    "通知を表示",
    "알림 표시",
    "Mostrar notificación",
    "Afficher la notification",
    "Benachrichtigung anzeigen",
    "عرض الإشعار",
  ],
  Close: [
    "关闭",
    "關閉",
    "閉じる",
    "닫기",
    "Cerrar",
    "Fermer",
    "Schließen",
    "إغلاق",
  ],
  Cancel: [
    "取消",
    "取消",
    "キャンセル",
    "취소",
    "Cancelar",
    "Annuler",
    "Abbrechen",
    "إلغاء",
  ],
  Continue: [
    "继续",
    "繼續",
    "続行",
    "계속",
    "Continuar",
    "Continuer",
    "Fortfahren",
    "متابعة",
  ],
  Confirm: [
    "确认",
    "確認",
    "確認",
    "확인",
    "Confirmar",
    "Confirmer",
    "Bestätigen",
    "تأكيد",
  ],
  Submit: [
    "提交",
    "送出",
    "送信",
    "제출",
    "Enviar",
    "Envoyer",
    "Absenden",
    "إرسال",
  ],
  Save: [
    "保存",
    "儲存",
    "保存",
    "저장",
    "Guardar",
    "Enregistrer",
    "Speichern",
    "حفظ",
  ],
  "Save changes": [
    "保存更改",
    "儲存變更",
    "変更を保存",
    "변경사항 저장",
    "Guardar cambios",
    "Enregistrer les modifications",
    "Änderungen speichern",
    "حفظ التغييرات",
  ],
  Delete: [
    "删除",
    "刪除",
    "削除",
    "삭제",
    "Eliminar",
    "Supprimer",
    "Löschen",
    "حذف",
  ],
  Edit: [
    "编辑",
    "編輯",
    "編集",
    "편집",
    "Editar",
    "Modifier",
    "Bearbeiten",
    "تعديل",
  ],
  "Edit Profile": [
    "编辑资料",
    "編輯個人資料",
    "プロフィールを編集",
    "프로필 편집",
    "Editar perfil",
    "Modifier le profil",
    "Profil bearbeiten",
    "تعديل الملف الشخصي",
  ],
  "Edit profile": [
    "编辑资料",
    "編輯個人資料",
    "プロフィールを編集",
    "프로필 편집",
    "Editar perfil",
    "Modifier le profil",
    "Profil bearbeiten",
    "تعديل الملف الشخصي",
  ],
  "Sign Up": [
    "注册",
    "註冊",
    "新規登録",
    "회원가입",
    "Registrarse",
    "S'inscrire",
    "Registrieren",
    "إنشاء حساب",
  ],
  "Sign in": [
    "登录",
    "登入",
    "ログイン",
    "로그인",
    "Iniciar sesión",
    "Se connecter",
    "Anmelden",
    "تسجيل الدخول",
  ],
  Login: [
    "登录",
    "登入",
    "ログイン",
    "로그인",
    "Iniciar sesión",
    "Connexion",
    "Anmelden",
    "دخول",
  ],
  "Login with Google": [
    "使用 Google 登录",
    "使用 Google 登入",
    "Google でログイン",
    "Google로 로그인",
    "Iniciar sesión con Google",
    "Continuer avec Google",
    "Mit Google anmelden",
    "تسجيل الدخول عبر Google",
  ],
  "Login to your account": [
    "登录你的账户",
    "登入你的帳戶",
    "アカウントにログイン",
    "계정에 로그인",
    "Inicia sesión en tu cuenta",
    "Connectez-vous à votre compte",
    "Bei deinem Konto anmelden",
    "تسجيل الدخول إلى حسابك",
  ],
  "Enter your email below to login to your account": [
    "在下方输入你的邮箱以登录账户",
    "在下方輸入你的電子郵件以登入帳戶",
    "メールアドレスを入力してログインしてください",
    "이메일을 입력해 계정에 로그인하세요",
    "Introduce tu correo para iniciar sesión",
    "Saisissez votre e-mail pour vous connecter",
    "Gib deine E-Mail-Adresse ein, um dich anzumelden",
    "أدخل بريدك الإلكتروني أدناه لتسجيل الدخول",
  ],
  "Forgot your password?": [
    "忘记密码？",
    "忘記密碼？",
    "パスワードをお忘れですか？",
    "비밀번호를 잊으셨나요?",
    "¿Olvidaste tu contraseña?",
    "Mot de passe oublié ?",
    "Passwort vergessen?",
    "هل نسيت كلمة المرور؟",
  ],
  "Make changes to your profile here. Click save when you're done.": [
    "在此修改你的个人资料，完成后点击保存。",
    "在此修改你的個人資料，完成後點擊儲存。",
    "ここでプロフィールを編集し、完了したら保存をクリックしてください。",
    "여기에서 프로필을 수정하고 완료되면 저장을 클릭하세요.",
    "Realiza cambios en tu perfil aquí y pulsa guardar al terminar.",
    "Modifiez votre profil ici puis cliquez sur enregistrer.",
    "Bearbeite hier dein Profil und klicke anschließend auf Speichern.",
    "عدّل ملفك الشخصي هنا ثم اضغط حفظ عند الانتهاء.",
  ],
  "Make changes to your profile here. Click save when you&apos;re done.": [
    "在此修改你的个人资料，完成后点击保存。",
    "在此修改你的個人資料，完成後點擊儲存。",
    "ここでプロフィールを編集し、完了したら保存をクリックしてください。",
    "여기에서 프로필을 수정하고 완료되면 저장을 클릭하세요.",
    "Realiza cambios en tu perfil aquí y pulsa guardar al terminar.",
    "Modifiez votre profil ici puis cliquez sur enregistrer.",
    "Bearbeite hier dein Profil und klicke anschließend auf Speichern.",
    "عدّل ملفك الشخصي هنا ثم اضغط حفظ عند الانتهاء.",
  ],
  Copy: [
    "复制",
    "複製",
    "コピー",
    "복사",
    "Copiar",
    "Copier",
    "Kopieren",
    "نسخ",
  ],
  Copied: [
    "已复制",
    "已複製",
    "コピーしました",
    "복사됨",
    "Copiado",
    "Copié",
    "Kopiert",
    "تم النسخ",
  ],
  Loading: [
    "加载中",
    "載入中",
    "読み込み中",
    "불러오는 중",
    "Cargando",
    "Chargement",
    "Wird geladen",
    "جاري التحميل",
  ],
  "Loading...": [
    "加载中…",
    "載入中…",
    "読み込み中…",
    "불러오는 중…",
    "Cargando…",
    "Chargement…",
    "Wird geladen…",
    "جاري التحميل…",
  ],
  "Please wait": [
    "请稍候",
    "請稍候",
    "しばらくお待ちください",
    "잠시 기다려 주세요",
    "Por favor espera",
    "Veuillez patienter",
    "Bitte warten",
    "يرجى الانتظار",
  ],
  "Card Title": [
    "卡片标题",
    "卡片標題",
    "カードタイトル",
    "카드 제목",
    "Título de tarjeta",
    "Titre de la carte",
    "Kartentitel",
    "عنوان البطاقة",
  ],
  "Card Description": [
    "卡片描述",
    "卡片描述",
    "カードの説明",
    "카드 설명",
    "Descripción de tarjeta",
    "Description de la carte",
    "Kartenbeschreibung",
    "وصف البطاقة",
  ],
  "Card Content": [
    "卡片内容",
    "卡片內容",
    "カードのコンテンツ",
    "카드 내용",
    "Contenido de tarjeta",
    "Contenu de la carte",
    "Karteninhalt",
    "محتوى البطاقة",
  ],
  "Card Footer": [
    "卡片页脚",
    "卡片頁尾",
    "カードのフッター",
    "카드 푸터",
    "Pie de tarjeta",
    "Pied de carte",
    "Kartenfußzeile",
    "تذييل البطاقة",
  ],
  "Card Action": [
    "卡片操作",
    "卡片操作",
    "カードアクション",
    "카드 액션",
    "Acción",
    "Action",
    "Aktion",
    "إجراء",
  ],
  "Are you absolutely sure?": [
    "确定要执行此操作吗？",
    "確定要執行此操作嗎？",
    "本当に実行しますか？",
    "정말 진행하시겠습니까?",
    "¿Estás completamente seguro?",
    "Êtes-vous vraiment sûr ?",
    "Bist du dir absolut sicher?",
    "هل أنت متأكد تماماً؟",
  ],
  "This action cannot be undone.": [
    "此操作无法撤销。",
    "此操作無法復原。",
    "この操作は取り消せません。",
    "이 작업은 되돌릴 수 없습니다.",
    "Esta acción no se puede deshacer.",
    "Cette action est irréversible.",
    "Diese Aktion kann nicht rückgängig gemacht werden.",
    "لا يمكن التراجع عن هذا الإجراء.",
  ],
  "This action cannot be undone. This will permanently delete your account and remove your data from our servers.":
    [
      "此操作无法撤销。这将会永久删除你的账户并从服务器中移除所有数据。",
      "此操作無法復原。這將永久刪除你的帳戶並從伺服器移除所有資料。",
      "この操作は取り消せません。アカウントとすべてのデータがサーバーから完全に削除されます。",
      "이 작업은 되돌릴 수 없으며 계정과 데이터가 서버에서 영구 삭제됩니다.",
      "Esta acción no se puede deshacer. Eliminará permanentemente tu cuenta y tus datos.",
      "Cette action est irréversible. Votre compte et vos données seront définitivement supprimés.",
      "Diese Aktion kann nicht rückgängig gemacht werden. Dein Konto und alle Daten werden dauerhaft gelöscht.",
      "لا يمكن التراجع عن هذا الإجراء. سيؤدي ذلك إلى حذف حسابك وبياناتك نهائياً.",
    ],
  "Heads up!": [
    "提示！",
    "提示！",
    "お知らせ",
    "안내",
    "¡Atención!",
    "Attention !",
    "Hinweis!",
    "تنبيه!",
  ],
  Error: ["错误", "錯誤", "エラー", "오류", "Error", "Erreur", "Fehler", "خطأ"],
  Overview: [
    "概览",
    "概覽",
    "概要",
    "개요",
    "Resumen",
    "Aperçu",
    "Übersicht",
    "نظرة عامة",
  ],
  Analytics: [
    "分析",
    "分析",
    "分析",
    "분석",
    "Analítica",
    "Analytique",
    "Analysen",
    "التحليلات",
  ],
  Reports: [
    "报告",
    "報告",
    "レポート",
    "보고서",
    "Informes",
    "Rapports",
    "Berichte",
    "التقارير",
  ],
  Settings: [
    "设置",
    "設定",
    "設定",
    "설정",
    "Configuración",
    "Paramètres",
    "Einstellungen",
    "الإعدادات",
  ],
  Profile: [
    "个人资料",
    "個人資料",
    "プロフィール",
    "프로필",
    "Perfil",
    "Profil",
    "Profil",
    "الملف الشخصي",
  ],
  Account: [
    "账户",
    "帳戶",
    "アカウント",
    "계정",
    "Cuenta",
    "Compte",
    "Konto",
    "الحساب",
  ],
  Password: [
    "密码",
    "密碼",
    "パスワード",
    "비밀번호",
    "Contraseña",
    "Mot de passe",
    "Passwort",
    "كلمة المرور",
  ],
  Email: [
    "邮箱",
    "電子郵件",
    "メールアドレス",
    "이메일",
    "Correo electrónico",
    "E-mail",
    "E-Mail",
    "البريد الإلكتروني",
  ],
  Name: ["姓名", "姓名", "名前", "이름", "Nombre", "Nom", "Name", "الاسم"],
  Username: [
    "用户名",
    "使用者名稱",
    "ユーザー名",
    "사용자명",
    "Usuario",
    "Nom d'utilisateur",
    "Benutzername",
    "اسم المستخدم",
  ],
  Notifications: [
    "通知",
    "通知",
    "通知",
    "알림",
    "Notificaciones",
    "Notifications",
    "Benachrichtigungen",
    "الإشعارات",
  ],
  Billing: [
    "账单",
    "帳單",
    "請求",
    "결제",
    "Facturación",
    "Facturation",
    "Abrechnung",
    "الفوترة",
  ],
  Team: ["团队", "團隊", "チーム", "팀", "Equipo", "Équipe", "Team", "الفريق"],
  "New Team": [
    "新建团队",
    "新增團隊",
    "新しいチーム",
    "새 팀",
    "Nuevo equipo",
    "Nouvelle équipe",
    "Neues Team",
    "فريق جديد",
  ],
  "Invite users": [
    "邀请成员",
    "邀請成員",
    "ユーザーを招待",
    "사용자 초대",
    "Invitar usuarios",
    "Inviter des utilisateurs",
    "Nutzer einladen",
    "دعوة مستخدمين",
  ],
  Message: [
    "消息",
    "訊息",
    "メッセージ",
    "메시지",
    "Mensaje",
    "Message",
    "Nachricht",
    "رسالة",
  ],
  "More...": [
    "更多…",
    "更多…",
    "その他…",
    "더 보기…",
    "Más…",
    "Plus…",
    "Mehr…",
    "المزيد…",
  ],
  Support: [
    "支持",
    "支援",
    "サポート",
    "지원",
    "Soporte",
    "Support",
    "Support",
    "الدعم",
  ],
  "My Account": [
    "我的账户",
    "我的帳戶",
    "マイアカウント",
    "내 계정",
    "Mi cuenta",
    "Mon compte",
    "Mein Konto",
    "حسابي",
  ],
  "Log out": [
    "退出登录",
    "登出",
    "ログアウト",
    "로그아웃",
    "Cerrar sesión",
    "Déconnexion",
    "Abmelden",
    "تسجيل الخروج",
  ],
  Hover: [
    "悬停预览",
    "懸停預覽",
    "ホバー",
    "호버",
    "Pasar cursor",
    "Survoler",
    "Schweben",
    "تمرير",
  ],
  Home: [
    "首页",
    "首頁",
    "ホーム",
    "홈",
    "Inicio",
    "Accueil",
    "Startseite",
    "الرئيسية",
  ],
  Components: [
    "组件",
    "元件",
    "コンポーネント",
    "컴포넌트",
    "Componentes",
    "Composants",
    "Komponenten",
    "المكوّنات",
  ],
  Documentation: [
    "文档",
    "文件",
    "ドキュメント",
    "문서",
    "Documentación",
    "Documentation",
    "Dokumentation",
    "التوثيق",
  ],
  Previous: [
    "上一页",
    "上一頁",
    "前へ",
    "이전",
    "Anterior",
    "Précédent",
    "Zurück",
    "السابق",
  ],
  Next: [
    "下一页",
    "下一頁",
    "次へ",
    "다음",
    "Siguiente",
    "Suivant",
    "Weiter",
    "التالي",
  ],
  "What are your shipping options?": [
    "你们提供哪些配送方式？",
    "你們提供哪些配送方式？",
    "配送オプションには何がありますか？",
    "배송 옵션에는 어떤 것이 있나요?",
    "¿Cuáles son las opciones de envío?",
    "Quelles sont vos options de livraison ?",
    "Welche Versandoptionen gibt es?",
    "ما هي خيارات الشحن المتاحة؟",
  ],
  "We offer standard (5-7 days), express (2-3 days), and overnight shipping. Free shipping on international orders.":
    [
      "我们提供标准配送（5-7 天）、加急配送（2-3 天）和次日达，国际订单免运费。",
      "我們提供標準配送（5-7 天）、快速配送（2-3 天）與隔夜達，國際訂單免運費。",
      "通常配送（5〜7 日）、速達（2〜3 日）、翌日配送に対応しており、国際注文は送料無料です。",
      "일반(5~7일), 특급(2~3일), 익일 배송을 제공하며 해외 주문은 무료 배송됩니다.",
      "Ofrecemos envío estándar (5-7 días), exprés (2-3 días) y al día siguiente.",
      "Nous proposons la livraison standard (5-7 j), express (2-3 j) et le lendemain.",
      "Wir bieten Standard- (5–7 Tage), Express- (2–3 Tage) und Übernachtversand an.",
      "نقدم الشحن القياسي (5-7 أيام) والسريع (2-3 أيام) والشحن الليلي.",
    ],
  "What is your return policy?": [
    "退货政策是什么？",
    "退貨政策是什麼？",
    "返品ポリシーを教えてください。",
    "반품 정책은 어떻게 되나요?",
    "¿Cuál es la política de devoluciones?",
    "Quelle est votre politique de retour ?",
    "Wie lautet die Rückgaberichtlinie?",
    "ما هي سياسة الاسترجاع؟",
  ],
  "Returns accepted within 30 days. Items must be unused and in original packaging. Refunds processed within 5-7 business days.":
    [
      "支持 30 天内退货，商品需保持未使用且包装完整。退款将在 5-7 个工作日内处理。",
      "支援 30 天內退貨，商品須保持未使用且包裝完整。退款於 5-7 個工作天內處理。",
      "30 日以内の返品を受け付けています。未使用・未開封が条件で、5〜7 営業日以内に返金されます。",
      "30일 이내 미사용 및 원포장 상태에 한해 반품 가능하며, 환불은 영업일 5~7일 소요됩니다.",
      "Aceptamos devoluciones en 30 días sin usar y en su empaque original.",
      "Retours acceptés sous 30 jours dans leur emballage d'origine. Remboursement en 5 à 7 jours.",
      "Rückgaben innerhalb von 30 Tagen in Originalverpackung möglich. Erstattung in 5–7 Werktagen.",
      "نقبل الإرجاع خلال 30 يوماً بشرط عدم الاستخدام وفي العبوة الأصلية.",
    ],
  "How can I contact customer support?": [
    "如何联系客户支持？",
    "如何聯絡客戶支援？",
    "カスタマーサポートへの連絡方法は？",
    "고객 지원팀에 어떻게 연락하나요?",
    "¿Cómo contacto con soporte?",
    "Comment contacter le support client ?",
    "Wie erreiche ich den Kundensupport?",
    "كيف يمكنني التواصل مع الدعم؟",
  ],
  "Reach us via email, live chat, or phone. We respond within 24 hours during business days.":
    [
      "可通过邮件、在线客服或电话联系我们，工作日 24 小时内回复。",
      "可透過電子郵件、線上客服或電話聯絡我們，工作日 24 小時內回覆。",
      "メール、チャット、電話でお問い合わせいただけます。営業日は 24 時間以内に返信します。",
      "이메일, 실시간 채팅 또는 전화로 문의해 주세요. 영업일 기준 24시간 내에 답변드립니다.",
      "Contáctanos por correo, chat o teléfono. Respondemos en 24 horas hábiles.",
      "Contactez-nous par e-mail, chat ou téléphone. Réponse sous 24 h ouvrées.",
      "Erreiche uns per E-Mail, Live-Chat oder Telefon. Antwort innerhalb von 24 Stunden.",
      "تواصل معنا عبر البريد أو الدردشة أو الهاتف. نرد خلال 24 ساعة في أيام العمل.",
    ],
  "Is it accessible?": [
    "它支持无障碍吗？",
    "它支援無障礙嗎？",
    "アクセシビリティに対応していますか？",
    "접근성을 지원하나요?",
    "¿Es accesible?",
    "Est-ce accessible ?",
    "Ist es barrierefrei?",
    "هل يدعم إمكانية الوصول؟",
  ],
  "Yes. It adheres to the WAI-ARIA design pattern.": [
    "是的，它遵循 WAI-ARIA 设计规范。",
    "是的，它遵循 WAI-ARIA 設計規範。",
    "はい。WAI-ARIA のデザインパターンに準拠しています。",
    "네, WAI-ARIA 디자인 패턴을 준수합니다.",
    "Sí, sigue el patrón de diseño WAI-ARIA.",
    "Oui, il respecte le modèle WAI-ARIA.",
    "Ja, es folgt dem WAI-ARIA-Designmuster.",
    "نعم، يلتزم بنمط تصميم WAI-ARIA.",
  ],
  "Add to library": [
    "添加到资料库",
    "加入資料庫",
    "ライブラリに追加",
    "라이브러리에 추가",
    "Añadir a la biblioteca",
    "Ajouter à la bibliothèque",
    "Zur Bibliothek hinzufügen",
    "إضافة إلى المكتبة",
  ],
  "Accept terms and conditions": [
    "同意服务条款",
    "同意服務條款",
    "利用規約に同意する",
    "이용약관에 동의합니다",
    "Aceptar términos y condiciones",
    "Accepter les conditions",
    "AGB akzeptieren",
    "أوافق على الشروط والأحكام",
  ],
  "Airplane Mode": [
    "飞行模式",
    "飛航模式",
    "機内モード",
    "비행기 탑승 모드",
    "Modo avión",
    "Mode avion",
    "Flugmodus",
    "وضع الطيران",
  ],
  "Search...": [
    "搜索…",
    "搜尋…",
    "検索…",
    "검색…",
    "Buscar…",
    "Rechercher…",
    "Suchen…",
    "بحث…",
  ],
  "Search…": [
    "搜索…",
    "搜尋…",
    "検索…",
    "검색…",
    "Buscar…",
    "Rechercher…",
    "Suchen…",
    "بحث…",
  ],
  "Type a command or search...": [
    "输入命令或搜索…",
    "輸入指令或搜尋…",
    "コマンドを入力または検索…",
    "명령어 입력 또는 검색…",
    "Escribe un comando o busca…",
    "Tapez une commande ou recherchez…",
    "Befehl eingeben oder suchen…",
    "اكتب أمراً أو ابحث…",
  ],
  "No results found.": [
    "未找到结果。",
    "找不到結果。",
    "結果が見つかりません。",
    "결과가 없습니다.",
    "No se encontraron resultados.",
    "Aucun résultat trouvé.",
    "Keine Ergebnisse gefunden.",
    "لم يتم العثور على نتائج.",
  ],
  "Select a fruit": [
    "选择水果",
    "選擇水果",
    "フルーツを選択",
    "과일 선택",
    "Selecciona una fruta",
    "Choisir un fruit",
    "Frucht auswählen",
    "اختر فاكهة",
  ],
  "Select a theme": [
    "选择主题",
    "選擇主題",
    "テーマを選択",
    "테마 선택",
    "Selecciona un tema",
    "Choisir un thème",
    "Design wählen",
    "اختر سمة",
  ],
  "Select a timezone": [
    "选择时区",
    "選擇時區",
    "タイムゾーンを選択",
    "시간대 선택",
    "Selecciona zona horaria",
    "Choisir un fuseau",
    "Zeitzone wählen",
    "اختر المنطقة الزمنية",
  ],
  Apple: [
    "苹果",
    "蘋果",
    "りんご",
    "사과",
    "Manzana",
    "Pomme",
    "Apfel",
    "تفاح",
  ],
  Banana: [
    "香蕉",
    "香蕉",
    "バナナ",
    "바나나",
    "Plátano",
    "Banane",
    "Banane",
    "موز",
  ],
  Blueberry: [
    "蓝莓",
    "藍莓",
    "ブルーベリー",
    "블루베리",
    "Arándano",
    "Myrtille",
    "Blaubeere",
    "توت أزرق",
  ],
  Grapes: [
    "葡萄",
    "葡萄",
    "ぶどう",
    "포도",
    "Uvas",
    "Raisin",
    "Trauben",
    "عنب",
  ],
  Pineapple: [
    "菠萝",
    "鳳梨",
    "パイナップル",
    "파인애플",
    "Piña",
    "Ananas",
    "Ananas",
    "أناناس",
  ],
  Theme: ["主题", "主題", "テーマ", "테마", "Tema", "Thème", "Design", "السمة"],
  Light: ["亮色", "淺色", "ライト", "라이트", "Claro", "Clair", "Hell", "فاتح"],
  Dark: [
    "暗色",
    "深色",
    "ダーク",
    "다크",
    "Oscuro",
    "Sombre",
    "Dunkel",
    "داكن",
  ],
  System: [
    "跟随系统",
    "跟隨系統",
    "システム",
    "시스템",
    "Sistema",
    "Système",
    "System",
    "النظام",
  ],
  Dimensions: [
    "尺寸设置",
    "尺寸設定",
    "サイズ設定",
    "크기 설정",
    "Dimensiones",
    "Dimensions",
    "Abmessungen",
    "الأبعاد",
  ],
  "Set the dimensions for the layer.": [
    "设置该图层的尺寸参数。",
    "設定該圖層的尺寸參數。",
    "レイヤーの寸法を設定します。",
    "레이어 크기를 설정합니다.",
    "Configura las dimensiones de la capa.",
    "Définissez les dimensions du calque.",
    "Lege die Abmessungen der Ebene fest.",
    "اضبط أبعاد الطبقة.",
  ],
  Width: ["宽度", "寬度", "幅", "너비", "Ancho", "Largeur", "Breite", "العرض"],
  Height: [
    "高度",
    "高度",
    "高さ",
    "높이",
    "Alto",
    "Hauteur",
    "Höhe",
    "الارتفاع",
  ],
  "Max. width": [
    "最大宽度",
    "最大寬度",
    "最大幅",
    "최대 너비",
    "Ancho máx.",
    "Largeur max.",
    "Max. Breite",
    "أقصى عرض",
  ],
  "Max. height": [
    "最大高度",
    "最大高度",
    "最大高さ",
    "최대 높이",
    "Alto máx.",
    "Hauteur max.",
    "Max. Höhe",
    "أقصى ارتفاع",
  ],
  "Type your message here.": [
    "在此输入你的消息。",
    "在此輸入你的訊息。",
    "ここにメッセージを入力してください。",
    "여기에 메시지를 입력하세요.",
    "Escribe tu mensaje aquí.",
    "Saisissez votre message ici.",
    "Gib hier deine Nachricht ein.",
    "اكتب رسالتك هنا.",
  ],
  "Enter your email": [
    "输入你的邮箱",
    "輸入你的電子郵件",
    "メールアドレスを入力",
    "이메일을 입력하세요",
    "Introduce tu correo",
    "Saisissez votre e-mail",
    "E-Mail eingeben",
    "أدخل بريدك الإلكتروني",
  ],
  "Send message": [
    "发送消息",
    "傳送訊息",
    "メッセージを送信",
    "메시지 보내기",
    "Enviar mensaje",
    "Envoyer le message",
    "Nachricht senden",
    "إرسال الرسالة",
  ],
  Invoice: [
    "账单编号",
    "帳單編號",
    "請求書",
    "청구서",
    "Factura",
    "Facture",
    "Rechnung",
    "الفاتورة",
  ],
  Status: [
    "状态",
    "狀態",
    "ステータス",
    "상태",
    "Estado",
    "Statut",
    "Status",
    "الحالة",
  ],
  Method: [
    "支付方式",
    "付款方式",
    "支払い方法",
    "결제 수단",
    "Método",
    "Méthode",
    "Methode",
    "طريقة الدفع",
  ],
  Amount: [
    "金额",
    "金額",
    "金額",
    "금액",
    "Importe",
    "Montant",
    "Betrag",
    "المبلغ",
  ],
  Paid: [
    "已支付",
    "已付款",
    "支払済",
    "결제 완료",
    "Pagado",
    "Payé",
    "Bezahlt",
    "مدفوع",
  ],
  Pending: [
    "待处理",
    "待處理",
    "保留中",
    "대기 중",
    "Pendiente",
    "En attente",
    "Ausstehend",
    "قيد الانتظار",
  ],
  Unpaid: [
    "未支付",
    "未付款",
    "未払い",
    "미결제",
    "Impago",
    "Impayé",
    "Unbezahlt",
    "غير مدفوع",
  ],
  Total: [
    "合计",
    "合計",
    "合計",
    "합계",
    "Total",
    "Total",
    "Gesamt",
    "الإجمالي",
  ],
  "A list of your recent invoices.": [
    "你近期的账单列表。",
    "你近期的帳單清單。",
    "最近の請求書一覧です。",
    "최근 청구서 목록입니다.",
    "Lista de tus facturas recientes.",
    "Liste de vos factures récentes.",
    "Liste deiner aktuellen Rechnungen.",
    "قائمة بفواتيرك الأخيرة.",
  ],
  "Liquid glass card": [
    "液态玻璃卡片",
    "液態玻璃卡片",
    "リキッドグラスカード",
    "리퀴드 글래스 카드",
    "Tarjeta de vidrio líquido",
    "Carte Liquid Glass",
    "Liquid-Glass-Karte",
    "بطاقة زجاج سائل",
  ],
  "Clear liquid glass card": [
    "高通透液态玻璃卡片",
    "高通透液態玻璃卡片",
    "クリアなリキッドグラスカード",
    "클리어 리퀴드 글래스 카드",
    "Tarjeta clara de vidrio líquido",
    "Carte Liquid Glass claire",
    "Klare Liquid-Glass-Karte",
    "بطاقة زجاج سائل شفافة",
  ],
  "Opaque solid dialog": [
    "纯实底对话框",
    "純實底對話框",
    "不透明なダイアログ",
    "불투명 대화상자",
    "Diálogo sólido opaco",
    "Dialogue opaque",
    "Deckender Dialog",
    "مربع حوار مصمت",
  ],
}

const COMMENT_MAP: Record<string, MultiText> = {
  Or: ["或", "或", "または", "또는", "O", "Ou", "Oder", "أو"],
  "Your app": [
    "你的应用",
    "你的應用程式",
    "アプリ本体",
    "내 앱",
    "Tu app",
    "Votre application",
    "Deine App",
    "تطبيقك",
  ],
  "Your content": [
    "你的内容",
    "你的內容",
    "コンテンツ",
    "내 콘텐츠",
    "Tu contenido",
    "Votre contenu",
    "Dein Inhalt",
    "محتواك",
  ],
  "Dialog content": [
    "对话框内容",
    "對話框內容",
    "ダイアログの内容",
    "대화상자 내용",
    "Contenido del diálogo",
    "Contenu du dialogue",
    "Dialoginhalt",
    "محتوى مربع الحوار",
  ],
  "Popover content": [
    "弹出层内容",
    "彈出層內容",
    "ポップオーバーの内容",
    "팝오버 내용",
    "Contenido del popover",
    "Contenu du popover",
    "Popover-Inhalt",
    "محتوى النافذة",
  ],
  "Menu items": [
    "菜单项",
    "選單項目",
    "メニュー項目",
    "메뉴 항목",
    "Elementos del menú",
    "Éléments du menu",
    "Menüeinträge",
    "عناصر القائمة",
  ],
}

const CODE_TITLE_FALLBACK: Record<Locale, string> = {
  en: "example",
  zh: "代码示例",
  "zh-TW": "程式碼範例",
  ja: "コード例",
  ko: "코드 예제",
  es: "ejemplo",
  fr: "exemple",
  de: "Beispiel",
  ar: "مثال",
}

const NORMALIZED_TEXT_MAP = new Map<string, MultiText>()
for (const [key, value] of Object.entries(TEXT_MAP)) {
  NORMALIZED_TEXT_MAP.set(normalizeSpaces(key), value)
}

function normalizeSpaces(value: string) {
  return value.replace(/\s+/g, " ").trim()
}

export function translateExampleText(
  text: string,
  locale: Locale
): string | null {
  if (locale === "en") return null
  const normalized = normalizeSpaces(text)
  const tuple = NORMALIZED_TEXT_MAP.get(normalized)
  if (!tuple) return null
  return tuple[LOCALE_IDX[locale]]
}

/**
 * Localizes visible JSX display text, placeholder attributes, and common
 * comments inside documentation code blocks without touching component names,
 * prop names, variant values, imports, or classNames.
 */
export function localizeCode(code: string, locale: Locale): string {
  if (locale === "en") return code
  const idx = LOCALE_IDX[locale]

  let result = code.replace(/>([^<>]+)</g, (match, inner: string) => {
    const trimmed = inner.trim()
    if (!trimmed || trimmed.includes("{") || trimmed.includes("}")) {
      return match
    }
    const tuple = NORMALIZED_TEXT_MAP.get(normalizeSpaces(trimmed))
    if (!tuple) return match
    const leading = inner.match(/^\s*/)?.[0] ?? ""
    const trailing = inner.match(/\s*$/)?.[0] ?? ""
    return `>${leading}${tuple[idx]}${trailing}<`
  })

  result = result.replace(
    /(placeholder|title|description)="([^"]+)"/g,
    (match, attr: string, value: string) => {
      const tuple = NORMALIZED_TEXT_MAP.get(normalizeSpaces(value))
      if (!tuple) return match
      return `${attr}="${tuple[idx]}"`
    }
  )

  for (const [en, tuple] of Object.entries(COMMENT_MAP)) {
    result = result.replace(
      new RegExp(`//\\s*${en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "gm"),
      `// ${tuple[idx]}`
    )
  }

  return result
}

export function localizeCodeTitle(
  title: string | undefined,
  locale: Locale
): string {
  if (!title) return CODE_TITLE_FALLBACK[locale] ?? "example"
  return title
}

const originalTextNodes = new WeakMap<Text, string>()
const originalPlaceholders = new WeakMap<Element, string>()

function applyDomLocalization(root: HTMLElement, locale: Locale) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let node = walker.nextNode()
  while (node) {
    const textNode = node as Text
    const parent = textNode.parentElement
    if (parent && parent.tagName !== "CODE" && parent.tagName !== "PRE") {
      if (!originalTextNodes.has(textNode)) {
        originalTextNodes.set(textNode, textNode.nodeValue ?? "")
      }
      const original = originalTextNodes.get(textNode) ?? ""
      if (locale === "en") {
        if (textNode.nodeValue !== original) textNode.nodeValue = original
      } else {
        const translated = translateExampleText(original, locale)
        if (translated) {
          const leading = original.match(/^\s*/)?.[0] ?? ""
          const trailing = original.match(/\s*$/)?.[0] ?? ""
          const next = `${leading}${translated}${trailing}`
          if (textNode.nodeValue !== next) textNode.nodeValue = next
        }
      }
    }
    node = walker.nextNode()
  }

  const inputs = root.querySelectorAll("[placeholder]")
  inputs.forEach((element) => {
    if (!originalPlaceholders.has(element)) {
      originalPlaceholders.set(
        element,
        element.getAttribute("placeholder") ?? ""
      )
    }
    const original = originalPlaceholders.get(element) ?? ""
    if (locale === "en") {
      if (element.getAttribute("placeholder") !== original) {
        element.setAttribute("placeholder", original)
      }
    } else {
      const translated = translateExampleText(original, locale)
      if (translated && element.getAttribute("placeholder") !== translated) {
        element.setAttribute("placeholder", translated)
      }
    }
  })
}

export function useLocalizedPreview(
  ref: RefObject<HTMLElement | null>,
  locale: Locale,
  enabled: boolean
) {
  useEffect(() => {
    const root = ref.current
    if (!root || !enabled) return

    let applying = false
    const run = () => {
      if (applying) return
      applying = true
      try {
        applyDomLocalization(root, locale)
      } finally {
        applying = false
      }
    }

    run()
    const observer = new MutationObserver(() => {
      run()
    })
    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
    })

    return () => {
      observer.disconnect()
    }
  }, [ref, locale, enabled])
}

const PORTAL_SELECTOR = [
  '[data-slot="dialog-content"]',
  '[data-slot="alert-dialog-content"]',
  '[data-slot="sheet-content"]',
  '[data-slot="drawer-popup"]',
  '[data-slot="popover-content"]',
  '[data-slot="dropdown-menu-content"]',
  '[data-slot="context-menu-content"]',
  '[data-slot="menubar-content"]',
  '[data-slot="select-content"]',
  '[data-slot="combobox-content"]',
  '[data-slot="hover-card-content"]',
  '[data-slot="tooltip-content"]',
  '[data-slot="toast"]',
].join(",")

/**
 * Localizes portaled overlays mounted directly under `document.body` by
 * upstream examples (Dialog, Popover, Menu, Select, Sheet, Drawer, Toast).
 */
export function useLocalizedPortals(locale: Locale) {
  useEffect(() => {
    if (typeof document === "undefined") return

    let applying = false
    const run = () => {
      if (applying) return
      applying = true
      try {
        document
          .querySelectorAll<HTMLElement>(PORTAL_SELECTOR)
          .forEach((el) => {
            if (el.closest('[dir="rtl"]') && locale !== "ar") return
            applyDomLocalization(el, locale)
          })
      } finally {
        applying = false
      }
    }

    run()
    const observer = new MutationObserver(() => {
      run()
    })
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    })

    return () => {
      observer.disconnect()
    }
  }, [locale])
}
