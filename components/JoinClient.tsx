"use client";
import { Gamepad2, Terminal, Network, Link2, LifeBuoy, ChevronDown } from "lucide-react";
import { CopyButton } from "./CopyButton";
import { StatusBadge } from "./ServerStatus";
import { DiscordIcon, DiscordLink } from "./DiscordLink";
import { useT } from "./Providers";

export type JoinInfo = { serverName: string; cfxUrl: string; f8: string; direct: string; ip: string; ticket: string; invite: string };

export function JoinClient({ j }: { j: JoinInfo }) {
  const { tr } = useT();
  const methods = [
    { i: Link2, t: tr("1) رابط Cfx.re (الأسهل)", "1) Cfx.re link (easiest)"), d: tr("اضغط زر Connect ليفتح FiveM ويتصل بالسيرفر مباشرة.", "Press Connect to open FiveM and join directly."), code: j.cfxUrl, copy: tr("نسخ الرابط", "Copy link") },
    { i: Terminal, t: tr("2) أمر F8", "2) F8 command"), d: tr("افتح FiveM، اضغط F8 داخل القائمة الرئيسية، والصق الأمر.", "Open FiveM, press F8 in the main menu and paste the command."), code: j.f8, copy: tr("نسخ أمر F8", "Copy F8 command") },
    { i: Network, t: tr("3) الاتصال المباشر بالمنفذ", "3) Direct connect with port"), d: tr("استخدمه إذا لم يعمل الأمر السابق أو كان المنفذ مخصصاً.", "Use if the previous one fails or a custom port is needed."), code: j.direct, copy: tr("نسخ الأمر", "Copy command") },
  ];
  const faqs = [
    { q: tr("FiveM لا يفتح عند الضغط على Connect", "FiveM doesn't open when I press Connect"), a: tr("تأكد من تثبيت FiveM وتشغيله مرة واحدة على الأقل، ثم جرّب نسخ أمر F8 يدوياً.", "Make sure FiveM is installed and has been launched once, then try the F8 command manually.") },
    { q: tr("الأمر لا يعمل في F8", "The F8 command doesn't work"), a: tr("اكتب الأمر بالكامل بدون مسافات زائدة، وتأكد أنك في القائمة الرئيسية لـ FiveM وليس داخل لعبة أخرى.", "Type the entire command without extra spaces and make sure you're on FiveM's main menu.") },
    { q: tr("ظهرت رسالة Server is offline / timeout", "I get 'server offline' / timeout"), a: tr("تحقق من حالة السيرفر أعلاه. إن كان OFFLINE فالسيرفر متوقف، وإن كان ONLINE فأعد تشغيل FiveM وتأكد من الجدار الناري.", "Check the status above. If OFFLINE the server is down; if ONLINE restart FiveM and check your firewall.") },
    { q: tr("أنا محظور / رسالة منع من الدخول", "I'm banned / denied entry"), a: tr("افتح تذكرة في Discord لمراجعة الحالة عبر قنوات الاستئناف الرسمية. لا نتجاوز حظر FiveM أو أنظمة الحماية.", "Open a Discord ticket to review it through official appeal channels. We do not bypass FiveM bans or anti-cheat.") },
    { q: tr("انقطاع أو بطء بالتحميل", "Stuck or slow loading"), a: tr("امسح كاش FiveM (مجلد cache) ثم أعد المحاولة، وأغلق برامج التحميل أثناء الدخول.", "Clear FiveM's cache folder and retry; close download-heavy apps while connecting.") },
  ];
  return (
    <div className="grid gap-8">
      <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
        <StatusBadge fallbackName={j.serverName} big />
        <div className="glass flex flex-col justify-center rounded-2xl p-6">
          <div className="text-xs font-bold uppercase tracking-widest text-mute">{tr("اسم السيرفر", "Server name")}</div>
          <div className="mt-1 text-xl font-black leading-snug" dir="auto">{j.serverName}</div>
          <div className="mt-1 font-display text-mute" dir="ltr">{j.ip}</div>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={j.cfxUrl} className="btn btn-primary px-7 py-3.5 text-base" target="_blank" rel="noopener noreferrer"><Gamepad2 size={20} /> Connect</a>
            <CopyButton text={j.f8} label={tr("نسخ أمر F8", "Copy F8 command")} className="btn btn-gold" />
            <CopyButton text={j.ip} label={tr("نسخ IP", "Copy IP")} className="btn btn-ghost" />
          </div>
        </div>
      </div>

      <section>
        <h2 className="mb-5 text-2xl font-black">{tr("طرق الدخول", "How to join")}</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {methods.map((m) => (
            <div key={m.t} className="card-premium flex flex-col p-6">
              <m.i className="mb-3 text-accent" size={28} />
              <h3 className="font-black">{m.t}</h3>
              <p className="mt-2 flex-1 text-sm leading-7 text-mute">{m.d}</p>
              <code className="mt-4 block overflow-x-auto rounded-xl bg-black/50 p-3 text-xs text-accent" dir="ltr">{m.code}</code>
              <CopyButton text={m.code} label={m.copy} className="btn btn-ghost btn-sm mt-3" />
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-5 flex items-center gap-2 text-2xl font-black"><LifeBuoy className="text-accent" /> {tr("حل المشاكل", "Troubleshooting")}</h2>
        <div className="grid gap-3">
          {faqs.map((f) => (
            <details key={f.q} className="card-premium group !rounded-2xl p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-bold">{f.q}<ChevronDown className="shrink-0 transition group-open:rotate-180" size={20} /></summary>
              <p className="mt-3 leading-8 text-mute">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <DiscordLink href={j.invite} className="btn btn-discord"><DiscordIcon /> {tr("انضم للديسكورد", "Join Discord")}</DiscordLink>
          <DiscordLink href={j.ticket} className="btn btn-ghost">{tr("فتح تذكرة دعم", "Open a support ticket")}</DiscordLink>
        </div>
      </section>
    </div>
  );
}
