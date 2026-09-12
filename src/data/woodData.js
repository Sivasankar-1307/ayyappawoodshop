// Business Data & Sourcing Records for Ayyappa WoodShop

export const BUSINESS_INFO = {
  name: "Ayyappa WoodShop",
  tagline: "Quality Timber & Trusted Local Wood Sales",
  websiteUrl: "https://ayyappawoodshop.vercel.app/",
  about: "Ayyappa Wood Sales Shop is a trusted wood supplier located in Panaivilai, Colachel, Kanyakumari. We offer quality teak, Malaysian vengai, jackfruit wood, naattu vengai, neem and other timber varieties suitable for house construction, doors, windows, furniture and general woodwork at reasonable prices.",
  location: {
    code: "56MR+VWQ",
    area: "Panavilai",
    city: "Colachel",
    state: "Tamil Nadu",
    pincode: "629251",
    district: "Kanyakumari",
    fullAddress: "56MR+VWQ, Panavilai, Colachel, Tamil Nadu 629251",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Ayyappa+WoodShop+56MR%2BVWQ+Panavilai+Colachel+Tamil+Nadu+629251",
    embedMapUrl: "https://maps.google.com/maps?q=56MR%2BVWQ,%20Panavilai,%20Colachel,%20Tamil%20Nadu%20629251&t=&z=15&ie=UTF8&iwloc=&output=embed"
  },
  phoneNumbers: [
    { display: "94423 07813", raw: "9442307813", whatsapp: true },
    { display: "63823 02016", raw: "6382302016", whatsapp: true }
  ],
  deliveryPincode: "629251",
  deliveryDescription: "Prompt timber delivery available for home construction, carpentry sites, and joinery workshops across PIN code 629251 and nearby areas in Colachel & Kanyakumari."
};

// Variety specific timber images
export const WOOD_VARIETIES = [
  {
    id: "teak",
    name: "Teak Wood",
    category: "Hardwood / Premium Joinery",
    description: "Renowned for exceptional natural durability, beautiful straight grain character, and high weather resistance. Highly preferred for front entrance doors, window frames, and long-lasting home furniture.",
    applications: ["Front Doors", "Window Frames", "Custom Furniture", "House Construction"],
    badge: "Popular Choice",
    image: "/assets/teak_wood.jpg"
  },
  {
    id: "malaysian-vengai",
    name: "Malaysian Vengai Wood",
    category: "Structural & Heavy Timber",
    description: "Robust structural timber prized for impressive load capacity and minimal distortion. Widely utilized in roofing structures, heavy door frames, and main building support pillars.",
    applications: ["Roofing Beams", "Main Frames", "Structural Woodwork", "Door Frames"],
    badge: "Heavy Duty",
    image: "/assets/malaysian_vengai_wood.jpg"
  },
  {
    id: "jackfruit",
    name: "Jackfruit Wood",
    category: "Traditional Joinery",
    description: "A beloved traditional timber valued for its warm golden honey hue, stability, and workability. Naturally resistant to termites and ideal for elegant doors, traditional pillars, and fine furniture.",
    applications: ["Traditional Doors", "Window Shutters", "Decorative Furniture", "Pillars"],
    badge: "Traditional Choice",
    image: "/assets/jackfruit_wood.jpg"
  },
  {
    id: "naattu-vengai",
    name: "Naattu Vengai Wood",
    category: "Local Hardwood",
    description: "Authentic local Vengai variety known for solid strength and traditional suitability in house construction. Excellent choice for strong frames, beams, and interior joinery.",
    applications: ["House Construction", "Strong Beams", "Door Frames", "Interior Joinery"],
    badge: "Local Specialty",
    image: "/assets/naattu_vengai_wood.jpg"
  },
  {
    id: "neem",
    name: "Neem Wood",
    category: "Natural Pest Resistant",
    description: "Dense hardwood with inherent anti-bacterial and termite-resistant properties. Extremely durable for utilitarian joinery, internal door frames, and sturdy furniture.",
    applications: ["Utility Furniture", "Internal Frames", "Cabinetry Work", "General Joinery"],
    badge: "Pest Resistant",
    image: "/assets/neem_wood.jpg"
  },
  {
    id: "other-timber",
    name: "Other Timber Varieties",
    category: "Custom Sourcing",
    description: "We stock and source various other local and imported timber logs and sawn sections tailored to your specific architectural plans, budget, and construction deadlines.",
    applications: ["Custom Dimensions", "Sawn Timber Planks", "Temporary Scaffolding", "General Woodwork"],
    badge: "Custom Orders",
    image: "/assets/other_timber_varieties.jpg"
  }
];

// All 12 UNIQUE Client Provided Shop Images for Shop Gallery Showcase
export const GALLERY_IMAGES = [
  {
    id: 1,
    url: "/assets/WhatsApp Image 2026-09-11 at 10.31.52 AM.jpeg",
    title: "Timber Log Stacks",
    category: "Logs & Sourced Timber",
    description: "Heavy timber logs stored in our Panaivilai yard ready for sizing."
  },
  {
    id: 2,
    url: "/assets/WhatsApp Image 2026-09-11 at 10.31.54 AM.jpeg",
    title: "Raw Wood Log Sizing",
    category: "Logs & Sourced Timber",
    description: "Inspecting thick timber logs for door frames and structural beams."
  },
  {
    id: 3,
    url: "/assets/WhatsApp Image 2026-09-11 at 10.31.55 AM.jpeg",
    title: "Quality Wood Selection",
    category: "Yard Operations",
    description: "Hand-picked wood logs selected for house construction projects."
  },
  {
    id: 4,
    url: "/assets/WhatsApp Image 2026-09-11 at 10.31.56 AM.jpeg",
    title: "Sawn Planks Stack",
    category: "Sawn Planks",
    description: "Precision sawn wood planks stacked and seasoned for carpentry."
  },
  {
    id: 5,
    url: "/assets/WhatsApp Image 2026-09-11 at 10.31.57 AM.jpeg",
    title: "Hardwood Timber Stock",
    category: "Sawn Planks",
    description: "Vengai and Teak wood sections ready for customer dispatch."
  },
  {
    id: 6,
    url: "/assets/WhatsApp Image 2026-09-11 at 10.32.00 AM.jpeg",
    title: "Heavy Structural Logs",
    category: "Logs & Sourced Timber",
    description: "Large diameter wood logs suitable for custom cut orders."
  },
  {
    id: 7,
    url: "/assets/WhatsApp Image 2026-09-11 at 10.32.27 AM.jpeg",
    title: "Shop Yard Storage",
    category: "Yard Operations",
    description: "Ayyappa WoodShop physical storage yard in Colachel area."
  },
  {
    id: 8,
    url: "/assets/WhatsApp Image 2026-09-11 at 10.32.28 AM.jpeg",
    title: "Sawmill & Cutting Area",
    category: "Yard Operations",
    description: "On-site log processing and wood handling facilities."
  },
  {
    id: 9,
    url: "/assets/WhatsApp Image 2026-09-11 at 10.32.30 AM.jpeg",
    title: "Timber Beam Sizing",
    category: "Sawn Planks",
    description: "Cut timber beams prepared for house roofing and frames."
  },
  {
    id: 10,
    url: "/assets/WhatsApp Image 2026-09-11 at 10.32.31 AM.jpeg",
    title: "Natural Grain Inspection",
    category: "Wood Inspection",
    description: "Checking natural grain patterns for premium door joinery."
  },
  {
    id: 11,
    url: "/assets/WhatsApp Image 2026-09-11 at 10.32.32 AM.jpeg",
    title: "Wood Planks Collection",
    category: "Sawn Planks",
    description: "Sawn planks arranged by wood variety and dimension."
  },
  {
    id: 12,
    url: "/assets/WhatsApp Image 2026-09-11 at 10.32.35 AM.jpeg",
    title: "Customer Dispatch Yard",
    category: "Yard Operations",
    description: "Wood stock ready for loading and local delivery around 629251."
  }
];

export const SAMPLE_REVIEWS = [
  {
    id: 1,
    author: "Homeowner in Colachel",
    rating: 5,
    comment: "Good quality wood and friendly service. The team was helpful in selecting the right timber for our house door frames.",
    tag: "House Construction"
  },
  {
    id: 2,
    author: "Local Carpenter",
    rating: 5,
    comment: "Good collection of wood varieties like Vengai and Teak with reasonable pricing. Convenient local shop in Panaivilai.",
    tag: "Furniture & Joinery"
  },
  {
    id: 3,
    author: "Building Contractor",
    rating: 5,
    comment: "Prompt delivery around 629251 PIN area. Reliable timber quality for roof beams and window frames.",
    tag: "Delivery & Supply"
  }
];
