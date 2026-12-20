"use client";
import { useMemo, useState } from "react";
import { Check, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { Modal } from "../Modal";
import { useToast } from "../Providers";
import { ICON_NAMES, Icon } from "../Icon";
import type { FieldDef } from "@/lib/resources";

type Row = Record<string, unknown> & { id: number };

const badge = (v: string) =>
  ({ new: "bg-sky-500/15 text-sky-300", reviewing: "bg-amber-500/15 text-amber-300", accepted: "bg-emerald-500/15 text-emerald-300", rejected: "bg-red-500/15 text-red-300",
     completed: "bg-emerald-500/15 text-emerald-300", cancelled: "bg-zinc-500/20 text-zinc-300", active: "bg-emerald-500/15 text-emerald-300", soldout: "bg-red-500/15 text-red-300",
     hidden: "bg-zinc-500/20 text-zinc-300", available: "bg-emerald-500/15 text-emerald-300", sold: "bg-red-500/15 text-red-300" } as Record<string, string>)[v] ?? "bg-white/10 text-white";

function toForm(fields: FieldDef[], row?: Row) {
  const f: Record<string, unknown> = {};
  for (const d of fields) {
    const v = row?.[d.name];
    if (d.type === "lines") f[d.name] = Array.isArray(v) ? (v as string[]).join("\n") : "";
    else if (d.type === "bool") f[d.name] = row ? !!v : d.name === "published";
    else if (d.type === "color") f[d.name] = (v as string) || "#d6213a";
    else if (d.type === "select") f[d.name] = (v as string) ?? d.options?.[0]?.value ?? "";
    else if (d.type === "icon") f[d.name] = (v as string) || "Shield";
    else if (d.type === "number") f[d.name] = v ?? 0;
    else f[d.name] = v ?? "";
  }
  return f;
}

export function ResourceManager({ resKey, singular, fields, initial, canCreate, canDelete }: {
  resKey: string; singular: string; fields: FieldDef[]; initial: Row[]; canCreate: boolean; canDelete: boolean;
}) {
  const toast = useToast();
  const [rows, setRows] = useState<Row[]>(initial);
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<Row | "new" | null>(null);
  const [form, setForm] = useState<Record<string, unknown>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [del, setDel] = useState<Row | null>(null);

  const listFields = fields.filter((f) => f.list);
  const label = (f: FieldDef, v: unknown) => f.options?.find((o) => o.value === v)?.label ?? String(v ?? "");
  const shown = useMemo(() => rows.filter((r) => JSON.stringify(r).toLowerCase().includes(q.toLowerCase())), [rows, q]);

  function open(r: Row | "new") {
    setEditing(r);
    setForm(toForm(fields, r === "new" ? undefined : r));
    setErrors({});
  }

  async function api(method: string, url: string, body?: unknown) {
    const r = await fetch(url, { method, headers: { "content-type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
    return { ok: r.ok, d: await r.json().catch(() => ({ ok: false, error: "Bad response" })) };
  }

  async function save() {
    setBusy(true);
    const payload: Record<string, unknown> = {};
    fields.filter((f) => !f.readOnly).forEach((f) => (payload[f.name] = form[f.name]));
    const isNew = editing === "new";
    const { ok, d } = await api(isNew ? "POST" : "PATCH", `/api/admin/${resKey}${isNew ? "" : "/" + (editing as Row).id}`, payload);
    setBusy(false);
    if (!ok) { setErrors(d.errors ?? {}); toast(d.error || "فشل الحفظ", "error"); return; }
    setRows((rs) => (isNew ? [...rs, d.row] : rs.map((x) => (x.id === d.row.id ? d.row : x))));
    toast(isNew ? "تمت الإضافة" : "تم الحفظ");
    setEditing(null);
  }

  async function quickStatus(r: Row, name: string, value: string) {
    const { ok, d } = await api("PATCH", `/api/admin/${resKey}/${r.id}`, { [name]: value });
    if (!ok) return toast(d.error || "فشل التحديث", "error");
    setRows((rs) => rs.map((x) => (x.id === r.id ? d.row : x)));
    toast("تم تحديث الحالة");
  }

  async function remove() {
    if (!del) return;
    const { ok, d } = await api("DELETE", `/api/admin/${resKey}/${del.id}`);
    if (!ok) toast(d.error || "فشل الحذف", "error");
    else { setRows((rs) => rs.filter((x) => x.id !== del.id)); toast("تم الحذف"); }
    setDel(null);
  }

  const set = (n: string, v: unknown) => setForm((f) => ({ ...f, [n]: v }));
  const appData = editing && editing !== "new" && resKey === "applications" ? (editing.data as Record<string, string>) : null;

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[200px] flex-1">
          <Search size={17} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-mute" />
          <input className="input ps-10" placeholder="بحث..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        {canCreate && <button className="btn btn-primary" onClick={() => open("new")}><Plus size={18} /> إضافة {singular}</button>}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-line bg-card">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="border-b border-line text-xs text-mute">
            <tr><th className="p-3 text-start">#</th>{listFields.map((f) => <th key={f.name} className="p-3 text-start">{f.label}</th>)}<th className="p-3" /></tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.id} className="border-b border-line/60 last:border-0 hover:bg-white/[.03]">
                <td className="p-3 text-mute">{r.id}</td>
                {listFields.map((f) => (
                  <td key={f.name} className="max-w-[260px] truncate p-3">
                    {f.type === "select" && !f.readOnly && f.name === "status" ? (
                      <select className={`rounded-lg border-0 px-2 py-1 text-xs font-bold ${badge(String(r[f.name]))}`} value={String(r[f.name])} onChange={(e) => quickStatus(r, f.name, e.target.value)}>
                        {f.options!.map((o) => <option key={o.value} value={o.value} className="bg-card text-white">{o.label}</option>)}
                      </select>
                    ) : f.type === "select" ? label(f, r[f.name])
                      : f.type === "bool" ? (r[f.name] ? <Check size={16} className="text-emerald-400" /> : <X size={16} className="text-mute" />)
                      : f.type === "number" ? Number(r[f.name]).toLocaleString("en-US") : String(r[f.name] ?? "")}
                  </td>
                ))}
                <td className="whitespace-nowrap p-3 text-end">
                  <button className="btn btn-ghost btn-sm" onClick={() => open(r)}><Pencil size={14} /> {canCreate || fields.some((f) => !f.readOnly) ? "تعديل" : "عرض"}</button>
                  {canDelete && <button className="btn btn-ghost btn-sm ms-2 text-red-400" onClick={() => setDel(r)} aria-label="delete"><Trash2 size={14} /></button>}
                </td>
              </tr>
            ))}
            {shown.length === 0 && <tr><td colSpan={listFields.length + 2} className="p-10 text-center text-mute">لا توجد بيانات</td></tr>}
          </tbody>
        </table>
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing === "new" ? `إضافة ${singular}` : `تعديل ${singular}`} wide>
        <div className="grid gap-4 sm:grid-cols-2">
          {appData && (
            <div className="rounded-xl border border-line bg-black/30 p-4 sm:col-span-2">
              <div className="mb-2 text-xs font-bold text-accent">إجابات المتقدم</div>
              <dl className="grid gap-2 text-sm">{Object.entries(appData).map(([k, v]) => <div key={k}><dt className="text-xs text-mute">{k}</dt><dd className="whitespace-pre-wrap">{String(v)}</dd></div>)}</dl>
            </div>
          )}
          {fields.map((f) => (
            <label key={f.name} className={`grid content-start gap-1.5 text-sm font-bold ${f.half ? "" : "sm:col-span-2"}`}>
              {f.type !== "bool" && <span>{f.label}{f.required && <span className="text-primary"> *</span>}</span>}
              {f.readOnly ? <div className="input !bg-white/5 font-normal opacity-80 whitespace-pre-wrap">{String(form[f.name] ?? "") || "—"}</div>
                : f.type === "textarea" || f.type === "lines" ? <textarea className="input font-normal" value={String(form[f.name] ?? "")} onChange={(e) => set(f.name, e.target.value)} aria-invalid={!!errors[f.name]} />
                : f.type === "select" ? <select className="input font-normal" value={String(form[f.name])} onChange={(e) => set(f.name, e.target.value)}>{f.options!.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
                : f.type === "bool" ? <span className="flex items-center gap-3"><input type="checkbox" className="size-4 accent-[var(--accent)]" checked={!!form[f.name]} onChange={(e) => set(f.name, e.target.checked)} />{f.label}</span>
                : f.type === "color" ? <span className="flex items-center gap-3"><input type="color" className="h-11 w-16 cursor-pointer rounded-lg border border-line bg-transparent" value={String(form[f.name])} onChange={(e) => set(f.name, e.target.value)} /><code dir="ltr" className="text-mute">{String(form[f.name])}</code></span>
                : f.type === "icon" ? <span className="flex items-center gap-3"><select className="input font-normal" value={String(form[f.name])} onChange={(e) => set(f.name, e.target.value)}>{ICON_NAMES.map((n) => <option key={n}>{n}</option>)}</select><Icon name={String(form[f.name])} size={28} className="shrink-0 text-accent" /></span>
                : <input className="input font-normal" type={f.type === "number" ? "number" : f.type === "password" ? "password" : "text"} step={f.type === "number" ? "any" : undefined} autoComplete={f.type === "password" ? "new-password" : undefined}
                    dir={f.type === "url" || f.name === "email" ? "ltr" : undefined} value={String(form[f.name] ?? "")} onChange={(e) => set(f.name, e.target.value)} aria-invalid={!!errors[f.name]} />}
              {f.help && <span className="text-xs font-normal text-mute">{f.help}</span>}
              {errors[f.name] && <span className="text-xs text-primary">{errors[f.name]}</span>}
            </label>
          ))}
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <button className="btn btn-ghost" onClick={() => setEditing(null)}>إغلاق</button>
          {fields.some((f) => !f.readOnly) && <button className="btn btn-primary" onClick={save} disabled={busy}>{busy ? "جارٍ الحفظ..." : "حفظ"}</button>}
        </div>
      </Modal>

      <Modal open={!!del} onClose={() => setDel(null)} title="تأكيد الحذف">
        <p className="mb-6 text-mute">هل تريد حذف هذا العنصر نهائياً؟ لا يمكن التراجع.</p>
        <div className="flex justify-end gap-3"><button className="btn btn-ghost" onClick={() => setDel(null)}>إلغاء</button><button className="btn btn-primary" onClick={remove}>حذف</button></div>
      </Modal>
    </>
  );
}
