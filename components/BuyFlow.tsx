"use client";
import { useState } from "react";
import { ExternalLink, ShieldAlert, Ticket } from "lucide-react";
import { Modal } from "./Modal";
import { DiscordLink, DiscordIcon } from "./DiscordLink";
import { useT } from "./Providers";

/**
 * Buy button: shows the "official channels only" warning BEFORE sending anyone to PayPal.
 * No payment is processed on this site; PayPal links are the ones configured by the admin.
 */
export function BuyButton({
  name, paymentUrl, ticketUrl, notice, soldOut, className = "btn btn-primary", compact,
}: { name: string; paymentUrl: string; ticketUrl: string; notice: string; soldOut?: boolean; className?: string; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const [ack, setAck] = useState(false);
  const { tr } = useT();
  if (soldOut)
    return <button className={className + " btn-sm"} disabled>{tr("نفدت الكمية", "Sold out")}</button>;

  if (!paymentUrl)
    return (
      <DiscordLink href={ticketUrl} className={className.replace("btn-primary", "btn-gold") + (compact ? " btn-sm" : "")}>
        <Ticket size={16} /> {tr("فتح تذكرة للتقديم", "Open a ticket")}
      </DiscordLink>
    );

  return (
    <>
      <button className={className + (compact ? " btn-sm" : "")} onClick={() => { setAck(false); setOpen(true); }}>
        {tr("شراء", "Buy")}
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title={tr("قبل المتابعة إلى PayPal", "Before you continue to PayPal")}>
        <div className="mb-4 flex gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm leading-7 text-amber-100">
          <ShieldAlert className="mt-1 shrink-0 text-amber-400" size={22} />
          <p>{notice}</p>
        </div>
        <p className="mb-4 text-sm text-mute">{tr("المنتج:", "Product:")} <b className="text-ink">{name}</b></p>
        <label className="mb-5 flex cursor-pointer items-start gap-3 text-sm">
          <input type="checkbox" checked={ack} onChange={(e) => setAck(e.target.checked)} className="mt-1 size-4 accent-[var(--accent)]" />
          <span>{tr("فهمت أن الشراء يتم عبر القنوات المعتمدة فقط وسأفتح تذكرة بعد الدفع.", "I understand purchases are valid via approved channels only and I will open a ticket after paying.")}</span>
        </label>
        <div className="flex flex-wrap gap-3">
          <a
            href={ack ? paymentUrl : undefined}
            aria-disabled={!ack}
            target="_blank" rel="noopener noreferrer"
            onClick={(e) => { if (!ack) e.preventDefault(); else setTimeout(() => setOpen(false), 300); }}
            className={`btn btn-gold flex-1 ${ack ? "" : "pointer-events-none opacity-40"}`}
          >
            <ExternalLink size={18} /> {tr("المتابعة إلى PayPal", "Continue to PayPal")}
          </a>
          <DiscordLink href={ticketUrl} className="btn btn-discord"><DiscordIcon /> {tr("فتح تذكرة", "Open ticket")}</DiscordLink>
        </div>
      </Modal>
    </>
  );
}
