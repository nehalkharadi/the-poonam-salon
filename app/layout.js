import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import { SALON_INFO } from "@/data/salonData";
import {
  DEFAULT_OG_IMAGE,
  LOCAL_SEO_KEYWORDS,
  SITE_URL,
  buildSiteJsonLd,
} from "@/lib/seo";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SALON_INFO.name} | Professional Hair Salon in Bharuch`,
    template: `%s | ${SALON_INFO.name}`,
  },
  description:
    "The Poonam Hair Salon — Bharuch No.01 Professional Salon at G-39, Rang Complex INOX, Zadeshwar, Bharuch. Hair cutting, styling, hair spa, hair treatments, hair color, cleanups, and facials.",
  keywords: LOCAL_SEO_KEYWORDS,
  applicationName: SALON_INFO.name,
  category: "Beauty & Hair Salon",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/icon.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: `${SALON_INFO.name} | Professional Hair Salon in Bharuch`,
    description:
      "Discover Your Beauty, Define Your Style at The Poonam Hair Salon in Zadeshwar, Bharuch — hair cuts, hair spa, hair treatments, color, cleanups, and facials.",
    url: "/",
    type: "website",
    locale: "en_IN",
    siteName: SALON_INFO.name,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SALON_INFO.name} | Professional Hair Salon in Bharuch`,
    description: `${SALON_INFO.tagline} — ${SALON_INFO.address}`,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function RootLayout({ children }) {
  const jsonLd = buildSiteJsonLd();

  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col overflow-x-clip bg-[#F6F5FD] text-[#2A0E3C]">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsAppButton />
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
