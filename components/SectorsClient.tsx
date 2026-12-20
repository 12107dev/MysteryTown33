"use client";
import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Info, Search, ShoppingCart } from "lucide-react";
import { Icon } from "./Icon";
import { Modal } from "./Modal";
import { EmptyState } from "./ui";
import { DiscordIcon, DiscordLink } from "./DiscordLink";
import { useT, useToast } from "./Providers";
import { copyText } from "./CopyButton";

export type SectorView = { id: number; slug: string; code: string; name: string; desc: string; icon: string; accent: string; status: "available" | "sold" };

export function SectorsClient({ sectors, features, price, productSlug, ticketUrl }: {
  sectors: SectorView[]; features: string[]; price: number; productSlug: string; ticketUrl: string;
}) {
  const { tr } = useT();
  const toast = useToast();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | "available" | "sold">("all");
  const [details, setDetails] = useState<SectorView | null>(null);
  const [order, setOrder] = useState<SectorView | null>(null);
  const msg = (o: SectorView) => tr(`أرغب بشراء القطاع: ${o.name}\nاسمي: \nمعرف Discord: `, `I want to buy the sector: ${o.name}\nMy name: \nDiscord: `);

  const list = sectors.filter((s) => (filter === "all" || s.status === filter) && (s.name + s.code).toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search size={18} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-mute" />
          <input className="input ps-11" placeholder={tr("ابحث عن قطاع...", "Search sectors...")} value={q} onChange={(e) => setQ(e.target.value)} aria-label="search" />
        </div>
        {(["all", "available", "sold"] as const).map((k) => (
          <button key={k} onClick={() => setFilter(k)} className={`btn btn-sm ${filter === k ? "btn-primary" : "btn-ghost"}`}>
            {k === "all" ? tr("الكل", "All") : k === "available" ? tr("متاح", "Available") : tr("مباع", "Sold")}
          </button>
        ))}
      </div>

      {list.length === 0 ? <EmptyState title={tr("لا توجد قطاعات مطابقة", "No matching sectors")} /> : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((s) => {
            const sold = s.status === "sold";
            return (
              <article id={s.slug} key={s.id} className={`card-premium flex flex-col p-5 ${sold ? "opacity-70" : ""}`} style={{ ["--card-accent" as string]: s.accent }}>
                <div className="mb-4 flex items-start justify-between">
                  <div className="grid size-14 place-items-center rounded-2xl border border-line bg-black/30" style={{ color: s.accent }}><Icon name={s.icon} size={28} /></div>
                  <span className={`rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-wider ${sold ? "bg-red-500/15 text-red-400" : "bg-emerald-500/15 text-emerald-400"}`}>{sold ? "Sold" : tr("متاح", "Available")}</span>
                </div>
                <h3 className="font-display text-lg font-bold leading-snug" dir="auto">{s.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-7 text-mute">{s.desc}</p>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <button className="btn btn-ghost btn-sm" onClick={() => setDetails(s)}><Info size={15} /> {tr("التفاصيل", "Details")}</button>
                  <button className="btn btn-primary btn-sm" disabled={sold} onClick={() => setOrder(s)}><ShoppingCart size={15} /> {sold ? tr("مباع", "Sold") : tr("طلب شراء", "Request")}</button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Modal open={!!details} onClose={() => setDetails(null)} title={details?.name} wide>
        {details && (
          <>
            <p className="mb-5 leading-8 text-white/80">{details.desc}</p>
            <h4 className="mb-3 font-black text-accent">{tr("ما يحصل عليه المشتري", "What the buyer gets")}</h4>
            <ul className="mb-6 grid gap-2.5 sm:grid-cols-2">{features.map((f, i) => <li key={i} className="flex items-start gap-2 text-sm"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-accent" />{f}</li>)}</ul>
            <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
              <span className="text-sm text-mute">{tr("سعر منتج القطاعات:", "Sectors product price:")} <b className="font-display text-xl text-accent">${price}</b></span>
              <Link href={`/store/${productSlug}`} className="btn btn-ghost btn-sm">{tr("صفحة المنتج", "Product page")}</Link>
              {details.status === "available" && <button className="btn btn-primary btn-sm ms-auto" onClick={() => { setOrder(details); setDetails(null); }}>{tr("طلب شراء القطاع", "Request this sector")}</button>}
            </div>
          </>
        )}
      </Modal>

      <Modal open={!!order} onClose={() => setOrder(null)} title={order ? tr("طلب شراء: ", "Purchase request: ") + order.name : ""}>
        {order && (
          <div className="grid gap-4">
            <ol className="grid list-decimal gap-2 ps-5 text-sm leading-7 text-white/80">
              <li>{tr("أكمل الدفع من صفحة المنتج عبر PayPal الرسمي.", "Pay on the product page via the official PayPal link.")}</li>
              <li>{tr("افتح تذكرة في Discord والصق رسالة الطلب أدناه مع إثبات الدفع.", "Open a Discord ticket and paste the request below with proof of payment.")}</li>
              <li>{tr("تتحقق الإدارة من توفر القطاع وتسلّمه لك.", "Staff verify availability and deliver the sector.")}</li>
            </ol>
            <pre className="whitespace-pre-wrap rounded-xl bg-black/50 p-3 text-sm" dir="auto">{msg(order)}</pre>
            <div className="flex flex-wrap gap-3">
              <button className="btn btn-gold" onClick={async () => (await copyText(msg(order))) ? toast(tr("تم نسخ الرسالة", "Message copied")) : toast(tr("تعذّر النسخ", "Copy failed"), "error")}>{tr("نسخ رسالة الطلب", "Copy request")}</button>
              <Link href={`/store/${productSlug}`} className="btn btn-primary">{tr("إلى صفحة الدفع", "Go to payment page")}</Link>
              <DiscordLink href={ticketUrl} className="btn btn-discord"><DiscordIcon /> {tr("فتح تذكرة", "Open ticket")}</DiscordLink>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
