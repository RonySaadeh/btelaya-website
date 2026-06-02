/**
 * Btelaya 1850 — Centralized Content & Image Configuration
 *
 * This file is the single source of truth for all site content and imagery.
 * To update text: edit the strings in this file.
 * To replace images: swap the `src` URLs — local paths like "/images/hero.jpg"
 * work once you drop real photos into /public/images/.
 */

// ─── Image type ─────────────────────────────────────────────────────────────

export interface SiteImage {
  src: string;
  alt: string;
  /** Optional local path override once real photos are available */
  localPath?: string;
}

// ─── Image library ───────────────────────────────────────────────────────────
// Replace src values with local paths (/images/xxx.jpg) when real photos arrive.

export const images = {
  hero: {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2400&q=90&auto=format&fit=crop",
    alt: "Mountain peaks above the clouds at Btelaya 1850 — Ehden, Lebanon",
  } satisfies SiteImage,

  heroSecondary: {
    src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&q=85&auto=format&fit=crop",
    alt: "Mountain mist at dawn — Btelaya 1850",
  } satisfies SiteImage,

  about: {
    src: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1200&q=85&auto=format&fit=crop",
    alt: "The living farm at Btelaya 1850 — Ehden, Lebanon",
  } satisfies SiteImage,

  aboutAccent: {
    src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80&auto=format&fit=crop",
    alt: "Mountain mist surrounding Btelaya",
  } satisfies SiteImage,

  stayTent: {
    src: "https://images.unsplash.com/photo-1537225228614-56cc3556d7ed?w=1600&q=85&auto=format&fit=crop",
    alt: "Luxury glamping tent at Btelaya 1850 — mountain views and open sky",
  } satisfies SiteImage,

  stayBungalow: {
    src: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1600&q=85&auto=format&fit=crop",
    alt: "Nature bungalow at Btelaya — surrounded by cedar forest",
  } satisfies SiteImage,

  restaurantHero: {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=2400&q=88&auto=format&fit=crop",
    alt: "Farm-to-table dining at Btelaya 1850 — Lebanese cuisine in the mountain",
  } satisfies SiteImage,

  restaurantFarm: {
    src: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=900&q=80&auto=format&fit=crop",
    alt: "The farm that supplies Btelaya's restaurant — fresh and honest ingredients",
  } satisfies SiteImage,

  cedarForest: {
    src: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=2000&q=85&auto=format&fit=crop",
    alt: "Ancient cedar forest surrounding Btelaya 1850 — Ehden, Lebanon",
  } satisfies SiteImage,

  nightSky: {
    src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=2000&q=85&auto=format&fit=crop",
    alt: "Stars and Milky Way above Btelaya at 1850m altitude",
  } satisfies SiteImage,

  mountainMist: {
    src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=2000&q=85&auto=format&fit=crop",
    alt: "Mountain mist at Btelaya — Ehden valley at dawn",
  } satisfies SiteImage,

  gallery: [
    {
      src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&q=85&auto=format&fit=crop",
      alt: "Mountain peaks above the clouds at Btelaya 1850",
    },
    {
      src: "https://images.unsplash.com/photo-1537225228614-56cc3556d7ed?w=900&q=80&auto=format&fit=crop",
      alt: "Glamping tent at Btelaya 1850",
    },
    {
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80&auto=format&fit=crop",
      alt: "Farm-to-table dining at Btelaya",
    },
    {
      src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1400&q=85&auto=format&fit=crop",
      alt: "Night sky and stars at 1850m — Btelaya",
    },
    {
      src: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=900&q=80&auto=format&fit=crop",
      alt: "The living farm at Btelaya",
    },
    {
      src: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900&q=80&auto=format&fit=crop",
      alt: "Cedar forest near Btelaya, Ehden",
    },
    {
      src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1400&q=85&auto=format&fit=crop",
      alt: "Mountain mist at Btelaya 1850",
    },
    {
      src: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=900&q=80&auto=format&fit=crop",
      alt: "Nature bungalow at Btelaya",
    },
    {
      src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=80&auto=format&fit=crop",
      alt: "Dramatic mountain landscape — Btelaya 1850 at sunset",
    },
  ] satisfies SiteImage[],

  experiences: {
    sunset: {
      src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=85&auto=format&fit=crop",
      alt: "Sunset mountain views at Btelaya 1850",
    },
    farm: {
      src: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=900&q=85&auto=format&fit=crop",
      alt: "Farm walks at Btelaya",
    },
    dining: {
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=85&auto=format&fit=crop",
      alt: "Outdoor farm-to-table dining",
    },
    forest: {
      src: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900&q=85&auto=format&fit=crop",
      alt: "Cedar forest walks at Btelaya",
    },
    stars: {
      src: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=900&q=85&auto=format&fit=crop",
      alt: "Stargazing at 1850m altitude",
    },
    morning: {
      src: "https://images.unsplash.com/photo-1537225228614-56cc3556d7ed?w=900&q=85&auto=format&fit=crop",
      alt: "Slow mornings in the mountain",
    },
    harvest: {
      src: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1200&q=85&auto=format&fit=crop",
      alt: "Seasonal harvest dinners at Btelaya",
    },
  } satisfies Record<string, SiteImage>,
} as const;

// ─── Text content ─────────────────────────────────────────────────────────────

export const siteContent = {
  meta: {
    name: "Btelaya 1850",
    location: "Ehden, Lebanon",
    altitude: "1850m",
    coordinates: "34°18′N · 36°04′E",
    region: "North Lebanon",
    nearestTown: "Ehden — 10 min",
    fromBeirut: "~2 hours",
  },

  ticker: [
    "Farm to Table",
    "Mountain Tents",
    "Cedar Forest",
    "Ehden",
    "Lebanon",
    "1850m",
    "Slow Living",
    "Open Sky",
    "Nature Stays",
    "Bungalows",
    "Stargazing",
  ],

  hero: {
    eyebrow: "Ehden · Lebanon · 1850m",
    title: "Btelaya",
    subtitle: "1850",
    tagline: "A mountain escape above the clouds.",
    ctas: {
      primary: { label: "Book Your Stay", href: "#contact" },
      secondary: { label: "Reserve a Table", href: "#restaurant" },
    },
  },

  intro: {
    statement:
      "Some places ask nothing of you. Btelaya is one of them. Come as you are. Leave as you should be.",
    detail:
      "At 1850 metres above Ehden, surrounded by ancient cedars and open sky, Btelaya is a living farm, a restaurant, and a place to stay. It is a place that moves at its own pace, answers to its own seasons, and offers something increasingly rare: genuine quiet.",
  },

  altitude: {
    eyebrow: "The Place",
    statement: "At 1850 metres, the air is different. The light is different. And so is the feeling.",
    body: "Btelaya sits above Ehden, a village of ancient cedars and mountain heritage in North Lebanon. Here, the city feels very far away — and the sky feels very close.",
    credentials: [
      { label: "Altitude", value: "1850m ASL" },
      { label: "Location", value: "Btelaya, Ehden" },
      { label: "Region", value: "North Lebanon" },
      { label: "Coordinates", value: "34°18′N · 36°04′E" },
      { label: "From Beirut", value: "~2 hours by car" },
      { label: "Season", value: "Year-round" },
    ],
  },

  stays: [
    {
      id: "tents",
      category: "Glamping",
      number: "01",
      title: "Mountain Tents",
      headline: "Sleep beneath the open sky.",
      description:
        "Wake to birdsong and morning mist in our carefully appointed canvas tents. Each tent is set within nature with comfort and privacy in mind — close to the land, but never without care.",
      details:
        "Panoramic mountain views · Private outdoor terrace · Premium bedding · Stargazing · Farm access",
      cta: { label: "Enquire", href: "#contact" },
      image: images.stayTent,
      layout: "image-left" as const,
    },
    {
      id: "bungalows",
      category: "Bungalows",
      number: "02",
      title: "Nature Bungalows",
      headline: "Your shelter in the forest.",
      description:
        "Handcrafted from natural materials, our bungalows offer warmth and shelter without sacrificing the mountain atmosphere. Designed for people who want more — more quiet, more beauty, more time.",
      details:
        "Wooden interior · Private deck · Mountain views · Cedar forest · Year-round",
      cta: { label: "Enquire", href: "#contact" },
      image: images.stayBungalow,
      layout: "image-right" as const,
    },
  ],

  restaurant: {
    eyebrow: "Farm to Table",
    headline: "Fresh. Honest. Lebanese.",
    tagline: "Dining at the Heart of the Mountain",
    story: [
      "Our restaurant is a celebration of the Lebanese table — slow-cooked, generously shared, and rooted in the land. Every plate begins with what grows around us.",
      "Dining here is not just a meal. It is an experience — long tables, mountain air, the warmth of an open kitchen, and the kind of food that stays with you long after you've left.",
    ],
    menuNote:
      "The menu follows the seasons. Always crafted from what the farm and the mountain provide.",
    menuItems: [
      { title: "Mezze & Starters", desc: "Farm vegetables, herbs, and mountain cheeses" },
      { title: "Grilled & Slow-Cooked", desc: "Open-flame cooking with local ingredients and mountain herbs" },
      { title: "Seasonal Harvest", desc: "What the farm gives, we cook — fresh, honest, always changing" },
      { title: "Lebanese Sweets", desc: "Traditional pastries made with care and local ingredients" },
    ],
  },

  philosophy: {
    quote: "The mountain does not rush. Neither do we.",
    attribution: "Btelaya 1850 · Ehden, Lebanon",
    pillars: [
      {
        title: "The Farm",
        body: "Everything grown here, served here — honest food from honest land.",
      },
      {
        title: "The Mountain",
        body: "At 1850m, the air changes. So do you.",
      },
      {
        title: "The Table",
        body: "Lebanese hospitality in its most generous, unhurried form.",
      },
    ],
  },

  experiences: [
    {
      id: "sunset",
      title: "Sunset Mountain Views",
      description:
        "Watch the sun descend behind the peaks from our elevated viewpoints. A moment that stays with you.",
      image: images.experiences.sunset,
      wide: true,
    },
    {
      id: "farm",
      title: "Farm Walks",
      description:
        "Wander through the working farm. Learn what we grow and how each season brings something new.",
      image: images.experiences.farm,
      wide: false,
    },
    {
      id: "dining",
      title: "Outdoor Dining",
      description:
        "Long tables, open skies, and the freshest Lebanese food. Dining outdoors here is unlike any other meal.",
      image: images.experiences.dining,
      wide: false,
    },
    {
      id: "forest",
      title: "Cedar Forest Walks",
      description:
        "Ancient cedars and pine surround the property. Walk the forest trails — the silence is extraordinary.",
      image: images.experiences.forest,
      wide: false,
    },
    {
      id: "stars",
      title: "Stargazing Nights",
      description:
        "At 1850m, far from city light and noise, the night sky is extraordinary. Lie back and let the universe slow you down.",
      image: images.experiences.stars,
      wide: false,
    },
    {
      id: "morning",
      title: "Slow Mornings",
      description:
        "No alarm. No rush. Wake at your own pace, breathe mountain air, and let breakfast come from the farm.",
      image: images.experiences.morning,
      wide: false,
    },
    {
      id: "harvest",
      title: "Seasonal Harvest Dinners",
      description:
        "Each season brings a different table. Spring herbs, summer tomatoes, autumn figs — a meal tied to the calendar.",
      image: images.experiences.harvest,
      wide: true,
    },
  ],

  contact: {
    eyebrow: "Get in Touch",
    headline: "Come to the Mountain",
    subheadline: "Begin your visit",
    body: "Whether you are planning a dinner, a weekend stay, or a private gathering — we are here to make it happen. Reach out and we will respond within 24 hours.",
    visitTypes: [
      { value: "restaurant", label: "Restaurant Reservation" },
      { value: "tent", label: "Mountain Tent Stay" },
      { value: "bungalow", label: "Bungalow Stay" },
      { value: "event", label: "Private Event" },
      { value: "other", label: "General Enquiry" },
    ],
    contactDetails: [
      {
        label: "WhatsApp",
        value: "+961 00 000 000",
        href: "https://wa.me/96100000000",
        note: "Fastest response",
      },
      {
        label: "Phone",
        value: "+961 00 000 000",
        href: "tel:+96100000000",
        note: "Daily 9:00 – 20:00",
      },
      {
        label: "Email",
        value: "hello@btelaya1850.com",
        href: "mailto:hello@btelaya1850.com",
        note: "We reply within 24 hours",
      },
      {
        label: "Location",
        value: "Btelaya, Ehden, Lebanon",
        href: "https://maps.google.com/?q=Btelaya+Ehden+Lebanon",
        note: "1850m altitude",
      },
    ],
  },

  location: {
    eyebrow: "Find Us",
    headline: "Btelaya, Ehden",
    subheadline: "North Lebanon · 1850m",
    body: "Perched above the valley, surrounded by cedar forest and open mountain sky — a drive through the most beautiful countryside in Lebanon.",
    details: [
      { label: "Region", value: "Ehden / Btelaya, North Lebanon" },
      { label: "Altitude", value: "1850 metres above sea level" },
      { label: "Nearest Town", value: "Ehden — 10 minutes by car" },
      { label: "From Beirut", value: "Approximately 2 hours by car" },
      { label: "Surroundings", value: "Cedar forests, mountain valleys, open sky" },
    ],
    directionsHref: "https://maps.google.com/?q=Btelaya+Ehden+Lebanon",
  },

  footer: {
    tagline: "A mountain farm retreat, restaurant, and nature stay experience at 1850m altitude in Ehden, Lebanon.",
    explore: [
      { label: "Our Story", href: "#about" },
      { label: "Stays", href: "#stays" },
      { label: "Restaurant", href: "#restaurant" },
      { label: "Experiences", href: "#experiences" },
      { label: "Gallery", href: "#gallery" },
    ],
    contact: [
      { label: "+961 00 000 000", href: "tel:+96100000000" },
      { label: "WhatsApp", href: "https://wa.me/96100000000" },
      { label: "hello@btelaya1850.com", href: "mailto:hello@btelaya1850.com" },
    ],
    hours: [
      { label: "Restaurant", value: "Daily · 12:00 – 22:00" },
      { label: "Stays", value: "Year-round · By reservation" },
    ],
    social: {
      instagram: "#",
      whatsapp: "https://wa.me/96100000000",
    },
  },
} as const;
