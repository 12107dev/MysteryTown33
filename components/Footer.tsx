import Link from "next/link";
import { Logo } from "./Logo";
import { DiscordIcon, DiscordLink } from "./DiscordLink";
import type { Settings } from "@/lib/settings-shared";

export function Footer({ s, tr }: { s: Settings; tr: (a: string, e: string) => string }) {
  const cols = [
    { h: tr("الموقع", "Site"), items: [["/", tr("الرئيسية", "Home")], ["/store", tr("المتجر", "Store")], ["/sectors", tr("القطاعات", "Sectors")], ["/rules", tr("القوانين", "Rules")]] },
    { h: tr("المجتمع", "Community"), items: [["/staff", tr("الطاقم الإداري", "Staff")], ["/apply", tr("التقديمات", "Applications")], ["/join", tr("دخول المدينة", "Join the city")]] },
  ];
  return (
    <footer className="relative mt-24 border-t border-line bg-[#070709]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3"><Logo logoUrl={s.logoUrl} size={44} /><div><div className="font-display text-xl font-bold">{s.siteName}</div><div className="text-xs font-bold uppercase tracking-[.25em] text-accent">{s.season}</div></div></div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-mute">{tr(s.tagline, s.taglineEn)}</p>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <div className="mb-4 text-sm font-black uppercase tracking-widest text-accent">{c.h}</div>
            <ul className="grid gap-2.5 text-sm text-mute">{c.items.map(([h, l]) => <li key={h}><Link href={h} className="transition hover:text-white">{l}</Link></li>)}</ul>
          </div>
        ))}
        <div>
          <div className="mb-4 text-sm font-black uppercase tracking-widest text-accent">Discord</div>
          <DiscordLink href={s.discordInvite} className="btn btn-discord"><DiscordIcon /> {tr("انضم للديسكورد", "Join Discord")}</DiscordLink>
          <DiscordLink href={s.discordTicket} className="btn btn-ghost mt-3">{tr("فتح تذكرة", "Open a ticket")}</DiscordLink>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-mute">
        © {new Date().getFullYear()} {s.siteName}. {tr("جميع الحقوق محفوظة. مجتمع رول بلاي غير تابع لـ Rockstar Games أو Take-Two أو Cfx.re.", "All rights reserved. A roleplay community not affiliated with Rockstar Games, Take-Two or Cfx.re.")}
      </div>
    </footer>
  );
}
