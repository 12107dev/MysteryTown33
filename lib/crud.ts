import { readJson, writeJson } from "./store";
import type { Resource } from "./resources";

const COLOR = /^#[0-9a-fA-F]{6}$/;
export const isSafeUrl = (v: string) => v === "" || /^https?:\/\/[^\s]+$/i.test(v) || /^\/[^\s/][^\s]*$/.test(v);

export function slugify(s: string) {
  const base = s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return base || "item-" + Math.random().toString(36).slice(2, 7);
}

/** Validate + coerce an input body against the resource's field whitelist. Unknown keys are ignored. */
export function coerce(res: Resource, body: Record<string, unknown>, partial: boolean) {
  const out: Record<string, unknown> = {};
  const errors: Record<string, string> = {};
  for (const f of res.fields) {
    if (f.readOnly) continue;
    if (!(f.name in body)) {
      if (!partial && f.required) errors[f.name] = "مطلوب";
      continue;
    }
    const raw = body[f.name];
    const err = (m: string) => (errors[f.name] = m);
    switch (f.type) {
      case "bool": out[f.name] = raw === true || raw === "true"; break;
      case "number": {
        const n = Number(raw);
        if (raw === "" || raw === null || !Number.isFinite(n)) { if (f.required) err("رقم مطلوب"); else out[f.name] = 0; }
        else if (n < 0 || n > 1_000_000) err("قيمة غير صالحة");
        else out[f.name] = n;
        break;
      }
      case "lines": {
        const arr = Array.isArray(raw) ? raw : String(raw ?? "").split("\n");
        out[f.name] = arr.map((x) => String(x).trim()).filter(Boolean).slice(0, 50);
        break;
      }
      case "color": {
        const v = String(raw ?? "");
        if (!COLOR.test(v)) err("لون غير صالح (#rrggbb)"); else out[f.name] = v;
        break;
      }
      case "url": {
        const v = String(raw ?? "").trim();
        if (!isSafeUrl(v)) err("رابط غير صالح (يجب أن يبدأ بـ https:// أو /)"); else out[f.name] = v;
        break;
      }
      case "select": {
        const v = String(raw ?? "");
        if (!f.options?.some((o) => o.value === v)) err("اختيار غير صالح"); else out[f.name] = v;
        break;
      }
      default: {
        const v = String(raw ?? "").trim();
        if (f.required && !v) err("مطلوب");
        else if (v.length > (f.max ?? (f.type === "textarea" ? 8000 : 300))) err("طويل جداً");
        else out[f.name] = v;
      }
    }
  }
  return { out, errors };
}


type Row = Record<string, unknown> & { id: number };
export const listRows = async (res: Resource): Promise<Row[]> => {
  const rows = readJson<Row[]>(res.key, []);
  const [col, dir] = res.order.split(/[ ,]/);
  return [...rows].sort((a, b) => (res.order.includes("created_at") ? +new Date(String(b.created_at)) - +new Date(String(a.created_at)) : Number(a[col] ?? 0) - Number(b[col] ?? 0) || a.id - b.id));
};

export async function insertRow(res: Resource, data: Record<string, unknown>) {
  const rows = readJson<Row[]>(res.key, []);
  const defaults: Record<string, unknown> = {};
  for (const f of res.fields) if (!f.readOnly) defaults[f.name] = f.type === "lines" ? [] : f.type === "bool" ? false : f.type === "number" ? 0 : "";
  const row: Row = { id: Math.max(0, ...rows.map((r) => r.id)) + 1, ...defaults, ...data } as Row;
  if (res.slugFrom) {
    let slug = slugify(String(data[res.slugFrom] ?? "")); const base = slug; let i = 2;
    while (rows.some((r) => r.slug === slug)) slug = base + "-" + i++;
    row.slug = slug;
  }
  if (res.key === "news") row.created_at = new Date().toISOString();
  if (res.key === "products") Object.assign(row, { image_url: "", ...row });
  writeJson(res.key, [...rows, row]);
  return row;
}

export async function updateRow(res: Resource, id: number, data: Record<string, unknown>) {
  const rows = readJson<Row[]>(res.key, []);
  const i = rows.findIndex((r) => r.id === id);
  if (i < 0) return null;
  rows[i] = { ...rows[i], ...data };
  writeJson(res.key, rows);
  return rows[i];
}

export async function deleteRow(res: Resource, id: number) {
  writeJson(res.key, readJson<Row[]>(res.key, []).filter((r) => r.id !== id));
}
