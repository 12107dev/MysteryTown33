import { SETTINGS_FIELDS } from "@/lib/settings-shared";
import { getSettings } from "@/lib/settings";
import { isSafeUrl } from "@/lib/crud";
import { writeJson, READONLY_MSG } from "@/lib/store";
import { fail, json, requireSession } from "@/lib/http";

export async function GET(req: Request) {
  const s = await requireSession(req);
  if (s instanceof Response) return s;
  return json({ ok: true, settings: await getSettings() });
}

export async function PUT(req: Request) {
  const s = await requireSession(req);
  if (s instanceof Response) return s;
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Invalid JSON");
  const next: Record<string, string> = { ...(await getSettings()) };
  const errors: Record<string, string> = {};
  for (const f of SETTINGS_FIELDS) {
    if (!(f.key in body)) continue;
    const v = String(body[f.key] ?? "").trim();
    if (v.length > 2000) errors[f.key] = "طويل جداً";
    else if (f.type === "color" && !/^#[0-9a-fA-F]{6}$/.test(v)) errors[f.key] = "لون غير صالح";
    else if (f.type === "url" && !isSafeUrl(v)) errors[f.key] = "رابط غير صالح";
    else if (f.key === "serverPort" && !/^\d{1,5}$/.test(v)) errors[f.key] = "منفذ غير صالح";
    else next[f.key] = v;
  }
  if (Object.keys(errors).length) return json({ ok: false, error: "Validation failed", errors }, 422);
  try { writeJson("settings", next); } catch { return fail(READONLY_MSG, 503); }
  return json({ ok: true, settings: next });
}
