import { readFileSync, writeFileSync, renameSync } from "node:fs";
import path from "node:path";

const dir = () => path.join(process.cwd(), "data");
export function readJson<T>(name: string, fallback: T): T {
  try { return JSON.parse(readFileSync(path.join(dir(), name + ".json"), "utf8")) as T; } catch { return fallback; }
}
/** Atomic write. Throws if the filesystem is read-only (e.g. Vercel). */
export function writeJson(name: string, data: unknown) {
  const f = path.join(dir(), name + ".json");
  const tmp = f + ".tmp";
  writeFileSync(tmp, JSON.stringify(data, null, 2) + "\n");
  renameSync(tmp, f);
}
export const READONLY_MSG = "تعذّر الحفظ: نظام الملفات للقراءة فقط (مثل Vercel). شغّل اللوحة على جهازك ثم ارفع ملفات data إلى GitHub.";
