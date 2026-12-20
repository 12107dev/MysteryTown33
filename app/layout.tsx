import type { Metadata, Viewport } from "next";
import { Cairo, Rajdhani } from "next/font/google";
import "./globals.css";
import { getI18n } from "@/lib/i18n";
import { getSettings } from "@/lib/settings";
import { Providers } from "@/components/Providers";
import { Effects } from "@/components/Effects";

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", display: "swap", weight: ["400", "600", "700", "900"] });
const display = Rajdhani({ subsets: ["latin"], variable: "--font-display", display: "swap", weight: ["500", "700"] });

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    title: { default: `${s.siteName} | ${s.season}`, template: `%s | ${s.siteName}` },
    description: s.tagline,
    metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
    openGraph: { title: `${s.siteName} — ${s.season}`, description: s.tagline, type: "website" },
  };
}
export const viewport: Viewport = { themeColor: "#09090b" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { lang, dir } = await getI18n();
  const s = await getSettings();
  const safeColor = (c: string, d: string) => (/^#[0-9a-f]{3,8}$/i.test(c) ? c : d);
  return (
    <html lang={lang} dir={dir} className={`${cairo.variable} ${display.variable}`} style={{ "--primary": safeColor(s.primary, "#d6213a"), "--accent": safeColor(s.accent, "#d4a24c") } as React.CSSProperties}>
      <body>
        <Providers lang={lang}>
          {children}
          <Effects />
        </Providers>
      </body>
    </html>
  );
}
