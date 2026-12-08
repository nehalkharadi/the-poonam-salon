import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import { SALON_INFO } from "@/data/salonData";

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

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://thepoonamsalon.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SALON_INFO.name} | ${SALON_INFO.tagline}`,
    template: `%s | ${SALON_INFO.name}`,
  },
  description:
    "THE POONAM SALON — Bharuch No.01 Professional Salon at G-39, Rang Complex INOX, Zadeshwar, Bharuch, Gujarat, India. Hair Cut & Styling, Hair Massage & Spa, Hair Treatments, and Hair Color & Highlights.",
  keywords: [
    "THE POONAM SALON",
    "Bharuch No.01 Professional Salon",
    "salon in Zadeshwar Bharuch",
    "Hair Cut and Styling Bharuch",
    "Hair Massage and Spa Bharuch",
    "Hair Treatments Bharuch",
    "Hair Color and Highlights Bharuch",
  ],
  openGraph: {
    title: `${SALON_INFO.name} | ${SALON_INFO.tagline}`,
    description:
      "Discover Your Beauty, Define Your Style. Visit THE POONAM SALON at G-39, Rang Complex INOX, Zadeshwar, Bharuch.",
    type: "website",
    locale: "en_IN",
    siteName: SALON_INFO.name,
  },
  twitter: {
    card: "summary_large_image",
    title: SALON_INFO.name,
    description: `${SALON_INFO.tagline} — ${SALON_INFO.address}`,
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: SALON_INFO.name,
    description: SALON_INFO.tagline,
    address: {
      "@type": "PostalAddress",
      streetAddress: "G-39, Rang Complex INOX, Zadeshwar",
      addressLocality: "Bharuch",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col overflow-x-clip bg-[#F6F5FD] text-[#2A0E3C]">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
