"use client";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Icon } from "./Icon";
import { FORMS, validateForm } from "@/lib/forms";
import { useT, useToast } from "./Providers";
import { copyText } from "./CopyButton";
import { DiscordIcon, DiscordLink } from "./DiscordLink";

export function ApplyClient({ ticketUrl }: { ticketUrl: string }) {
  const { tr, lang } = useT();
  const toast = useToast();
  const [type, setType] = useState(FORMS[0].type);
  const [errors, setErrors] = useState<Record<string, string>>({});
    const [summary, setSummary] = useState("");
  const def = FORMS.find((f) => f.type === type)!;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data: Record<string, string> = {};
    def.fields.forEach((f) => (data[f.name] = String(fd.get(f.name) ?? "")));
    const v = validateForm(def, data, lang);
    setErrors(v.errors);
    if (!v.ok) {
      toast(tr("يرجى تصحيح الحقول المظللة", "Please fix the highlighted fields"), "error");
      document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    const lines = [`📋 ${lang === "en" ? def.titleEn : def.title}`, ...def.fields.map((f) => `${lang === "en" ? f.labelEn : f.label}: ${v.clean[f.name] ?? "-"}`)];
    const text = lines.join("\n");
    setSummary(text);
    if (await copyText(text)) toast(tr("تم نسخ طلبك. الصقه في تذكرة Discord", "Application copied. Paste it in a Discord ticket"));
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      <div className="grid content-start gap-3" role="tablist">
        {FORMS.map((f) => (
          <button key={f.type} role="tab" aria-selected={type === f.type} onClick={() => { setType(f.type); setErrors({}); setSummary(""); }}
            className={`card-premium flex items-center gap-4 !rounded-2xl p-4 text-start ${type === f.type ? "!border-primary/70 bg-primary/10" : ""}`}>
            <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${type === f.type ? "bg-primary text-white" : "bg-white/5 text-accent"}`}><Icon name={f.icon} size={24} /></span>
            <span><span className="block font-black">{lang === "en" ? f.titleEn : f.title}</span><span className="text-xs text-mute">{lang === "en" ? f.descEn : f.desc}</span></span>
          </button>
        ))}
      </div>

      <div className="glass rounded-3xl p-6 md:p-8">
        {summary ? (
          <div className="py-4">
            <CheckCircle2 className="mx-auto mb-4 text-emerald-400" size={52} />
            <h3 className="text-center text-2xl font-black">{tr("طلبك جاهز للإرسال", "Your application is ready")}</h3>
            <p className="mt-2 text-center text-mute">{tr("تم نسخه تلقائياً. افتح تذكرة في Discord والصقه فيها وستراجعه الإدارة.", "It was copied automatically. Open a Discord ticket and paste it there for staff review.")}</p>
            <pre className="mt-5 max-h-60 overflow-auto whitespace-pre-wrap rounded-xl bg-black/50 p-4 text-sm leading-7">{summary}</pre>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button className="btn btn-gold" onClick={async () => (await copyText(summary)) && toast(tr("تم النسخ", "Copied"))}>{tr("نسخ مرة أخرى", "Copy again")}</button>
              <DiscordLink href={ticketUrl} className="btn btn-discord"><DiscordIcon /> {tr("فتح تذكرة Discord", "Open Discord ticket")}</DiscordLink>
              <button className="btn btn-ghost" onClick={() => setSummary("")}>{tr("تعديل", "Edit")}</button>
            </div>
          </div>
        ) : (
          <form key={type} onSubmit={submit} noValidate className="grid gap-5">
            <h2 className="text-2xl font-black">{lang === "en" ? def.titleEn : def.title}</h2>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            {def.fields.map((f) => {
              const label = lang === "en" ? f.labelEn : f.label;
              const err = errors[f.name];
              return (
                <label key={f.name} className="grid gap-1.5 text-sm font-bold">
                  <span>{label}{f.required && <span className="text-primary"> *</span>}</span>
                  {f.kind === "textarea" ? <textarea name={f.name} className="input" maxLength={f.max} aria-invalid={!!err} />
                    : f.kind === "select" ? <select name={f.name} className="input" aria-invalid={!!err} defaultValue=""><option value="" disabled>{tr("اختر...", "Choose...")}</option>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
                    : <input name={f.name} type={f.kind === "number" ? "number" : "text"} min={f.min} max={f.max} maxLength={f.kind === "text" ? f.max : undefined} className="input" aria-invalid={!!err} dir={f.name === "discord" ? "ltr" : undefined} />}
                  {err && <span className="text-xs font-semibold text-primary">{err}</span>}
                </label>
              );
            })}
            <button className="btn btn-primary mt-2 py-3.5">{tr("تجهيز الطلب", "Prepare application")}</button>
          </form>
        )}
      </div>
    </div>
  );
}
