import Link from "next/link";
import { ArrowLeft, Building2, Gamepad2, Shield, Siren, Ambulance, ScrollText, Store, Users, Newspaper, Sparkles, Radio, Handshake } from "lucide-react";
import { getI18n } from "@/lib/i18n";
import { getSettings } from "@/lib/settings";
import { getNews, getProducts, getSectors } from "@/lib/queries";
import { HeroArt } from "@/components/HeroArt";
import { StatusBadge, LivePlayers } from "@/components/ServerStatus";
import { DiscordIcon, DiscordLink } from "@/components/DiscordLink";
import { ProductCard } from "@/components/ProductCard";
import { Icon } from "@/components/Icon";
import { EmptyState, SectionHead } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { tr, pick, lang } = await getI18n();
  const [s, products, sectors, news] = await Promise.all([getSettings(), getProducts(), getSectors(), getNews(3)]);
  const featured = products.filter((p) => p.featured).slice(0, 3);
  const available = sectors.filter((x) => x.status === "available").length;

  const features = [
    { i: Siren, t: tr("قطاعات أمنية حقيقية", "Real security sectors"), d: tr("شرطة، استخبارات، قوات خاصة وإسعاف بتسلسل قيادي وأنظمة مستقلة.", "Police, intelligence, special forces and EMS with their own chains of command.") },
    { i: Handshake, t: tr("رول بلاي بقصة", "Story-driven roleplay"), d: tr("كل شخصية لها قصة، وكل قرار له عواقب داخل المدينة.", "Every character has a story and every decision has consequences.") },
    { i: Shield, t: tr("إدارة ثابتة وعادلة", "Steady, fair staff"), d: tr("طاقم يتابع الشكاوى عبر التذاكر بقوانين واضحة.", "Staff handle reports via tickets under clear rules.") },
    { i: Building2, t: tr("ملكية القطاعات", "Sector ownership"), d: tr("يمكنك تملّك قطاع بهوية وقيادة وأنظمة خاصة.", "Own a sector with its own identity, leadership and systems.") },
    { i: Radio, t: tr("مجتمع نشط على Discord", "Active Discord community"), d: tr("تذاكر، فعاليات، وتقديمات منظمة في مكان واحد.", "Tickets, events and organized applications in one place.") },
    { i: Sparkles, t: tr("متجر آمن بقنوات معتمدة", "Safe store, approved channels"), d: tr("تنبيهات واضحة قبل كل عملية شراء وتسليم عبر الإدارة.", "Clear warnings before every purchase and delivery handled by staff.") },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden grain">
        {s.heroImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={s.heroImage} alt="" className="absolute inset-0 -z-20 size-full object-cover" />
        ) : (
          <div className="absolute inset-0 -z-20"><HeroArt /></div>
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-transparent to-bg" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_50%_30%,transparent,rgba(0,0,0,.45))]" />
        <div className="absolute inset-y-0 -z-10 w-1/3 overflow-hidden"><div className="absolute top-1/3 h-px w-full bg-gradient-to-r from-transparent via-white/70 to-transparent [animation:streak_6s_linear_infinite]" /></div>
        <div className="absolute inset-y-0 end-0 -z-10 w-1/3 overflow-hidden"><div className="absolute top-[58%] h-px w-full bg-gradient-to-r from-transparent via-primary to-transparent [animation:streak_8s_2s_linear_infinite]" /></div>

        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 pb-16 pt-32 lg:grid-cols-[1.4fr_.6fr] lg:items-end">
          <div>
            <div className="rise inline-flex items-center gap-2 rounded-full border border-accent/40 bg-black/40 px-4 py-1.5 font-display text-sm font-bold uppercase tracking-[.3em] text-accent backdrop-blur">
              <span className="size-1.5 rounded-full bg-accent" /> {s.season}
            </div>
            <h1 className="rise font-display mt-5 text-start text-6xl font-bold uppercase leading-[.95] [animation-delay:.1s] sm:text-7xl md:text-8xl">
              <span className="text-gradient">Mystery</span><br /><span className="text-primary drop-shadow-[0_0_40px_var(--primary)]">Town</span> <span className="text-gradient">RP</span>
            </h1>
            <p className="rise mt-6 max-w-xl text-lg leading-8 text-white/80 [animation-delay:.25s] md:text-xl">{tr(s.tagline, s.taglineEn)}</p>
            <div className="rise mt-9 flex flex-wrap gap-3 [animation-delay:.4s]">
              <Link href="/join" className="btn btn-primary px-7 py-3.5 text-base"><Gamepad2 size={20} /> {tr("دخول المدينة", "Enter the city")}</Link>
              <DiscordLink href={s.discordInvite} className="btn btn-discord px-7 py-3.5 text-base"><DiscordIcon size={20} /> Discord</DiscordLink>
              <Link href="/store" className="btn btn-ghost px-7 py-3.5 text-base"><Store size={20} /> {tr("المتجر", "Store")}</Link>
            </div>
          </div>
          <div className="rise [animation-delay:.55s]"><StatusBadge fallbackName={s.serverName} /></div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative z-10 -mt-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 md:grid-cols-4">
          {[
            { v: <LivePlayers />, l: tr("لاعبون متصلون الآن", "Players online now"), i: Users },
            { v: available, l: tr("قطاعات متاحة", "Sectors available"), i: Building2 },
            { v: sectors.length, l: tr("إجمالي القطاعات", "Total sectors"), i: Shield },
            { v: products.length, l: tr("منتجات في المتجر", "Store products"), i: Store },
          ].map((x, i) => (
            <div key={i} className="glass reveal flex items-center gap-4 rounded-2xl bg-black/60 p-5" style={{ transitionDelay: `${i * 80}ms` }}>
              <x.i className="text-accent" size={30} strokeWidth={1.5} />
              <div><div className="font-display text-3xl font-bold leading-none">{x.v}</div><div className="mt-1 text-xs text-mute">{x.l}</div></div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-5 pt-24">
        <SectionHead eyebrow={tr("لماذا نحن", "Why us")} title={tr("مميزات المدينة", "City features")} sub={tr("تجربة رول بلاي مصممة لتبدو كمدينة حقيقية حية.", "A roleplay experience built to feel like a living city.")} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <div key={i} className="card-premium reveal p-6" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-primary/15 text-primary"><f.i size={24} /></div>
              <h3 className="text-lg font-black">{f.t}</h3>
              <p className="mt-2 text-sm leading-7 text-mute">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="mx-auto max-w-7xl px-5 pt-24">
        <SectionHead eyebrow={tr("المتجر", "Store")} title={tr("المنتجات المميزة", "Featured products")}
          action={<Link href="/store" className="btn btn-ghost btn-sm">{tr("كل المنتجات", "All products")} <ArrowLeft size={15} className="ltr:rotate-180" /></Link>} />
        {featured.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => <div key={p.id} className="reveal"><ProductCard p={p} name={pick(p, "name")} short={pick(p, "short_desc")} ticketUrl={s.discordTicket} notice={tr(s.purchaseNotice, s.purchaseNoticeEn)} tr={tr} /></div>)}
          </div>
        ) : <EmptyState title={tr("لا توجد منتجات مميزة بعد", "No featured products yet")} />}
      </section>

      {/* SECTORS */}
      <section className="mx-auto max-w-7xl px-5 pt-24">
        <SectionHead eyebrow={tr("القطاعات", "Sectors")} title={tr("القطاعات المتاحة", "Available sectors")}
          action={<Link href="/sectors" className="btn btn-ghost btn-sm">{tr("عرض الكل", "View all")} <ArrowLeft size={15} className="ltr:rotate-180" /></Link>} />
        {sectors.length ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {sectors.slice(0, 10).map((x) => (
              <Link key={x.id} href={`/sectors#${x.slug}`} className="card-premium reveal group flex flex-col items-center gap-2 p-5 text-center" style={{ ["--card-accent" as string]: x.accent }}>
                <Icon name={x.icon} size={30} className={x.status === "sold" ? "text-mute" : "text-primary transition group-hover:scale-110"} />
                <div className="font-display text-lg font-bold" dir="ltr">{x.code}</div>
                <div className={`text-[11px] font-bold uppercase tracking-wider ${x.status === "sold" ? "text-red-400" : "text-emerald-400"}`}>{x.status === "sold" ? "Sold" : tr("متاح", "Available")}</div>
              </Link>
            ))}
          </div>
        ) : <EmptyState title={tr("لا توجد قطاعات", "No sectors")} />}
      </section>

      {/* NEWS */}
      <section className="mx-auto max-w-7xl px-5 pt-24">
        <SectionHead eyebrow={tr("الإعلانات", "Announcements")} title={tr("أحدث الإعلانات", "Latest announcements")} />
        {news.length ? (
          <div className="grid gap-5 md:grid-cols-3">
            {news.map((n) => (
              <article key={n.id} className="card-premium reveal p-6">
                <div className="mb-3 flex items-center gap-2 text-xs text-mute">
                  <Newspaper size={15} className="text-accent" />
                  {n.tag && <span className="rounded-md bg-white/5 px-2 py-0.5 font-bold text-accent">{n.tag}</span>}
                  <time>{new Date(n.created_at).toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB")}</time>
                </div>
                <h3 className="text-lg font-black leading-snug">{pick(n, "title")}</h3>
                <p className="mt-2 line-clamp-4 text-sm leading-7 text-mute">{pick(n, "body")}</p>
              </article>
            ))}
          </div>
        ) : <EmptyState title={tr("لا توجد إعلانات حالياً", "No announcements yet")} sub={tr("تابعنا على Discord لآخر الأخبار.", "Follow Discord for the latest news.")} />}
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 pt-24">
        <div className="glass relative overflow-hidden rounded-3xl p-10 text-center md:p-16 grain">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_50%_120%,color-mix(in_srgb,var(--primary)_45%,transparent),transparent)]" />
          <ScrollText className="mx-auto mb-4 text-accent" size={36} strokeWidth={1.4} />
          <h2 className="text-3xl font-black md:text-5xl">{tr("جاهز لبدء قصتك؟", "Ready to start your story?")}</h2>
          <p className="mx-auto mt-3 max-w-xl text-mute">{tr("اقرأ القوانين، قدّم على الوظيفة التي تناسبك، وادخل المدينة.", "Read the rules, apply for the role that suits you, and enter the city.")}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/join" className="btn btn-primary px-7 py-3.5"><Gamepad2 size={20} /> {tr("دخول المدينة", "Join the city")}</Link>
            <Link href="/apply" className="btn btn-ghost px-7 py-3.5">{tr("التقديمات", "Applications")}</Link>
            <Link href="/rules" className="btn btn-ghost px-7 py-3.5">{tr("القوانين", "Rules")}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
