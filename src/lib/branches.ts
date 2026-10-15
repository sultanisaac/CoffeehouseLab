// Shared branch configuration
// PIN codes for each branch POS system

export type BranchId = "branch1" | "branch2" | "branch3" | "branch4" | "branch5";

export type BranchHighlight = {
  title: string;
  badge?: string;
  description: string;
  imageUrl?: string;
};

export type BranchConfig = { 
  id: string; // added id for convenience
  slug?: string; // SEO & friendly URL slug, e.g. "sunu", "pettarani"
  name: string;
  color: string;
  address?: string;
  city?: string;
  phone?: string;
  managerName?: string;
  managerPhone?: string;
  employeeCount?: number;
  loginId?: string;
  password?: string;
  // Public showcase properties
  imageUrl?: string;
  googleMapsUrl?: string;
  mapsEmbedUrl?: string;
  openingHours?: string;
  facilities?: string[];
  status?: "ACTIVE" | "COMING_SOON";
  description?: string;
  specialHighlight?: BranchHighlight;
  galleryImages?: string[];
};

export function slugifyBranchName(name: string): string {
  if (!name) return "";
  return name
    .toLowerCase()
    .replace(/^freenow\s+/i, "")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export const DEFAULT_SANCTUARIES: BranchConfig[] = [
  {
    id: "flagship-lab",
    slug: "flagship-lab",
    name: "Flagship Lab & Roastery",
    color: "#007042",
    address: "Jl. Cikini Raya No. 45, Menteng, Jakarta Pusat",
    city: "Central Jakarta",
    phone: "6281234567890",
    imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&auto=format&fit=crop&q=80",
    googleMapsUrl: "https://maps.google.com/?q=Jl.+Cikini+Raya+No.+45+Jakarta+Pusat",
    openingHours: "07:00 – 23:00 WIB",
    facilities: ["Slow Pour-Over Bar", "Micro-Batch Roastery", "Fiber Wi-Fi & Workspaces", "Pet-Friendly Garden", "Quiet Meeting Room"],
    status: "ACTIVE",
    description: "Our flagship roastery sanctuary. Experience daily slow bar pour-overs, SCA cupping profiles, and serene ambient workspaces in the heart of Menteng.",
    specialHighlight: {
      title: "Live Micro-Batch Roasting & Cupping Bar",
      badge: "Flagship Specialty",
      description: "Watch our master roasters dial in origin curves every morning, with complimentary single-origin cupping flights at our dedicated slow bar.",
      imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1000&auto=format&fit=crop&q=80",
    },
    galleryImages: [
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1000&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1000&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000&auto=format&fit=crop&q=80",
    ],
  },
  {
    id: "reserve-sanctuary",
    slug: "reserve-sanctuary",
    name: "Reserve Coffee Sanctuary",
    color: "#D2A049",
    address: "Jl. Senopati No. 88, Kebayoran Baru, Jakarta Selatan",
    city: "South Jakarta",
    phone: "6281234567890",
    imageUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&auto=format&fit=crop&q=80",
    googleMapsUrl: "https://maps.google.com/?q=Jl.+Senopati+No.+88+Jakarta",
    openingHours: "07:00 – 23:00 WIB",
    facilities: ["Espresso Reserve Bar", "Nitro Cold Brew on Tap", "Outdoor Veranda", "Artisanal Bakery Pairing", "Meeting Pods"],
    status: "ACTIVE",
    description: "An elegant urban retreat designed for tranquil mornings and focused afternoons, featuring experimental single origins and cold brew alchemy.",
    specialHighlight: {
      title: "Cold Drip Alchemy & Nitro Cascara on Tap",
      badge: "Reserve Signature",
      description: "18-hour cold extractions paired with artisanal sourdough brioches and house cascara fizz, served in an acoustically quiet garden setting.",
      imageUrl: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=1000&auto=format&fit=crop&q=80",
    },
    galleryImages: [
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1000&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1000&auto=format&fit=crop&q=80",
    ],
  },
  {
    id: "express-coffee-bar",
    slug: "express-coffee-bar",
    name: "Express Coffee Bar",
    color: "#1E3932",
    address: "SCBD Lot 11, Jl. Jend. Sudirman Kav. 52-53, Jakarta Selatan",
    city: "SCBD Jakarta",
    phone: "6281234567890",
    imageUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&auto=format&fit=crop&q=80",
    googleMapsUrl: "https://maps.google.com/?q=SCBD+Lot+11+Jakarta",
    openingHours: "07:00 – 21:00 WIB",
    facilities: ["Quick Brew Pick-up", "Cold Drip on Tap", "Grab & Go Pastry", "High-Speed Wi-Fi", "Mobile Ordering"],
    status: "ACTIVE",
    description: "High-efficiency specialty coffee bar for busy professionals. Precision espresso, rapid pour-overs, and batch-brewed reserve coffees on the go.",
    specialHighlight: {
      title: "Rapid Artisanal Extraction & Mobile Order",
      badge: "CBD Express",
      description: "Sub-two-minute specialty espresso and batch brew pick-up crafted with precision scales and temperature curves for morning commuters.",
      imageUrl: "https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=1000&auto=format&fit=crop&q=80",
    },
    galleryImages: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1000&auto=format&fit=crop&q=80",
    ],
  },
];

export const BRANCHES: Record<BranchId, BranchConfig> = {
  branch1: {
    id: "branch1",
    slug: "sunu",
    name: "Coffeehouse Lab Sunu Flagship",
    color: "#007042",
    address: "Jl. Poros Sunu No. 45, Suangga, Kec. Tallo",
    city: "Makassar",
    phone: "628553215888",
    imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&auto=format&fit=crop&q=80",
    googleMapsUrl: "https://maps.google.com/?q=Jl.+Poros+Sunu+Makassar",
    openingHours: "07:00 - 23:00 WITA",
    facilities: ["Slow Pour-Over Bar", "Micro-Batch Roastery", "Fiber Wi-Fi & Workspaces", "Pet-Friendly Garden", "Quiet Meeting Pods"],
    status: "ACTIVE",
    description: "Flagship roastery sanctuary featuring live single-origin cuppings, artisan espresso bar creations, and serene workspaces.",
    specialHighlight: {
      title: "Live Micro-Batch Roasting & Cupping Bar",
      badge: "Flagship Signature",
      description: "Experience daily single-origin cuppings and watch our roasters dial in origin curves every morning.",
      imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1000&auto=format&fit=crop&q=80"
    },
    galleryImages: [
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1000&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1000&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=1000&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1000&auto=format&fit=crop&q=80"
    ],
    loginId: "cabang1",
    password: "cabang123"
  },
  branch2: {
    id: "branch2",
    slug: "kewargaan",
    name: "Coffeehouse Lab Kewargaan Sanctuary",
    color: "#D2A049",
    address: "Jl. Kewargaan No. 28, Bua Kana, Kec. Rappocini",
    city: "Makassar",
    phone: "628553215888",
    imageUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&auto=format&fit=crop&q=80",
    googleMapsUrl: "https://maps.google.com/?q=Coffeehouse+Lab+Kewargaan+Makassar",
    openingHours: "07:00 - 23:00 WITA",
    facilities: ["Espresso Reserve Bar", "High-Speed Wi-Fi", "Power Outlets Every Table", "Community Long Table", "Artisan Bakery Pairing"],
    status: "ACTIVE",
    description: "An aesthetic urban retreat designed for tranquil mornings and productive afternoons with nitro cold brew on tap and single origins.",
    specialHighlight: {
      title: "Nitro Cold Brew & Reserve Espresso Bar",
      badge: "Community Favorite",
      description: "18-hour cold extractions paired with artisanal sourdough brioches and house cascara fizzes in a cozy setting.",
      imageUrl: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=1000&auto=format&fit=crop&q=80"
    },
    galleryImages: [
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1000&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1000&auto=format&fit=crop&q=80"
    ],
    loginId: "cabang2",
    password: "cabang123"
  },
  branch3: {
    id: "branch3",
    slug: "perintis",
    name: "Coffeehouse Lab Perintis Slow Bar",
    color: "#1E3932",
    address: "Jl. Perintis Kemerdekaan KM. 10 No. 12",
    city: "Makassar",
    phone: "628553215888",
    imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&auto=format&fit=crop&q=80",
    googleMapsUrl: "https://maps.google.com/?q=Jl.+Perintis+Kemerdekaan+Makassar",
    openingHours: "07:00 - 23:00 WITA",
    facilities: ["Slow Bar Experience", "Air Conditioned Lounge", "Fiber Wi-Fi", "Spacious Parking", "Near UNHAS Campus"],
    status: "ACTIVE",
    description: "Favorite student and academic retreat near UNHAS Tamalanrea. Specialty pour-overs, cold drip alchemy, and wholesome bakery pairings.",
    specialHighlight: {
      title: "Student Specialty Brew Flight",
      badge: "Student Friendly",
      description: "Exclusive origin brew flight & pastry pairing special for university students with valid student ID.",
      imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1000&auto=format&fit=crop&q=80"
    },
    galleryImages: [
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1000&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1000&auto=format&fit=crop&q=80"
    ],
    loginId: "cabang3",
    password: "cabang123"
  },
  branch4: {
    id: "branch4",
    slug: "hertasning",
    name: "Coffeehouse Lab Hertasning Veranda",
    color: "#8D644B",
    address: "Jl. Letjen Hertasning No. 25, Kassi-Kassi",
    city: "Makassar",
    phone: "628553215888",
    imageUrl: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1200&auto=format&fit=crop&q=80",
    googleMapsUrl: "https://maps.google.com/?q=Jl.+Letjen+Hertasning+Makassar",
    openingHours: "07:00 - 23:00 WITA",
    facilities: ["Open-Air Veranda", "AC Quiet Room", "Free Wi-Fi", "Car Parking", "Sunset Coffee Lounge"],
    status: "ACTIVE",
    description: "Relaxed open-air veranda in Hertasning. Enjoy handcrafted pour-overs, signature cascara tonics, and artisanal baked croissants with the evening breeze.",
    specialHighlight: {
      title: "Veranda Sunset Slow Bar & Cascara Tonics",
      badge: "Evening Lounge",
      description: "Shaded terrace seating ideal for sunset cuppings, iced cascara spritzers, and butter croissants.",
      imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&auto=format&fit=crop&q=80"
    },
    galleryImages: [
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1000&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&auto=format&fit=crop&q=80"
    ],
    loginId: "cabang4",
    password: "cabang123"
  },
  branch5: {
    id: "branch5",
    slug: "alauddin",
    name: "Coffeehouse Lab Alauddin Roastery",
    color: "#016241",
    address: "Jl. Sultan Alauddin No. 102, Mangasa",
    city: "Makassar",
    phone: "628553215888",
    imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&auto=format&fit=crop&q=80",
    googleMapsUrl: "https://maps.google.com/?q=Jl.+Sultan+Alauddin+Makassar",
    openingHours: "Coming Soon (08:00 - 22:00 WITA)",
    facilities: ["Roastery Bar", "AC Workspace", "Fast Wi-Fi", "Garden Patio"],
    status: "COMING_SOON",
    description: "Our newest Coffeehouse Lab sanctuary coming soon to Alauddin & Gowa with grand opening bean flights and tasting sessions!",
    specialHighlight: {
      title: "Grand Opening Origin Tasting & Pour-Over Flight",
      badge: "Opening Soon",
      description: "Join us on opening day for complimentary single-origin cupping flights and specialty espresso cards.",
      imageUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1000&auto=format&fit=crop&q=80"
    },
    galleryImages: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&auto=format&fit=crop&q=80"
    ],
    loginId: "cabang5",
    password: "cabang123"
  },
};

export function getBranch(idOrSlug: string): BranchConfig | null {
  if (!idOrSlug) return null;
  const direct = BRANCHES[idOrSlug as BranchId];
  if (direct) return direct;

  const normalized = idOrSlug.toLowerCase().trim();
  const list = Object.values(BRANCHES);
  return (
    list.find(
      (b) =>
        b.slug?.toLowerCase() === normalized ||
        b.id.toLowerCase() === normalized ||
        slugifyBranchName(b.name) === normalized ||
        b.name.toLowerCase() === normalized
    ) ?? null
  );
}
