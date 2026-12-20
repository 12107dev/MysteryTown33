import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getSession } from "@/lib/auth";
import { getSettings } from "@/lib/settings";
import { Sidebar } from "@/components/admin/Sidebar";

export const metadata: Metadata = { title: "لوحة الإدارة", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  const s = await getSettings();
  return (
    <div className="min-h-screen md:flex">
      <Sidebar name={session.name} role={session.role} siteName={s.siteName} />
      <div className="min-w-0 flex-1 p-5 md:p-8">{children}</div>
    </div>
  );
}
