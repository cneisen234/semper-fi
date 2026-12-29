import type { Metadata, Viewport } from "next";
import { Archivo, Nunito_Sans } from "next/font/google";
import Script from "next/script";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { COLORS } from "@/lib/colors";
import { RECAPTCHA_SITE_KEY } from "@/lib/recaptcha-client";
import { sf } from "@/lib/semper-fi";
import "./globals.css";

/** One family, two cuts: stretched wide for headlines, narrowed for the menu, buttons and labels (globals.css). */
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
const nunitoSans = Nunito_Sans({ variable: "--font-nunito-sans", subsets: ["latin"], weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(sf.siteUrl),
  title: { default: `${sf.shortName} | ${sf.town}`, template: `%s · ${sf.mark} Chimney` },
  description: "Semper Fi Chimney Service in Hillman, Michigan: chimney sweeping, inspections and hearth appliance installs by a certified chimney sweep.",
  applicationName: sf.mark,
  appleWebApp: { title: sf.mark },
  openGraph: { siteName: sf.shortName, type: "website", locale: "en_US" },
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: COLORS.lead,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${nunitoSans.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navigation />
        <main id="main" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer />
        {RECAPTCHA_SITE_KEY && <Script src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`} strategy="afterInteractive" />}
      </body>
    </html>
  );
}
