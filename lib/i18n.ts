import { cookies } from "next/headers";

export type Lang = "ar" | "en";

export async function getLang(): Promise<Lang> {
  const v = (await cookies()).get("lang")?.value;
  return v === "en" ? "en" : "ar";
}

export async function getI18n() {
  const lang = await getLang();
  const tr = (ar: string, en: string) => (lang === "en" ? en : ar);
  /** Pick the English column when viewing in English and it is filled in; else fall back to Arabic. */
  const pick = <T extends Record<string, unknown>>(row: T, key: string): string => {
    const ar = String(row[key] ?? "");
    if (lang !== "en") return ar;
    const en = String(row[key + "_en"] ?? "");
    return en || ar;
  };
  return { lang, dir: lang === "ar" ? ("rtl" as const) : ("ltr" as const), tr, pick };
}
