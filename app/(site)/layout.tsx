import { getI18n } from "@/lib/i18n";
import { getSettings } from "@/lib/settings";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { tr } = await getI18n();
  const s = await getSettings();
  return (
    <>
      <Navbar siteName={s.siteName} season={s.season} logoUrl={s.logoUrl} discord={s.discordInvite} />
      <main>{children}</main>
      <Footer s={s} tr={tr} />
    </>
  );
}
