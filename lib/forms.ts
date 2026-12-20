export type Field = {
  name: string; label: string; labelEn: string;
  kind: "text" | "textarea" | "number" | "select";
  required?: boolean; min?: number; max?: number; options?: string[]; help?: string;
};
export type FormDef = { type: string; title: string; titleEn: string; desc: string; descEn: string; icon: string; fields: Field[] };

const common: Field[] = [
  { name: "applicant", label: "الاسم (داخل اللعبة / الحقيقي)", labelEn: "Name (in-game / real)", kind: "text", required: true, min: 2, max: 60 },
  { name: "discord", label: "معرف Discord", labelEn: "Discord username", kind: "text", required: true, min: 2, max: 60 },
  { name: "age", label: "العمر", labelEn: "Age", kind: "number", required: true, min: 13, max: 80 },
];

export const FORMS: FormDef[] = [
  {
    type: "admin", title: "التقديم للإدارة", titleEn: "Staff application", icon: "ShieldCheck",
    desc: "انضم لفريق إدارة المدينة وساهم في تنظيم المجتمع.", descEn: "Join the city management team.",
    fields: [...common,
      { name: "experience", label: "خبرتك في الإدارة", labelEn: "Your staff experience", kind: "textarea", required: true, min: 30, max: 1500 },
      { name: "hours", label: "ساعات تواجدك اليومية", labelEn: "Daily availability (hours)", kind: "number", required: true, min: 1, max: 24 },
      { name: "scenario", label: "كيف تتعامل مع لاعب يخالف القوانين ويرفض الاستماع؟", labelEn: "How would you handle a player who breaks rules and refuses to listen?", kind: "textarea", required: true, min: 30, max: 1500 },
      { name: "why", label: "لماذا تريد الانضمام؟", labelEn: "Why do you want to join?", kind: "textarea", required: true, min: 30, max: 1500 },
    ],
  },
  {
    type: "police", title: "التقديم للشرطة", titleEn: "Police application", icon: "Siren",
    desc: "كن جزءاً من حفظ الأمن والقانون في المدينة.", descEn: "Help keep law and order in the city.",
    fields: [...common,
      { name: "character", label: "اسم الشخصية وخلفيتها", labelEn: "Character name & background", kind: "textarea", required: true, min: 30, max: 1500 },
      { name: "rank", label: "الرتبة المرغوبة", labelEn: "Desired rank", kind: "select", required: true, options: ["Cadet", "Officer", "Detective", "Supervisor"] },
      { name: "scenario", label: "اشرح تصرفك عند إيقاف مركبة مشبوهة.", labelEn: "Describe your actions during a suspicious vehicle stop.", kind: "textarea", required: true, min: 30, max: 1500 },
    ],
  },
  {
    type: "ems", title: "التقديم للإسعاف", titleEn: "EMS application", icon: "Ambulance",
    desc: "أنقذ الأرواح وكن عوناً لسكان المدينة.", descEn: "Save lives and support the city's residents.",
    fields: [...common,
      { name: "character", label: "اسم الشخصية وخلفيتها", labelEn: "Character name & background", kind: "textarea", required: true, min: 30, max: 1500 },
      { name: "experience", label: "خبرتك السابقة في الإسعاف داخل الرول بلاي", labelEn: "Previous EMS roleplay experience", kind: "textarea", required: true, min: 20, max: 1500 },
      { name: "scenario", label: "كيف تتصرف عند وصولك لموقع إطلاق نار نشط؟", labelEn: "How do you act when arriving at an active shooting scene?", kind: "textarea", required: true, min: 30, max: 1500 },
    ],
  },
  {
    type: "sector", title: "التقديم للقطاعات", titleEn: "Sector application", icon: "Building2",
    desc: "تقدّم للانضمام إلى أحد قطاعات المدينة.", descEn: "Apply to join one of the city's sectors.",
    fields: [...common,
      { name: "sector", label: "القطاع المطلوب", labelEn: "Desired sector", kind: "text", required: true, min: 2, max: 60 },
      { name: "experience", label: "خبرتك السابقة", labelEn: "Previous experience", kind: "textarea", required: true, min: 20, max: 1500 },
      { name: "why", label: "لماذا هذا القطاع؟", labelEn: "Why this sector?", kind: "textarea", required: true, min: 20, max: 1500 },
    ],
  },
  {
    type: "job", title: "التقديم للوظائف", titleEn: "Jobs application", icon: "Briefcase",
    desc: "وظائف مدنية ومهنية داخل المدينة.", descEn: "Civilian and professional jobs in the city.",
    fields: [...common,
      { name: "job", label: "الوظيفة المطلوبة", labelEn: "Desired job", kind: "text", required: true, min: 2, max: 80 },
      { name: "character", label: "نبذة عن شخصيتك", labelEn: "About your character", kind: "textarea", required: true, min: 20, max: 1500 },
    ],
  },
];

export function validateForm(def: FormDef, data: Record<string, unknown>, lang: "ar" | "en" = "ar") {
  const errors: Record<string, string> = {};
  const clean: Record<string, string> = {};
  for (const f of def.fields) {
    const raw = String(data[f.name] ?? "").trim();
    const label = lang === "en" ? f.labelEn : f.label;
    if (!raw) {
      if (f.required) errors[f.name] = lang === "en" ? `${label} is required` : `${label} مطلوب`;
      continue;
    }
    if (f.kind === "number") {
      const n = Number(raw);
      if (!Number.isFinite(n)) errors[f.name] = lang === "en" ? "Must be a number" : "يجب أن يكون رقماً";
      else if (f.min != null && n < f.min) errors[f.name] = lang === "en" ? `Minimum ${f.min}` : `الحد الأدنى ${f.min}`;
      else if (f.max != null && n > f.max) errors[f.name] = lang === "en" ? `Maximum ${f.max}` : `الحد الأقصى ${f.max}`;
    } else if (f.kind === "select") {
      if (!f.options?.includes(raw)) errors[f.name] = lang === "en" ? "Invalid choice" : "اختيار غير صالح";
    } else {
      if (f.min != null && raw.length < f.min) errors[f.name] = lang === "en" ? `At least ${f.min} characters` : `على الأقل ${f.min} حرفاً`;
      else if (f.max != null && raw.length > f.max) errors[f.name] = lang === "en" ? `At most ${f.max} characters` : `الحد الأقصى ${f.max} حرفاً`;
    }
    clean[f.name] = raw;
  }
  return { errors, clean, ok: Object.keys(errors).length === 0 };
}
