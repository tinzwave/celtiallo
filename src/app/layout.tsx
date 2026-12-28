import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Intro } from "@/components/intro";
import { RevealObserver } from "@/components/reveal-observer";
import { WhatsAppFloat } from "@/components/whatsapp";
import { site } from "@/lib/site";

// Headings in a round geometric face, body in Inter, after the client's reference site.
// Kept in the project (both SIL Open Font Licence) so builds never depend on Google Fonts.
const outfit = localFont({ src: "../fonts/outfit-latin.woff2", weight: "100 900", variable: "--font-outfit" });
const inter = localFont({ src: "../fonts/inter-latin.woff2", weight: "100 900", variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Celtiallo | Smart homes and estates in Abuja", template: "%s | Celtiallo" },
  description: "Celtiallo develops smart homes and estates across Abuja, in Asokoro, Maitama, Apo Dutse, Guzape, Gaduwa, Kuje, Yelwa Karu, Wasa and Apo Gude. Land banking and mortgage options.",
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "en_NG",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Pool terrace at dusk, designed by Celtiallo" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#101218" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: site.legalName,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  foundingDate: "2010",
  image: `${site.url}/images/og.jpg`,
  address: { "@type": "PostalAddress", streetAddress: "C28 Iyemi Plaza, Gudu District", addressLocality: "Abuja", addressCountry: "NG" },
  sameAs: site.socials.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={`${outfit.variable} ${inter.variable}`} data-scroll-behavior="smooth">
      <body className="font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-plaster focus:p-4">Skip to content</a>
        <Intro />
        <RevealObserver />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
