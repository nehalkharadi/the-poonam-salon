/**
 * Central brand and service catalog data for THE POONAM SALON.
 * Only confirmed brand details, categories, services, and prices are stored here.
 */

export const SALON_INFO = {
  name: "THE POONAM SALON",
  tagline: "Bharuch No.01 Professional Salon",
  address: "G-39, Rang Complex INOX, Zadeshwar, Bharuch, Gujarat, India.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=G-39+Rang+Complex+INOX+Zadeshwar+Bharuch+Gujarat+India",
};

export const SERVICE_CATEGORIES = [
  {
    id: "hair-cut-styling",
    title: "Hair Cut & Styling",
    shortDesc:
      "Precision cuts, effortless blowouts, and occasion styling shaped to complement your natural features and daily routine.",
    image: "/images/service-haircut.jpg",
    imageAlt: "Stylist finishing a sleek layered blowout at THE POONAM SALON",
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
      "Calming scalp massage and nourishing steam spa rituals designed to relax your senses and leave hair soft and refreshed.",
    image: "/images/service-massage.jpg",
    imageAlt: "Serene hair massage and spa suite with warm linen towels",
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
      "Targeted smoothing, hydration, and repair rituals that restore natural shine, manageability, and silky movement.",
    image: "/images/service-treatments.jpg",
    imageAlt: "Smooth glossy hair following a restorative salon hair treatment",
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
      "Luminous global color, soft dimensional highlights, and blended tones crafted for radiant, healthy-looking hair.",
    image: "/images/service-color.jpg",
    imageAlt: "Dimensional glossy hair color and highlights in warm salon light",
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
      "Refreshing facial cleanups designed to purify pores, brighten dull skin, and restore natural radiance.",
    image: "/images/service-cleanup.jpg",
    imageAlt: "Refreshing facial cleanup care setup at THE POONAM SALON",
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
      "Targeted Lotus facial rituals tailored for hydration, oil balance, luminous glow, and age-defying skin care.",
    image: "/images/service-lotus-facial.jpg",
    imageAlt: "Lotus facial treatment suite in blush and white tones",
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
      "Botanical-rich organic facials crafted for deep hydration, acne care, and balanced sebum control.",
    image: "/images/gallery-2.jpg",
    imageAlt: "Botanical care bottles and studio essentials on white marble at THE POONAM SALON",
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
    title: "Thoughtful Style Consultations",
    description:
      "Every appointment begins with an attentive conversation about your hair texture, preferences, and personal style.",
  },
  {
    title: "Serene & Hygienic Space",
    description:
      "Designed in calming blush and white tones, our Zadeshwar studio offers a clean, unhurried environment where you can unwind.",
  },
  {
    title: "Tailored Hair Care Rituals",
    description:
      "From everyday styling to deep restorative care, each session is adapted to suit your hair's natural feel and finish.",
  },
  {
    title: "Refined, Lasting Finish",
    description:
      "Focused on smooth, polished, wearable results that look effortless in the salon chair and stay easy to manage at home.",
  },
];

export const GALLERY_ITEMS = [
  {
    id: "gallery-1",
    src: "/images/gallery-1.jpg",
    alt: "Blush pink reception lounge and rose-gold interior at THE POONAM SALON",
    caption: "Studio Lounge",
  },
  {
    id: "gallery-2",
    src: "/images/gallery-2.jpg",
    alt: "Rose-gold styling brushes and salon tools arranged on white marble",
    caption: "Precision Tools",
  },
  {
    id: "gallery-3",
    src: "/images/gallery-3.jpg",
    alt: "Stylist crafting soft luminous waves inside THE POONAM SALON",
    caption: "Signature Styling",
  },
  {
    id: "gallery-4",
    src: "/images/gallery-4.jpg",
    alt: "Finished glossy waves styled with a delicate rose-gold hair clip",
    caption: "Effortless Finish",
  },
];

export const STUDIO_GALLERY = [
  {
    id: "studio-interior",
    src: "/images/hero-salon.jpg",
    alt: "Blush pink and white marble interior of THE POONAM SALON",
    title: "Salon Interior",
    category: "Ambience",
    layout: "landscape",
  },
  {
    id: "studio-lounge",
    src: "/images/gallery-1.jpg",
    alt: "Blush velvet lounge seating and rose-gold interior accents",
    title: "Reception Lounge",
    category: "Ambience",
    layout: "portrait",
  },
  {
    id: "hairstyling-blowout",
    src: "/images/service-haircut.jpg",
    alt: "Hair styling and layered blowout inspiration in bright salon light",
    title: "Hair Cut & Styling",
    category: "Hair Styling",
    layout: "landscape",
  },
  {
    id: "occasion-waves",
    src: "/images/gallery-4.jpg",
    alt: "Soft glossy waves finished with a delicate rose-gold hair clip",
    title: "Occasion Hair Inspiration",
    category: "Hair Styling",
    layout: "portrait",
  },
  {
    id: "color-highlights",
    src: "/images/service-color.jpg",
    alt: "Dimensional hair color and highlights in soft waves",
    title: "Hair Color & Highlights",
    category: "Color Inspiration",
    layout: "landscape",
  },
  {
    id: "styling-corner",
    src: "/images/about-salon.jpg",
    alt: "Blush velvet styling chair and arched rose-gold mirror station",
    title: "Styling Station",
    category: "Ambience",
    layout: "portrait",
  },
  {
    id: "hair-spa-ritual",
    src: "/images/service-massage.jpg",
    alt: "Calm white-and-blush hair spa and scalp massage treatment room",
    title: "Hair Massage & Spa",
    category: "Spa & Treatments",
    layout: "landscape",
  },
  {
    id: "smooth-treatment",
    src: "/images/service-treatments.jpg",
    alt: "Smooth glossy hair following a restorative salon treatment",
    title: "Treatment Finish",
    category: "Spa & Treatments",
    layout: "landscape",
  },
  {
    id: "salon-tools",
    src: "/images/gallery-2.jpg",
    alt: "Rose-gold shears, brushes, and botanical care bottles on marble",
    title: "Precision Tools",
    category: "Studio Details",
    layout: "square",
  },
  {
    id: "wave-artistry",
    src: "/images/gallery-3.jpg",
    alt: "Soft luminous waves being styled in natural salon light",
    title: "Soft Wave Styling",
    category: "Hair Styling",
    layout: "square",
  },
];
