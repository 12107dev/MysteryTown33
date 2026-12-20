"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { Logo } from "@/components/Logo";

export default function Login() {
  const router = useRouter();
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setErr("");
    const f = new FormData(e.currentTarget);
    const r = await fetch("/api/auth/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ password: f.get("password") }) });
    const d = await r.json().catch(() => ({}));
    setBusy(false);
    if (!r.ok) return setErr(d.error || "فشل تسجيل الدخول");
    router.push("/admin"); router.refresh();
  }
  return (
    <div className="grid min-h-screen place-items-center bg-[radial-gradient(60%_60%_at_50%_0%,color-mix(in_srgb,var(--primary)_25%,transparent),transparent)] p-5">
      <form onSubmit={submit} className="glass w-full max-w-sm rounded-3xl p-8">
        <div className="mb-6 flex flex-col items-center gap-3 text-center"><Logo size={56} /><h1 className="text-2xl font-black">لوحة الإدارة</h1><p className="text-sm text-mute">Mystery Town RP</p></div>
        <label className="mb-5 grid gap-1.5 text-sm font-bold">كلمة المرور<input name="password" type="password" required autoComplete="current-password" dir="ltr" className="input font-normal" /></label>
        {err && <p role="alert" className="mb-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-300">{err}</p>}
        <button className="btn btn-primary w-full py-3.5" disabled={busy}><Lock size={18} /> {busy ? "جارٍ الدخول..." : "دخول"}</button>
      </form>
    </div>
  );
}
