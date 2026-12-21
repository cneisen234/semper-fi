import type { Metadata, Viewport } from "next";
import { Archivo, Nunito_Sans } from "next/font/google";
import Script from "next/script";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { sf } from "@/lib/semper-fi";
import "./globals.css";

// Cast Iron: one family, two cuts. Archivo stretched wide and heavy for headlines,
// narrowed for nav, buttons and labels (both set with font-variation-settings).
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
// Body: the shared Kindling workhorse.
const nunitoSans = Nunito_Sans({ variable: "--font-nunito-sans", subsets: ["latin"], weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(sf.siteUrl),
  title: { default: `${sf.shortName} | ${sf.town}`, template: `%s · ${sf.mark} Chimney` },
  description: "Semper Fi Chimney Service in Hillman, Michigan: chimney sweeping, inspections and hearth appliance installs by a certified chimney sweep.",
  // Short name for home-screen shortcuts and new-tab tiles.
  applicationName: sf.mark,
  appleWebApp: { title: sf.mark },
  openGraph: { siteName: sf.shortName, type: "website", locale: "en_US" },
  // Phone numbers and addresses are already links where they should be.
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1e2a44", // dress blue
};

// reCAPTCHA v3 runs invisibly on every page once its key is set (.env.local).
// The key gets made for semperfichimney.com when the domain is hooked up (Chris, 2026-12-05).
const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${nunitoSans.variable}`}>
      <body className="flex min-h-screen flex-col">
        {/* The first thing a keyboard reaches: jump past the header to the page */}
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navigation />
        <main id="main" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer />
        {RECAPTCHA_SITE_KEY ? (
          <Script src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`} strategy="afterInteractive" />
        ) : null}
      </body>
    </html>
  );
}
