import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n";
import { getSettings } from "@/lib/settings";
import { getProducts } from "@/lib/queries";
import { PageHero, EmptyState } from "@/components/ui";
import { ProductCard } from "@/components/ProductCard";
import { Crown, Building2, Scale, ShieldAlert } from "lucide-react";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "المتجر" };

export default async function Store() {
  const { tr, pick } = await getI18n();
  const [s, products] = await Promise.all([getSettings(), getProducts()]);
  const groups = [
    { key: "ranks", icon: Crown, title: tr("رتب الملكية والإدارة", "Ownership & staff ranks"), sub: tr("رتب مميزة بامتيازات تحددها إدارة المدينة.", "Premium ranks with privileges defined by city management.") },
    { key: "sectors", icon: Building2, title: tr("القطاعات", "Sectors"), sub: tr("تملّك قطاعاً بهوية وقيادة وأنظمة خاصة.", "Own a sector with its own identity, leadership and systems.") },
    { key: "services", icon: Scale, title: tr("الخدمات الخاصة", "Special services"), sub: tr("خدمات مراجعة وإجراءات إدارية.", "Review services and administrative procedures.") },
  ] as const;
  const notice = tr(s.purchaseNotice, s.purchaseNoticeEn);

  return (
    <>
      <PageHero eyebrow={tr("المتجر الرسمي", "Official store")} title={tr("متجر Mystery Town", "Mystery Town Store")} sub={tr("جميع المشتريات تتم عبر روابط PayPal الرسمية وتذاكر Discord، ويتم التسليم يدوياً من الإدارة.", "All purchases go through the official PayPal links and Discord tickets; staff deliver manually.")} />
      <div className="mx-auto max-w-7xl px-5 py-12">
        <div className="mb-12 flex gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm leading-7 text-amber-100">
          <ShieldAlert className="mt-1 shrink-0 text-amber-400" size={22} /> <p>{notice}</p>
        </div>
        {products.length === 0 && <EmptyState title={tr("المتجر فارغ حالياً", "The store is empty")} sub={tr("لم تتم إضافة منتجات بعد.", "No products have been added yet.")} />}
        {groups.map((g) => {
          const list = products.filter((p) => p.category === g.key);
          if (!list.length) return null;
          return (
            <section key={g.key} id={g.key} className="mb-16">
              <div className="mb-6 flex items-center gap-4">
                <div className="grid size-12 place-items-center rounded-2xl bg-accent/15 text-accent"><g.icon size={24} /></div>
                <div><h2 className="text-2xl font-black md:text-3xl">{g.title}</h2><p className="text-sm text-mute">{g.sub}</p></div>
                <div className="rule-line ms-4 hidden flex-1 md:block" />
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((p) => <ProductCard key={p.id} p={p} name={pick(p, "name")} short={pick(p, "short_desc")} ticketUrl={s.discordTicket} notice={notice} tr={tr} />)}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
