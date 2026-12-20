"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Languages, Gamepad2 } from "lucide-react";
import { Logo } from "./Logo";
import { DiscordIcon, DiscordLink } from "./DiscordLink";
import { useT } from "./Providers";

export function Navbar({ siteName, season, logoUrl, discord }: { siteName: string; season: string; logoUrl: string; discord: string }) {
  const path = usePathname();
  const router = useRouter();
  const { lang, tr } = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  const links = [
    { href: "/", label: tr("الرئيسية", "Home") },
    { href: "/store", label: tr("المتجر", "Store") },
    { href: "/sectors", label: tr("القطاعات", "Sectors") },
    { href: "/rules", label: tr("القوانين", "Rules") },
    { href: "/staff", label: tr("الطاقم الإداري", "Staff") },
    { href: "/apply", label: tr("التقديمات", "Applications") },
  ];
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));

  function toggleLang() {
    document.cookie = `lang=${lang === "ar" ? "en" : "ar"}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  }

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "border-b border-line bg-black/75 backdrop-blur-xl" : "bg-gradient-to-b from-black/70 to-transparent"}`}>
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center gap-4 px-5" aria-label="Main">
        <Link href="/" className="flex items-center gap-3" aria-label={siteName}>
          <Logo logoUrl={logoUrl} size={42} />
          <span className="leading-tight">
            <span className="font-display block text-lg font-bold tracking-wide">{siteName}</span>
            <span className="block text-[11px] font-bold uppercase tracking-[.25em] text-accent">{season}</span>
          </span>
        </Link>

        <ul className="mx-auto hidden items-center gap-1 xl:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={`relative rounded-lg px-3 py-2 text-sm font-semibold transition hover:text-white ${active(l.href) ? "text-white" : "text-mute"}`}>
                {l.label}
                {active(l.href) && <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded bg-primary" />}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ms-auto flex items-center gap-2 xl:ms-0">
          <DiscordLink href={discord} className="btn btn-ghost btn-sm hidden md:inline-flex"><DiscordIcon size={16} /> Discord</DiscordLink>
          <button onClick={toggleLang} className="btn btn-ghost btn-sm" aria-label="Switch language"><Languages size={16} />{lang === "ar" ? "EN" : "عربي"}</button>
          <Link href="/join" className="btn btn-primary btn-sm hidden sm:inline-flex"><Gamepad2 size={16} /> {tr("دخول المدينة", "Join the city")}</Link>
          <button className="btn btn-ghost btn-sm xl:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </nav>

      {open && (
        <div className="pop border-t border-line bg-black/90 px-5 pb-6 pt-3 xl:hidden">
          <ul className="grid gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={`block rounded-xl px-4 py-3 font-bold ${active(l.href) ? "bg-primary/20 text-white" : "text-mute"}`}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <DiscordLink href={discord} className="btn btn-discord"><DiscordIcon /> Discord</DiscordLink>
            <Link href="/join" className="btn btn-primary"><Gamepad2 size={18} /> {tr("دخول المدينة", "Join")}</Link>
          </div>
        </div>
      )}
    </header>
  );
}
