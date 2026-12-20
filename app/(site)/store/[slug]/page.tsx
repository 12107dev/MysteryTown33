import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, ClipboardList, Clock, Flame, Gift, KeyRound, ScrollText, ShieldAlert } from "lucide-react";
import { getI18n } from "@/lib/i18n";
import { getSettings } from "@/lib/settings";
import { getProduct } from "@/lib/queries";
import { ProductArt } from "@/components/ProductArt";
import { BuyButton } from "@/components/BuyFlow";
import { DiscordIcon, DiscordLink } from "@/components/DiscordLink";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await getProduct((await params).slug);
  return { title: p ? p.name : "Product" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [p, s, { tr, pick }] = await Promise.all([getProduct(slug), getSettings(), getI18n()]);
  if (!p) notFound();
  const name = pick(p, "name");
  const notice = tr(s.purchaseNotice, s.purchaseNoticeEn);
  const List = ({ items, icon: I = CheckCircle2 }: { items: string[]; icon?: typeof CheckCircle2 }) => (
    <ul className="grid gap-3 sm:grid-cols-2">{items.map((x, i) => <li key={i} className="flex items-start gap-3 text-sm leading-7"><I className="mt-1 shrink-0 text-accent" size={18} /><span>{x}</span></li>)}</ul>
  );
  const info = [
    { i: KeyRound, l: tr("مستوى الصلاحيات", "Privilege level"), v: p.access_level },
    { i: Clock, l: tr("مدة الملكية", "Duration"), v: p.duration },
  ].filter((x) => x.v);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-10 pt-28">
      <Link href="/store" className="mb-6 inline-flex items-center gap-2 text-sm text-mute transition hover:text-white"><ArrowRight size={16} className="ltr:rotate-180" /> {tr("العودة للمتجر", "Back to store")}</Link>
      <div className="grid gap-8 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <div className="card-premium overflow-hidden" style={{ ["--card-accent" as string]: p.accent }}>
            <ProductArt icon={p.icon} accent={p.accent} imageUrl={p.image_url} label={name} tall />
          </div>
          <div className="mt-8 grid gap-8">
            <section><h2 className="mb-3 text-xl font-black">{tr("الوصف", "Description")}</h2><p className="leading-8 text-white/80">{pick(p, "description")}</p></section>
            {p.features.length > 0 && <section><h2 className="mb-4 flex items-center gap-2 text-xl font-black"><Gift className="text-accent" size={22} /> {tr("المميزات", "Features")}</h2><List items={p.features} /></section>}
            {p.perks.length > 0 && (
              <section>
                <h2 className="mb-4 flex items-center gap-2 text-xl font-black"><KeyRound className="text-accent" size={22} /> {tr("امتيازات الرتبة", "Rank privileges")}</h2>
                <List items={p.perks} />
                <p className="mt-4 text-xs leading-6 text-mute">{tr("الامتيازات الفعلية تحددها إدارة المدينة. لا تُمنح صلاحيات تقنية حساسة تلقائياً بمجرد الدفع.", "Actual privileges are set by city management. No sensitive technical access is granted automatically on payment.")}</p>
              </section>
            )}
            <section><h2 className="mb-4 flex items-center gap-2 text-xl font-black"><ClipboardList className="text-accent" size={22} /> {tr("طريقة الاستلام وتعليمات الشراء", "Delivery & how to buy")}</h2><p className="leading-8 text-white/80">{p.delivery}</p></section>
            {p.terms.length > 0 && <section><h2 className="mb-4 flex items-center gap-2 text-xl font-black"><ScrollText className="text-accent" size={22} /> {tr("شروط الشراء", "Purchase terms")}</h2><ul className="grid gap-2.5 text-sm leading-7 text-white/75">{p.terms.map((t, i) => <li key={i} className="flex gap-3"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />{t}</li>)}</ul></section>}
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card-premium p-6" style={{ ["--card-accent" as string]: p.accent }}>
            <div className="flex flex-wrap gap-2">
              {p.limited && <span className="flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-[11px] font-black uppercase text-white"><Flame size={12} /> Limited{p.limited_note ? ` · ${p.limited_note}` : ""}</span>}
              {p.status === "soldout" && <span className="rounded-full bg-black px-3 py-1 text-[11px] font-black uppercase text-red-400">{tr("نفدت الكمية", "Sold out")}</span>}
            </div>
            <h1 className="font-display mt-3 text-3xl font-bold leading-tight" dir="auto">{name}</h1>
            <div className="mt-4 font-display text-5xl font-bold text-accent" dir="ltr">${Number(p.price).toLocaleString("en-US")}</div>
            <dl className="mt-5 grid gap-3 border-t border-line pt-5 text-sm">
              {info.map((x) => <div key={x.l} className="flex items-start gap-3"><x.i size={18} className="mt-0.5 text-mute" /><div><dt className="text-xs text-mute">{x.l}</dt><dd className="font-bold">{x.v}</dd></div></div>)}
            </dl>
            <div className="mt-6 grid gap-3">
              <BuyButton name={name} paymentUrl={p.payment_url} ticketUrl={s.discordTicket} notice={notice} soldOut={p.status === "soldout"} className="btn btn-primary w-full py-3.5 text-base" />
              <DiscordLink href={s.discordTicket} className="btn btn-discord w-full"><DiscordIcon /> {tr("فتح تذكرة Discord", "Open a Discord ticket")}</DiscordLink>
              {p.category === "sectors" && <Link href="/sectors" className="btn btn-ghost w-full">{tr("اختر القطاع وأرسل طلب شراء", "Pick a sector & request purchase")}</Link>}
            </div>
            {!p.payment_url && <p className="mt-4 text-xs leading-6 text-mute">{tr("لا يوجد رابط دفع مباشر لهذا المنتج حالياً. التقديم يتم عبر تذكرة Discord.", "There is no direct payment link for this product right now. Apply via a Discord ticket.")}</p>}
            <div className="mt-5 flex gap-2 rounded-xl bg-amber-500/10 p-3 text-xs leading-6 text-amber-100"><ShieldAlert size={16} className="mt-1 shrink-0 text-amber-400" /> {notice}</div>
          </div>
        </aside>
      </div>
    </div>
  );
}
