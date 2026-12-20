export type Settings = {
  siteName: string;
  season: string;
  tagline: string;
  taglineEn: string;
  logoUrl: string;
  heroImage: string;
  primary: string;
  accent: string;
  discordInvite: string;
  discordTicket: string;
  serverName: string;
  cfxUrl: string;
  cfxCode: string;
  serverHost: string;
  serverPort: string;
  f8Command: string;
  directCommand: string;
  contactEmail: string;
  purchaseNotice: string;
  purchaseNoticeEn: string;
};

export const DEFAULT_SETTINGS: Settings = {
  siteName: "Mystery Town RP",
  season: "Season 8",
  tagline: "مدينة لا تنام… وكل قرار فيها يصنع قصتك. مجتمع رول بلاي عربي بإدارة ثابتة وقطاعات حقيقية.",
  taglineEn: "A city that never sleeps — every choice writes your story. An Arabic roleplay community with real sectors and steady staff.",
  logoUrl: "",
  heroImage: "",
  primary: "#d6213a",
  accent: "#d4a24c",
  discordInvite: "",
  discordTicket: "",
  serverName: "Mystery Town RP CFW Season 8 — بدون تفعيل",
  cfxUrl: "https://cfx.re/join/e66dvap",
  cfxCode: "e66dvap",
  serverHost: "176.97.212.144",
  serverPort: "30120",
  f8Command: "connect 176.97.212.144",
  directCommand: "connect 176.97.212.144:30120",
  contactEmail: "",
  purchaseNotice:
    "الشراء لا يتم إلا عبر القنوات المعتمدة: رابط PayPal الرسمي الظاهر في هذه الصفحة، وتذكرة Discord الرسمية للمدينة. لا تدفع لأي شخص عبر الرسائل الخاصة، ولا تشارك بيانات حسابك. بعد الدفع افتح تذكرة وأرفق إثبات العملية ليتم الاستلام من الإدارة.",
  purchaseNoticeEn:
    "Purchases are only valid through approved channels: the official PayPal link shown on this page and the city's official Discord ticket. Never pay anyone via DMs and never share account credentials. After paying, open a ticket with proof of payment so staff can deliver your purchase.",
};

/** Never expose anything secret here: settings are public by design. */
export const SETTINGS_FIELDS: { key: keyof Settings; label: string; type: "text" | "textarea" | "color" | "url"; help?: string }[] = [
  { key: "siteName", label: "اسم المدينة / الموقع", type: "text" },
  { key: "season", label: "الموسم", type: "text" },
  { key: "tagline", label: "العبارة التسويقية (عربي)", type: "textarea" },
  { key: "taglineEn", label: "العبارة التسويقية (English)", type: "textarea" },
  { key: "logoUrl", label: "رابط الشعار (اختياري)", type: "url", help: "اتركه فارغاً لاستخدام الشعار الافتراضي. يمكنك رفع صورة في /public وكتابة مسارها مثل /logo.png" },
  { key: "heroImage", label: "رابط خلفية الصفحة الرئيسية (اختياري)", type: "url", help: "صورة سينمائية تملك حقوقها، مثل /images/hero.jpg" },
  { key: "primary", label: "اللون الرئيسي", type: "color" },
  { key: "accent", label: "لون التمييز (ذهبي)", type: "color" },
  { key: "discordInvite", label: "رابط دعوة Discord", type: "url" },
  { key: "discordTicket", label: "رابط قناة فتح التذاكر في Discord", type: "url", help: "رابط القناة أو الرسالة التي يفتح منها اللاعب التذكرة" },
  { key: "serverName", label: "اسم السيرفر", type: "text" },
  { key: "cfxUrl", label: "رابط Cfx.re", type: "url" },
  { key: "cfxCode", label: "كود Cfx (مثل e66dvap)", type: "text" },
  { key: "serverHost", label: "IP السيرفر", type: "text" },
  { key: "serverPort", label: "المنفذ", type: "text" },
  { key: "f8Command", label: "أمر F8 (بدون منفذ)", type: "text" },
  { key: "directCommand", label: "أمر الاتصال المباشر", type: "text" },
  { key: "contactEmail", label: "بريد التواصل (اختياري)", type: "text" },
  { key: "purchaseNotice", label: "تنبيه الشراء (عربي)", type: "textarea" },
  { key: "purchaseNoticeEn", label: "تنبيه الشراء (English)", type: "textarea" },
];
