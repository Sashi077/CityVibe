export type EventItem = {
  slug: string;
  date: string;
  dateShort: string;
  tag: string;
  title: string;
  organizer: string;
  venue: string;
  time: string;
  artists: string;
  price: string;
  priceLabel: string;
  status: "tickets" | "coming-soon" | "ended";
  image: string;
  description: string;
};

export const events: EventItem[] = [
  {
    slug: "after-dark",
    date: "28 November 2026",
    dateShort: "Nov 28, 2026",
    tag: "Melodic Techno Night",
    title: "SABIN RAI PHARAOH",
    organizer: "EVENT ORGANIZER",
    venue: "Club Paradiso",
    time: "22:00",
    artists: "Kai Voss · Lena Noir",
    price: "Rs. 1500",
    priceLabel: "£15",
    status: "tickets",
    image: "/sabin.jpg",
    description:
      "A deep journey through melodic techno and house, built for late-night energy by the lakeside.",
  },
  {
    slug: "frequency",
    date: "12 December 2026",
    dateShort: "Dec 12, 2026",
    tag: "Underground House",
    title: "NEPATHYA",
    organizer: "Tashi org",
    venue: "Lakeside Warehouse",
    time: "21:00",
    artists: "Milo Kane · Aria West",
    price: "Rs. 1200",
    priceLabel: "£12",
    status: "tickets",
    image: "/nepathya.jpeg",
    description:
      "Underground grooves and hypnotic house selections in Pokhara's raw warehouse setting.",
  },
  {
    slug: "pressure-point",
    date: "19 December 2026",
    dateShort: "Dec 19, 2026",
    tag: "Industrial Techno",
    title: "JAMESY",
    organizer: "Tashi org",
    venue: "Club Paradiso",
    time: "23:00",
    artists: "Riven · Niko Vale",
    price: "Rs. 1800",
    priceLabel: "£18",
    status: "tickets",
    image: "/Jamesy.png",
    description:
      "Raw percussion, industrial textures, and uncompromising underground energy.",
  },
  {
    slug: "echoes",
    date: "9 January 2027",
    dateShort: "Jan 9, 2027",
    tag: "Progressive & Melodic",
    title: "ECHOES",
    organizer: "Tashi org",
    venue: "The Bass Loft",
    time: "22:00",
    artists: "Lena Noir · Aria West",
    price: "Rs. 1400",
    priceLabel: "£14",
    status: "tickets",
    image: "/bartika.jpg",
    description:
      "A melodic night of progressive soundscapes and warm, emotional dancefloor moments.",
  },
  {
    slug: "signal",
    date: "23 January 2027",
    dateShort: "Jan 23, 2027",
    tag: "Acid & Electro",
    title: "SIGNAL",
    organizer: "Tashi org",
    venue: "Lakeside Warehouse",
    time: "22:00",
    artists: "Milo Kane · Niko Vale",
    price: "Rs. 1600",
    priceLabel: "£16",
    status: "tickets",
    image: "/johnandthelocals.jpg",
    description:
      "Analogue-inspired acid lines and electro rhythms built for the late hours.",
  },
  {
    slug: "no-limits",
    date: "6 February 2027",
    dateShort: "Feb 6, 2027",
    tag: "Drum & Bass Night",
    title: "NO LIMITS",
    organizer: "Tashi org",
    venue: "Club Paradiso",
    time: "22:00",
    artists: "Riven · Kai Voss",
    price: "Coming Soon",
    priceLabel: "Coming Soon",
    status: "coming-soon",
    image: "/yabeahThapa.png",
    description:
      "High-velocity drum and bass to close the season with pure intensity.",
  },
];

export const pastEvents: EventItem[] = [
  {
    slug: "night-shift",
    date: "10 October 2026",
    dateShort: "Oct 10, 2026",
    tag: "After Hours",
    title: "NIGHT SHIFT",
    organizer: "Tashi org",
    venue: "Club Paradiso",
    time: "23:00",
    artists: "Kai Voss · Milo Kane",
    price: "Rs. 1500",
    priceLabel: "£15",
    status: "ended",
    image: "/Jamesy.png",
    description: "A late-night session that kept Pokhara moving until sunrise.",
  },
  {
    slug: "deep-signal",
    date: "26 September 2026",
    dateShort: "Sep 26, 2026",
    tag: "Deep House",
    title: "DEEP SIGNAL",
    organizer: "Tashi org",
    venue: "The Bass Loft",
    time: "22:00",
    artists: "Lena Noir · Aria West",
    price: "Rs. 1200",
    priceLabel: "£12",
    status: "ended",
    image: "/bartika.jpg",
    description: "Warm grooves and deep selections in an intimate loft setting.",
  },
  {
    slug: "raw-frequency",
    date: "5 September 2026",
    dateShort: "Sep 5, 2026",
    tag: "Industrial Techno",
    title: "RAW FREQUENCY",
    organizer: "Tashi org",
    venue: "Lakeside Warehouse",
    time: "22:00",
    artists: "Riven · Niko Vale",
    price: "Rs. 1600",
    priceLabel: "£16",
    status: "ended",
    image: "/johnandthelocals.jpg",
    description: "An unforgettable warehouse night of raw underground sound.",
  },
];

export type DJ = {
  name: string;
  role: string;
  location: string;
  bio: string;
  mix: string;
  image: string;
};

export const djs: DJ[] = [
  {
    name: "Kai Voss",
    role: "Melodic Techno",
    location: "Pokhara, Nepal",
    bio: "A selector exploring hypnotic melodies, evolving rhythms, and immersive electronic soundscapes.",
    mix: "Midnight Frequencies — Session 001",
    image:
      "https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Lena Noir",
    role: "Deep House / Progressive",
    location: "Kathmandu, Nepal",
    bio: "Known for warm textures, atmospheric transitions, and carefully layered selections that create an emotional connection with the dancefloor.",
    mix: "After Hours — Session 002",
    image:
      "https://images.unsplash.com/photo-1520156557489-31c63271fcd4?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Milo Kane",
    role: "Underground House",
    location: "Pokhara, Nepal",
    bio: "Bringing together deep grooves, stripped-back rhythms, and unexpected selections, Milo Kane creates sets built for long nights.",
    mix: "Underground Motion — Session 003",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Aria West",
    role: "Melodic House",
    location: "Pokhara, Nepal",
    bio: "Blending melodic storytelling with expressive electronic rhythms, Aria West delivers soundtracks for unforgettable dancefloor moments.",
    mix: "Beyond The Lights — Session 004",
    image:
      "https://images.unsplash.com/photo-1619983081563-430f63602796?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Riven",
    role: "Industrial Techno",
    location: "Kathmandu, Nepal",
    bio: "A powerful presence behind the decks, Riven explores raw percussion, industrial textures, and uncompromising underground energy.",
    mix: "Raw Pressure — Session 005",
    image:
      "https://images.unsplash.com/photo-1621368286550-f54551f39b91?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Niko Vale",
    role: "Acid & Electro",
    location: "Pokhara, Nepal",
    bio: "Driven by analogue-inspired textures and unpredictable rhythms, Niko Vale brings a distinctive edge to every performance.",
    mix: "Electric State — Session 006",
    image:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&auto=format&fit=crop",
  },
];

export type Mix = {
  duration: string;
  category: string;
  genre?: string;
  title: string;
  artist: string;
  description: string;
  image: string;
};

export const promoMixes: Mix[] = [
  {
    duration: "60 MIN",
    category: "Promo Mix",
    title: "AFTER DARK — Kai Voss Pre-Mix",
    artist: "Kai Voss",
    description:
      "A deep journey through progressive rhythms and melodic techno, setting the tone for the upcoming AFTER DARK experience.",
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1600&auto=format&fit=crop",
  },
  {
    duration: "58 MIN",
    category: "Promo Mix",
    title: "FREQUENCY — Milo Kane Pre-Mix",
    artist: "Milo Kane",
    description:
      "Underground grooves, deep house textures, and hypnotic selections designed to prepare you for the dancefloor.",
    image:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1600&auto=format&fit=crop",
  },
];

export const liveRecordings: Mix[] = [
  {
    duration: "75 MIN",
    category: "Live Recording",
    title: "NIGHT SHIFT — Live Session",
    artist: "Kai Voss",
    description:
      "A powerful late-night performance filled with atmospheric builds and driving melodic rhythms.",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1600&auto=format&fit=crop",
  },
  {
    duration: "68 MIN",
    category: "Live Recording",
    title: "RAW FREQUENCY — Live Session",
    artist: "Riven",
    description:
      "Industrial percussion and relentless energy captured from an unforgettable underground session.",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=1600&auto=format&fit=crop",
  },
];

export const residencyMixes: Mix[] = [
  {
    duration: "72 MIN",
    category: "Deep House",
    title: "CITYVIBE Residency 001",
    artist: "Lena Noir",
    description:
      "A carefully curated journey through deep, warm, and atmospheric electronic music.",
    image:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=1600&auto=format&fit=crop",
  },
  {
    duration: "65 MIN",
    category: "Underground House",
    title: "CITYVIBE Residency 002",
    artist: "Milo Kane",
    description:
      "Rhythm-driven selections blending underground house with hypnotic late-night energy.",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1600&auto=format&fit=crop",
  },
  {
    duration: "70 MIN",
    category: "Acid & Electro",
    title: "CITYVIBE Residency 003",
    artist: "Niko Vale",
    description:
      "Analogue textures and energetic electro sounds brought together in one distinctive session.",
    image:
      "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?q=80&w=1600&auto=format&fit=crop",
  },
];

export const guestMixes: Mix[] = [
  {
    duration: "62 MIN",
    category: "Guest Mix · Melodic House",
    title: "Beyond The Lights",
    artist: "Aria West",
    description:
      "A melodic journey filled with expressive textures and uplifting electronic rhythms.",
    image:
      "https://images.unsplash.com/photo-1619983081563-430f63602796?q=80&w=1600&auto=format&fit=crop",
  },
  {
    duration: "74 MIN",
    category: "Guest Mix · Industrial Techno",
    title: "Underground Transmission",
    artist: "Riven",
    description:
      "A darker exploration of underground techno and raw electronic sound.",
    image:
      "https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?q=80&w=1600&auto=format&fit=crop",
  },
];

export const faqs = [
  {
    q: "What is the minimum age to attend?",
    a: "All CITYVIBE events are strictly 18+. Please bring a valid government-issued photo ID for entry.",
  },
  {
    q: "Can I get a refund on my ticket?",
    a: "Tickets are non-refundable unless an event is cancelled or rescheduled. Please see our Refund Policy for full details.",
  },
  {
    q: "Can I transfer my ticket to someone else?",
    a: "Yes. Tickets can be transferred to another person. Just forward your confirmation and make sure the attendee brings a valid ID.",
  },
  {
    q: "Is the venue accessible?",
    a: "Accessibility varies by venue. Contact us at hello@cityvibe.com and we'll help you with specific access information for the event you're attending.",
  },
  {
    q: "Can DJs submit their music or mixes?",
    a: "Absolutely. We're always looking for fresh sounds. Send your mix and links to artists@cityvibe.com or use the submission form on our contact page.",
  },
  {
    q: "How can I stay updated about upcoming events?",
    a: "Join our newsletter, follow us on social media, or check the Events page for the latest lineups and ticket releases.",
  },
];
