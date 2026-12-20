import type { Role } from "./auth";

export type FieldType = "text" | "textarea" | "number" | "select" | "bool" | "lines" | "color" | "url" | "icon" | "password";
export type FieldDef = {
  name: string; label: string; type: FieldType; required?: boolean; options?: { value: string; label: string }[];
  help?: string; list?: boolean; max?: number; readOnly?: boolean; half?: boolean;
};
export type Resource = {
  key: string; table: string; label: string; singular: string; roles: Role[]; order: string;
  fields: FieldDef[]; canCreate: boolean; canDelete: boolean; slugFrom?: string;
};

const opts = (...pairs: [string, string][]) => pairs.map(([value, label]) => ({ value, label }));
const t = (name: string, label: string, extra: Partial<FieldDef> = {}): FieldDef => ({ name, label, type: "text", ...extra });

export const RESOURCES: Record<string, Resource> = {
  products: {
    key: "products", table: "products", label: "المنتجات", singular: "منتج", roles: ["admin"], order: "sort, id", canCreate: true, canDelete: true, slugFrom: "name",
    fields: [
      t("name", "الاسم (عربي/أساسي)", { required: true, list: true, max: 140 }),
      t("name_en", "الاسم (English)", { max: 140 }),
      { name: "category", label: "التصنيف", type: "select", required: true, list: true, half: true, options: opts(["ranks", "رتب الملكية والإدارة"], ["sectors", "القطاعات"], ["services", "الخدمات الخاصة"]) },
      { name: "price", label: "السعر ($)", type: "number", required: true, list: true, half: true },
      { name: "status", label: "الحالة", type: "select", required: true, list: true, half: true, options: opts(["active", "متاح"], ["soldout", "نفدت الكمية"], ["hidden", "مخفي"]) },
      { name: "sort", label: "الترتيب", type: "number", half: true },
      { name: "payment_url", label: "رابط الدفع (PayPal)", type: "url", help: "اتركه فارغاً إن لم يوجد رابط دفع؛ سيظهر زر فتح تذكرة بدلاً منه." },
      { name: "limited", label: "منتج محدود (Limited)", type: "bool", half: true, help: "فعّله فقط عند وجود محدودية حقيقية." },
      { name: "limited_note", label: "ملاحظة المحدودية (مثال: 3 متبقية)", type: "text", half: true },
      { name: "featured", label: "عرضه في الصفحة الرئيسية", type: "bool" },
      t("short_desc", "وصف مختصر", { max: 300 }), t("short_desc_en", "وصف مختصر (English)", { max: 300 }),
      { name: "description", label: "الوصف الكامل", type: "textarea" }, { name: "description_en", label: "الوصف الكامل (English)", type: "textarea" },
      { name: "features", label: "المميزات (سطر لكل ميزة)", type: "lines" },
      { name: "perks", label: "امتيازات الرتبة (سطر لكل امتياز)", type: "lines", help: "الامتيازات الفعلية تحددها الإدارة؛ لا تضف صلاحيات تقنية حساسة." },
      t("access_level", "مستوى الصلاحيات", { half: true }), t("duration", "مدة الملكية", { half: true }),
      { name: "delivery", label: "طريقة الاستلام / تعليمات الشراء", type: "textarea" },
      { name: "terms", label: "شروط الشراء (سطر لكل شرط)", type: "lines" },
      { name: "icon", label: "الأيقونة", type: "icon", half: true }, { name: "accent", label: "لون البطاقة", type: "color", half: true },
      { name: "image_url", label: "رابط صورة (اختياري)", type: "url" },
    ],
  },
  sectors: {
    key: "sectors", table: "sectors", label: "القطاعات", singular: "قطاع", roles: ["admin", "editor"], order: "sort, id", canCreate: true, canDelete: true, slugFrom: "code",
    fields: [
      t("code", "الرمز (مثل FBI)", { required: true, list: true, max: 40, half: true }),
      { name: "status", label: "الحالة", type: "select", required: true, list: true, half: true, options: opts(["available", "متاح"], ["sold", "مباع (Sold)"]) },
      t("name", "الاسم (عربي)", { required: true, list: true, max: 160 }), t("name_en", "الاسم (English)", { max: 160 }),
      { name: "description", label: "الوصف", type: "textarea" }, { name: "description_en", label: "الوصف (English)", type: "textarea" },
      { name: "icon", label: "الأيقونة", type: "icon", half: true }, { name: "accent", label: "اللون", type: "color", half: true },
      { name: "sort", label: "الترتيب", type: "number", half: true },
    ],
  },
  news: {
    key: "news", table: "news", label: "الأخبار", singular: "خبر", roles: ["admin", "editor"], order: "created_at DESC", canCreate: true, canDelete: true,
    fields: [
      t("title", "العنوان", { required: true, list: true, max: 200 }), t("title_en", "العنوان (English)", { max: 200 }),
      { name: "body", label: "النص", type: "textarea", required: true }, { name: "body_en", label: "النص (English)", type: "textarea" },
      t("tag", "الوسم (مثال: تحديث)", { list: true, half: true, max: 30 }), { name: "published", label: "منشور", type: "bool", list: true, half: true },
    ],
  },
  staff: {
    key: "staff", table: "staff", label: "الطاقم", singular: "عضو", roles: ["admin", "editor"], order: "sort, id", canCreate: true, canDelete: true,
    fields: [
      t("name", "الاسم", { required: true, list: true, max: 80 }),
      t("role", "الرتبة", { required: true, list: true, max: 80, half: true }), t("role_en", "الرتبة (English)", { max: 80, half: true }),
      t("specialty", "التخصص", { list: true, max: 120, half: true }), t("specialty_en", "التخصص (English)", { max: 120, half: true }),
      { name: "bio", label: "نبذة", type: "textarea" }, { name: "bio_en", label: "نبذة (English)", type: "textarea" },
      { name: "image_url", label: "رابط الصورة", type: "url" }, { name: "sort", label: "الترتيب", type: "number", half: true },
    ],
  },
  rules: {
    key: "rules", table: "rules", label: "القوانين", singular: "قانون", roles: ["admin", "editor"], order: "sort, id", canCreate: true, canDelete: true,
    fields: [
      { name: "category", label: "التصنيف", type: "select", required: true, list: true, half: true, options: opts(["general", "القوانين العامة"], ["life", "قوانين الحياة الواقعية"], ["police", "قوانين الشرطة"], ["ems", "قوانين الإسعاف"], ["gangs", "قوانين العصابات"], ["crime", "قوانين الإجرام"], ["admin", "قوانين الإدارة"]) },
      { name: "sort", label: "الترتيب", type: "number", half: true },
      t("title", "العنوان", { required: true, list: true, max: 200 }), t("title_en", "العنوان (English)", { max: 200 }),
      { name: "body", label: "النص", type: "textarea", required: true }, { name: "body_en", label: "النص (English)", type: "textarea" },
    ],
  },



};
