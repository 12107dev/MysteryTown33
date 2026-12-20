import Link from "next/link";
import { ArrowLeft, Flame } from "lucide-react";
import type { Product } from "@/lib/types";
import { ProductArt } from "./ProductArt";
import { BuyButton } from "./BuyFlow";

export function ProductCard({ p, name, short, ticketUrl, notice, tr }: {
  p: Product; name: string; short: string; ticketUrl: string; notice: string; tr: (a: string, e: string) => string;
}) {
  const soldOut = p.status === "soldout";
  return (
    <article className="card-premium flex flex-col overflow-hidden" style={{ ["--card-accent" as string]: p.accent }}>
      <Link href={`/store/${p.slug}`} aria-label={name}><ProductArt icon={p.icon} accent={p.accent} imageUrl={p.image_url} label={name} /></Link>
      <div className="absolute start-3 top-3 flex gap-2">
        {p.limited && <span className="flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-[11px] font-black uppercase tracking-wider text-white shadow-lg"><Flame size={12} /> Limited{p.limited_note ? ` · ${p.limited_note}` : ""}</span>}
        {soldOut && <span className="rounded-full bg-black/80 px-3 py-1 text-[11px] font-black uppercase text-red-400">{tr("نفدت الكمية", "Sold out")}</span>}
      </div>
      <div className="flex flex-1 flex-col p-5 pt-2">
        <h3 className="font-display text-xl font-bold leading-snug" dir="auto">{name}</h3>
        <p className="mt-2 flex-1 text-sm leading-7 text-mute">{short}</p>
        <div className="mt-5 flex items-end justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-mute">{tr("السعر", "Price")}</div>
            <div className="font-display text-3xl font-bold text-accent" dir="ltr">${Number(p.price).toLocaleString("en-US")}</div>
          </div>
          {p.access_level && <span className="rounded-lg border border-line px-2.5 py-1 text-xs text-mute">{p.access_level}</span>}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link href={`/store/${p.slug}`} className="btn btn-ghost btn-sm">{tr("التفاصيل", "Details")} <ArrowLeft size={15} className="ltr:rotate-180" /></Link>
          <BuyButton name={name} paymentUrl={p.payment_url} ticketUrl={ticketUrl} notice={notice} soldOut={soldOut} compact />
        </div>
      </div>
    </article>
  );
}
