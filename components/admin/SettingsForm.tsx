"use client";
import { useState } from "react";
import { Save } from "lucide-react";
import { useToast } from "../Providers";
import { SETTINGS_FIELDS, type Settings } from "@/lib/settings-shared";

export function SettingsForm({ initial }: { initial: Settings }) {
  const toast = useToast();
  const [v, setV] = useState<Settings>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  async function save() {
    setBusy(true);
    const r = await fetch("/api/admin/settings", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(v) });
    const d = await r.json();
    setBusy(false);
    if (!r.ok) { setErrors(d.errors ?? {}); return toast(d.error || "فشل الحفظ", "error"); }
    setErrors({});
    toast("تم حفظ الإعدادات");
  }
  const Group = ({ title, keys }: { title: string; keys: (keyof Settings)[] }) => (
    <section className="rounded-2xl border border-line bg-card p-6">
      <h2 className="mb-5 text-lg font-black text-accent">{title}</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {SETTINGS_FIELDS.filter((f) => keys.includes(f.key)).map((f) => (
          <label key={f.key} className={`grid content-start gap-1.5 text-sm font-bold ${f.type === "textarea" ? "md:col-span-2" : ""}`}>
            {f.label}
            {f.type === "textarea" ? <textarea className="input font-normal" value={v[f.key]} onChange={(e) => setV({ ...v, [f.key]: e.target.value })} />
              : f.type === "color" ? <span className="flex items-center gap-3"><input type="color" className="h-11 w-16 cursor-pointer rounded-lg border border-line bg-transparent" value={v[f.key]} onChange={(e) => setV({ ...v, [f.key]: e.target.value })} /><code dir="ltr" className="text-mute">{v[f.key]}</code></span>
              : <input className="input font-normal" dir={f.type === "url" ? "ltr" : undefined} value={v[f.key]} onChange={(e) => setV({ ...v, [f.key]: e.target.value })} aria-invalid={!!errors[f.key]} />}
            {f.help && <span className="text-xs font-normal text-mute">{f.help}</span>}
            {errors[f.key] && <span className="text-xs text-primary">{errors[f.key]}</span>}
          </label>
        ))}
      </div>
    </section>
  );
  return (
    <div className="grid gap-6">
      <Group title="الهوية" keys={["siteName", "season", "tagline", "taglineEn", "logoUrl", "heroImage", "primary", "accent"]} />
      <Group title="Discord" keys={["discordInvite", "discordTicket"]} />
      <Group title="السيرفر ومعلومات الاتصال" keys={["serverName", "cfxUrl", "cfxCode", "serverHost", "serverPort", "f8Command", "directCommand", "contactEmail"]} />
      <Group title="تنبيه الشراء" keys={["purchaseNotice", "purchaseNoticeEn"]} />
      <div className="sticky bottom-4 flex justify-end"><button className="btn btn-primary px-8 py-3.5 shadow-2xl" onClick={save} disabled={busy}><Save size={18} /> {busy ? "جارٍ الحفظ..." : "حفظ الإعدادات"}</button></div>
    </div>
  );
}
