import Link from "next/link";
import { Package, Building2, Newspaper, Users, ScrollText, CheckCircle2 } from "lucide-react";
import { readJson } from "@/lib/store";

export const dynamic = "force-dynamic";
type A = { status?: string }[];

export default async function Dashboard() {
  const products = readJson<A>("products", []), sectors = readJson<A>("sectors", []);
  const cards = [
    { l: "المنتجات", v: products.length, i: Package, h: "/admin/products" },
    { l: "قطاعات متاحة", v: sectors.filter((s) => s.status === "available").length, i: Building2, h: "/admin/sectors" },
    { l: "قطاعات مباعة", v: sectors.filter((s) => s.status === "sold").length, i: CheckCircle2, h: "/admin/sectors" },
    { l: "الأخبار", v: readJson<A>("news", []).length, i: Newspaper, h: "/admin/news" },
    { l: "أعضاء الطاقم", v: readJson<A>("staff", []).length, i: Users, h: "/admin/staff" },
    { l: "القوانين", v: readJson<A>("rules", []).length, i: ScrollText, h: "/admin/rules" },
  ];
  return (
    <>
      <h1 className="mb-6 text-2xl font-black md:text-3xl">لوحة التحكم</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.l} href={c.h} className="card-premium flex items-center gap-4 p-5">
            <span className="grid size-12 place-items-center rounded-xl bg-primary/15 text-primary"><c.i size={22} /></span>
            <span><span className="font-display block text-3xl font-bold leading-none">{c.v}</span><span className="text-xs text-mute">{c.l}</span></span>
          </Link>
        ))}
      </div>
      <p className="mt-8 rounded-xl bg-amber-500/10 p-4 text-sm leading-7 text-amber-100">تُحفظ التعديلات مباشرة في ملفات مجلد <code>data/</code>. لنشرها على الإنترنت ارفع التغييرات إلى GitHub (على Vercel تتحدّث الواجهة العامة بعد إعادة النشر).</p>
    </>
  );
}
