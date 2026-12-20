import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getSettings } from "@/lib/settings";
import { SettingsForm } from "@/components/admin/SettingsForm";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const session = await getSession();
  if (session?.role !== "admin") redirect("/admin");
  return (
    <>
      <h1 className="mb-2 text-2xl font-black md:text-3xl">الإعدادات</h1>
      <SettingsForm initial={await getSettings()} />
    </>
  );
}
