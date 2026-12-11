import { SALON_INFO, SERVICE_CATEGORIES } from "@/data/salonData";

const RAW_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://thepoonamsalon.shop";

export const SITE_URL = RAW_SITE_URL.replace(/\/+$/, "");

export const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${SALON_INFO.name} — ${SALON_INFO.tagline} in Zadeshwar, Bharuch`,
};

export const LOCAL_SEO_KEYWORDS = [
  "The Poonam Hair Salon",
  "Best Salon in Bharuch",
  "Hair Salon in Bharuch",
  "Professional Salon in Bharuch",
  "Salon in Zadeshwar",
  "Hair Cut in Bharuch",
  "Hair Spa in Bharuch",
  "Facial in Bharuch",
  "Hair Treatment in Bharuch",
  "Salon in Zadeshwar Bharuch",
  "Hair Color & Highlights Bharuch",
  "Lotus Facial Bharuch",
  "Organic Facial Bharuch",
];

/**
 * Generates consistent page-level metadata (canonical, Open Graph, Twitter, keywords)
 * while preserving the existing Next.js Metadata API conventions.
 */
export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path = "/",
  keywords = [],
  ogImageAlt = DEFAULT_OG_IMAGE.alt,
  robots,
}) {
  const fullTitle =
    absoluteTitle || (title ? `${title} | ${SALON_INFO.name}` : SALON_INFO.name);

  return {
    ...(absoluteTitle ? { title: { absolute: absoluteTitle } } : { title }),
    description,
    keywords: Array.from(new Set([...LOCAL_SEO_KEYWORDS, ...keywords])),
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      type: "website",
      locale: "en_IN",
      siteName: SALON_INFO.name,
      images: [
        {
          ...DEFAULT_OG_IMAGE,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
    ...(robots ? { robots } : {}),
  };
}

/**
 * Builds valid Schema.org JSON-LD graph for Organization, WebSite, and
 * HairSalon / BeautySalon / LocalBusiness using only verified salon information.
 */
export function buildSiteJsonLd() {
  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const salonId = `${SITE_URL}/#salon`;

  const postalAddress = {
    "@type": "PostalAddress",
    streetAddress: "G-39, Rang Complex INOX, Zadeshwar",
    addressLocality: "Bharuch",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: SALON_INFO.name,
        url: SITE_URL,
        telephone: "+918849674173",
        logo: `${SITE_URL}/images/poonam-logo.svg`,
        slogan: SALON_INFO.tagline,
        address: postalAddress,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: SALON_INFO.name,
        description:
          "Official website of The Poonam Hair Salon in Zadeshwar, Bharuch — Hair Cut & Styling, Hair Massage & Spa, Hair Treatments, Hair Color & Highlights, Cleanup, Lotus Facial, and Organic Facial.",
        publisher: {
          "@id": organizationId,
        },
        inLanguage: "en-IN",
      },
      {
        "@type": ["HairSalon", "BeautySalon", "LocalBusiness"],
        "@id": salonId,
        name: SALON_INFO.name,
        description:
          "The Poonam Hair Salon — Bharuch No.01 Professional Salon at G-39, Rang Complex INOX, Zadeshwar, Bharuch. Offering hair cutting, styling, hair spa, hair treatments, hair color, cleanups, Lotus facials, and organic facials.",
        slogan: SALON_INFO.tagline,
        url: SITE_URL,
        telephone: "+918849674173",
        image: [
          `${SITE_URL}/images/hero-salon.jpg`,
          `${SITE_URL}/images/about-salon.jpg`,
        ],
        logo: `${SITE_URL}/images/poonam-logo.svg`,
        address: postalAddress,
        areaServed: [
          {
            "@type": "Place",
            name: "Zadeshwar, Bharuch, Gujarat, India",
          },
          {
            "@type": "City",
            name: "Bharuch",
          },
        ],
        currenciesAccepted: "INR",
        parentOrganization: {
          "@id": organizationId,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${SALON_INFO.name} Service Menu`,
          itemListElement: SERVICE_CATEGORIES.map((category) => ({
            "@type": "OfferCatalog",
            name: category.title,
            itemListElement: category.services.map((service) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: service.name,
                category: category.title,
                provider: {
                  "@id": salonId,
                },
                areaServed: "Bharuch, Gujarat, India",
              },
            })),
          })),
        },
      },
    ],
  };
}

/**
 * Builds valid Schema.org BreadcrumbList JSON-LD for public pages.
 */
export function buildBreadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}
