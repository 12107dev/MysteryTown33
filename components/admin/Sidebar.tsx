"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Package, Building2, Inbox, ShoppingBag, Newspaper, Users, ScrollText, Settings, UserCog, LogOut, ExternalLink } from "lucide-react";
import { Logo } from "../Logo";

const ITEMS = [
  { href: "/admin", label: "لوحة التحكم", icon: LayoutDashboard, roles: ["admin", "editor"] },
  { href: "/admin/products", label: "المنتجات", icon: Package, roles: ["admin"] },
  { href: "/admin/sectors", label: "القطاعات", icon: Building2, roles: ["admin", "editor"] },
  { href: "/admin/news", label: "الأخبار", icon: Newspaper, roles: ["admin", "editor"] },
  { href: "/admin/staff", label: "الطاقم", icon: Users, roles: ["admin", "editor"] },
  { href: "/admin/rules", label: "القوانين", icon: ScrollText, roles: ["admin", "editor"] },
  { href: "/admin/settings", label: "الإعدادات", icon: Settings, roles: ["admin"] },
];

export function Sidebar({ name, role, siteName }: { name: string; role: string; siteName: string }) {
  const path = usePathname();
  const router = useRouter();
  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }
  return (
    <aside className="border-line bg-[#0b0b0e] md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0 md:overflow-y-auto md:border-e">
      <div className="flex items-center gap-3 p-5"><Logo size={36} /><div className="leading-tight"><div className="font-display font-bold">{siteName}</div><div className="text-[11px] uppercase tracking-widest text-accent">Admin</div></div></div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:grid md:overflow-visible" aria-label="Admin">
        {ITEMS.filter((i) => i.roles.includes(role)).map((i) => {
          const on = i.href === "/admin" ? path === "/admin" : path.startsWith(i.href);
          return (
            <Link key={i.href} href={i.href} className={`flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${on ? "bg-primary/20 text-white" : "text-mute hover:bg-white/5 hover:text-white"}`}>
              <i.icon size={18} /> {i.label}
            </Link>
          );
        })}
      </nav>
      <div className="m-3 mt-4 grid gap-2 border-t border-line pt-4 text-sm">
        <div className="px-2 text-mute">{name} · <span className="text-accent">{role}</span></div>
        <Link href="/" target="_blank" className="btn btn-ghost btn-sm"><ExternalLink size={14} /> عرض الموقع</Link>
        <button onClick={logout} className="btn btn-ghost btn-sm"><LogOut size={14} /> تسجيل الخروج</button>
      </div>
    </aside>
  );
}
