/**
 * Central brand and service catalog data for The Poonam Hair Salon.
 * Only confirmed brand details, categories, services, and prices are stored here.
 */

export const SALON_INFO = {
  name: "The Poonam Hair Salon",
  tagline: "Bharuch No.01 Professional Salon",
  address: "G-39, Rang Complex INOX, Zadeshwar, Bharuch, Gujarat, India.",
  phoneDisplay: "+91 884 967 4173",
  phoneHref: "tel:+918849674173",
  whatsappNumber: "918849674173",
  whatsappUrl: "https://wa.me/918849674173",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=G-39+Rang+Complex+INOX+Zadeshwar+Bharuch+Gujarat+India",
};

export const SERVICE_CATEGORIES = [
  {
    id: "hair-cut-styling",
    title: "Hair Cut & Styling",
    shortDesc:
      "Clean haircuts, wash & blow-dry, curls, and ironing styled to suit your face shape and daily look.",
    image: "/images/service-haircut.jpg",
    imageAlt: "Hair cut and blow-dry styling at The Poonam Hair Salon in Zadeshwar, Bharuch",
    services: [
      {
        id: "hair-cut",
        name: "Hair Cut",
        price: "₹500",
        isStarting: false,
      },
      {
        id: "advance-hair-cut",
        name: "Advance Hair Cut",
        price: "₹500",
        isStarting: false,
      },
      {
        id: "hair-cut-with-wash",
        name: "Hair Cut with Wash",
        price: "₹700",
        isStarting: false,
      },
      {
        id: "only-hair-wash-styling-blow-dry",
        name: "Only Hair Wash, Styling & Blow Dry",
        price: "₹300",
        isStarting: false,
      },
      {
        id: "temporary-curls",
        name: "Temporary Curls",
        price: "₹700",
        isStarting: true,
      },
      {
        id: "temporary-ironing",
        name: "Temporary Ironing",
        price: "₹500",
        isStarting: true,
      },
    ],
  },
  {
    id: "hair-massage-spa",
    title: "Hair Massage & Spa",
    shortDesc:
      "Relaxing oil massages and hair spa sessions that nourish your scalp and leave your hair soft and smooth.",
    image: "/images/service-massage.jpg",
    imageAlt: "Hair massage and hair spa care room at The Poonam Hair Salon in Bharuch",
    services: [
      {
        id: "basic-oil-massage",
        name: "Basic Oil Massage",
        price: "₹700",
        isStarting: false,
      },
      {
        id: "advance-oil-massage",
        name: "Advance Oil Massage (with extra add-ons)",
        price: "₹1,000 – ₹1,200",
        isStarting: false,
      },
      {
        id: "normal-hair-spa",
        name: "Normal Hair Spa",
        price: "₹1,000",
        isStarting: false,
      },
      {
        id: "advance-hair-spa",
        name: "Advance Hair Spa",
        price: "₹1,500",
        isStarting: false,
      },
    ],
  },
  {
    id: "hair-treatments",
    title: "Hair Treatments",
    shortDesc:
      "Hair fall care, protein, keratin, and straightening treatments to improve hair strength, shine, and smoothness.",
    image: "/images/service-treatments.jpg",
    imageAlt: "Smooth, glossy hair after a keratin and protein hair treatment at The Poonam Hair Salon in Bharuch",
    services: [
      {
        id: "dandruff-hair-fall-treatment",
        name: "Dandruff (D) & Hair Fall Treatment",
        price: "₹1,500",
        isStarting: true,
      },
      {
        id: "protein-treatment",
        name: "Protein Treatment",
        price: "₹3,000",
        isStarting: false,
      },
      {
        id: "keratin-treatment",
        name: "Keratin Treatment",
        price: "₹3,000",
        isStarting: true,
      },
      {
        id: "hair-straightening",
        name: "Hair Straightening",
        price: "₹5,000",
        isStarting: true,
      },
      {
        id: "hair-treatment",
        name: "Hair Treatment",
        price: "₹5,000",
        isStarting: true,
      },
    ],
  },
  {
    id: "hair-color-highlights",
    title: "Hair Color & Highlights",
    shortDesc:
      "Root touch-ups, global hair color, highlights, and balayage shades applied with care for even, rich color.",
    image: "/images/service-color.jpg",
    imageAlt: "Hair color, global shades, and balayage highlights at The Poonam Hair Salon in Zadeshwar, Bharuch",
    services: [
      {
        id: "root-touch-up",
        name: "Root Touch-Up",
        price: "₹1,000",
        isStarting: true,
      },
      {
        id: "highlights",
        name: "Highlights",
        price: "₹2,000",
        isStarting: true,
      },
      {
        id: "hair-color",
        name: "Hair Color",
        price: "₹2,500",
        isStarting: true,
      },
      {
        id: "global-color",
        name: "Global Color",
        price: "₹2,500",
        isStarting: true,
      },
      {
        id: "highlights-balayage",
        name: "Highlights – Balayage",
        price: "₹6,000",
        isStarting: false,
      },
    ],
  },
  {
    id: "cleanup",
    title: "CLEANUP",
    shortDesc:
      "Skin cleanups to remove dirt, tan, and dullness while keeping your skin fresh, clean, and glowing.",
    image: "/images/service-cleanup.jpg",
    imageAlt: "Facial and skin cleanup setup at The Poonam Hair Salon in Zadeshwar, Bharuch",
    services: [
      {
        id: "cleanup-lotus",
        name: "Lotus",
        duration: "40 min",
        price: "₹700",
        isStarting: false,
      },
      {
        id: "cleanup-whitening",
        name: "Whitening",
        duration: "45 min",
        price: "₹500",
        isStarting: false,
      },
      {
        id: "cleanup-anti-aging",
        name: "Anti aging",
        duration: "50 min",
        price: "₹800",
        isStarting: false,
      },
      {
        id: "cleanup-organic",
        name: "Organic cleanup",
        duration: "55 min",
        price: "₹1,000",
        isStarting: false,
      },
      {
        id: "cleanup-tan-remove-dtan",
        name: "Tan remove D-tan cleanup",
        duration: "50 min",
        price: "₹1,100",
        isStarting: false,
      },
    ],
  },
  {
    id: "lotus-facial",
    title: "LOTUS FACIAL",
    shortDesc:
      "Lotus facial treatments suited for dry, oily, or combination skin to improve glow, hydration, and skin tone.",
    image: "/images/service-lotus-facial.jpg",
    imageAlt: "Lotus facial treatment room at The Poonam Hair Salon in Bharuch",
    services: [
      {
        id: "lotus-hydravital-facial",
        name: "Hydravital Facial (dry skin)",
        duration: "60 min",
        price: "₹1,100",
        isStarting: false,
      },
      {
        id: "lotus-puravital",
        name: "Puravital (oily to combination)",
        duration: "60 min",
        price: "₹1,100",
        isStarting: false,
      },
      {
        id: "lotus-glow-derma-facial",
        name: "Glow derma Facial",
        duration: "90 min",
        price: "₹1,800",
        isStarting: false,
      },
      {
        id: "lotus-instafair-facial",
        name: "Instafair Facial",
        duration: "90 min",
        price: "₹2,100",
        isStarting: false,
      },
      {
        id: "lotus-gold-sheen-facial",
        name: "Gold sheen Facial",
        duration: "100 min",
        price: "₹2,400",
        isStarting: false,
      },
      {
        id: "lotus-retinol-vit-c-anti-aging",
        name: "Retinol + vit-c (Anti aging)",
        price: "₹3,000",
        isStarting: false,
      },
      {
        id: "lotus-retinol-vit-c-brightening",
        name: "Retinol + vit-c (Brightening)",
        price: "₹2,500",
        isStarting: false,
      },
    ],
  },
  {
    id: "organic-facial",
    title: "ORGANIC FACIAL",
    shortDesc:
      "Gentle organic facials for deep hydration, acne care, and balanced oil control.",
    image: "/images/gallery-2.jpg",
    imageAlt: "Organic facial care products and tools at The Poonam Hair Salon in Zadeshwar, Bharuch",
    services: [
      {
        id: "organic-hydra-bath",
        name: "Hydra bath",
        duration: "105 min",
        price: "₹3,500",
        isStarting: false,
      },
      {
        id: "organic-acne-healing",
        name: "Acne healing",
        duration: "105 min",
        price: "₹3,000",
        isStarting: false,
      },
      {
        id: "organic-sebum-control",
        name: "Sebum Control",
        duration: "60 min",
        price: "₹2,600",
        isStarting: false,
      },
    ],
  },
];

export const ALL_SERVICES = SERVICE_CATEGORIES.flatMap((category) =>
  category.services.map((service) => ({
    ...service,
    categoryId: category.id,
    categoryTitle: category.title,
  }))
);

export const WHY_CHOOSE_US = [
  {
    title: "Personal Style Advice",
    description:
      "We talk through your hair or skin needs first so you get a look that actually works for you.",
  },
  {
    title: "Clean & Comfortable Salon",
    description:
      "A neat, hygienic salon space in Zadeshwar where you can relax comfortably during every visit.",
  },
  {
    title: "Quality Hair & Skin Products",
    description:
      "We use trusted products across our hair spa, treatment, cleanup, and facial services.",
  },
  {
    title: "Easy-to-Manage Results",
    description:
      "Every cut, color, and treatment is finished neatly so your hair looks good even after you leave.",
  },
];

export const GALLERY_ITEMS = [
  {
    id: "gallery-1",
    src: "/images/gallery-1.jpg",
    alt: "Reception waiting lounge at The Poonam Hair Salon in Zadeshwar, Bharuch",
    caption: "Salon Lounge",
  },
  {
    id: "gallery-2",
    src: "/images/gallery-2.jpg",
    alt: "Hair styling brushes and skin care products at The Poonam Hair Salon in Bharuch",
    caption: "Salon Tools",
  },
  {
    id: "gallery-3",
    src: "/images/gallery-3.jpg",
    alt: "Hair styling and soft wave finishing at The Poonam Hair Salon in Zadeshwar, Bharuch",
    caption: "Hair Styling",
  },
  {
    id: "gallery-4",
    src: "/images/gallery-4.jpg",
    alt: "Finished occasion hairstyle with soft waves at The Poonam Hair Salon",
    caption: "Finished Look",
  },
];

export const STUDIO_GALLERY = [
  {
    id: "studio-interior",
    src: "/images/hero-salon.jpg",
    alt: "Interior view of The Poonam Hair Salon in Zadeshwar, Bharuch",
    title: "Salon Interior",
    category: "Ambience",
    layout: "landscape",
  },
  {
    id: "studio-lounge",
    src: "/images/gallery-1.jpg",
    alt: "Waiting lounge seating at The Poonam Hair Salon in Zadeshwar, Bharuch",
    title: "Reception Lounge",
    category: "Ambience",
    layout: "portrait",
  },
  {
    id: "hairstyling-blowout",
    src: "/images/service-haircut.jpg",
    alt: "Precision hair cut and blow-dry styling at The Poonam Hair Salon in Bharuch",
    title: "Hair Cut & Styling",
    category: "Hair Styling",
    layout: "landscape",
  },
  {
    id: "occasion-waves",
    src: "/images/gallery-4.jpg",
    alt: "Soft waves hairstyle with decorative clip at The Poonam Hair Salon",
    title: "Occasion Hair Look",
    category: "Hair Styling",
    layout: "portrait",
  },
  {
    id: "color-highlights",
    src: "/images/service-color.jpg",
    alt: "Glossy hair color and highlights in soft waves at The Poonam Hair Salon in Bharuch",
    title: "Hair Color & Highlights",
    category: "Color Inspiration",
    layout: "landscape",
  },
  {
    id: "styling-corner",
    src: "/images/about-salon.jpg",
    alt: "Styling chair and mirror station at The Poonam Hair Salon in Zadeshwar, Bharuch",
    title: "Styling Station",
    category: "Ambience",
    layout: "portrait",
  },
  {
    id: "hair-spa-ritual",
    src: "/images/service-massage.jpg",
    alt: "Relaxing hair massage and spa room at The Poonam Hair Salon in Bharuch",
    title: "Hair Massage & Spa",
    category: "Spa & Treatments",
    layout: "landscape",
  },
  {
    id: "smooth-treatment",
    src: "/images/service-treatments.jpg",
    alt: "Smooth hair finish after professional salon hair treatment in Bharuch",
    title: "Hair Treatment Finish",
    category: "Spa & Treatments",
    layout: "landscape",
  },
  {
    id: "salon-tools",
    src: "/images/gallery-2.jpg",
    alt: "Hair styling brushes, shears, and serum bottles",
    title: "Salon Tools & Care",
    category: "Studio Details",
    layout: "square",
  },
  {
    id: "wave-artistry",
    src: "/images/gallery-3.jpg",
    alt: "Soft wave hair styling",
    title: "Wave Styling",
    category: "Hair Styling",
    layout: "square",
  },
];
