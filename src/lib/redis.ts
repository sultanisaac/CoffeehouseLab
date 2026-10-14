import { Redis } from "@upstash/redis";
import { BRANCHES, BranchConfig, BranchId, DEFAULT_SANCTUARIES, slugifyBranchName } from "./branches";

// Upstash Redis client singleton
export const redis = new Redis({
  url: process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "",
  token: process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "",
});

async function mgetInChunks<T>(keys: string[], chunkSize = 100): Promise<(T | null)[]> {
  const results: (T | null)[] = [];
  for (let i = 0; i < keys.length; i += chunkSize) {
    const chunk = keys.slice(i, i + chunkSize);
    const chunkResults = await redis.mget<T[]>(...chunk);
    results.push(...chunkResults);
  }
  return results;
}

// ── Key Conventions ──────────────────────────────────────────────────────────
// products:all          → string[] of product IDs
// product:{id}          → Product object
// orders:all            → string[] of order IDs
// order:{id}            → Order object
// bundles:all           → string[] of bundle IDs
// bundle:{id}           → Bundle object

// ── Types ────────────────────────────────────────────────────────────────────

export type Category = string; // Was "ICE_CREAM" | "BREAD" | "PIZZA" | "CAKE" | "MILKSHAKE"
export interface DynamicCategory {
  id: string; // e.g. "ICE_CREAM", "BREAD", etc.
  name: string; // e.g. "Es Krim"
  emoji: string; // e.g. "🍦"
  bgColor?: string; // Optional gradient or background color
  order: number; // Sorting order
}
export type OrderStatus = "PENDING" | "PAID" | "PROCESSING" | "DELIVERED" | "CANCELLED";


export interface Topping {
  id: string;
  name: string;
  price: number;
  emoji: string;
  isAvailable?: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  originalPrice?: number;
  description: string;
  imageUrl: string;
  isAvailable: boolean;
  isFeatured: boolean;
  toppings: Topping[];
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  selectedToppings: string[];
}

export interface Order {
  id: string;
  orderNumber?: string;
  customerName: string;
  customerWhatsapp: string;
  orderNotes?: string;
  promoCode?: string;
  subtotal: number;
  discountAmount: number;
  totalAmount: number;
  status: OrderStatus;
  xenditInvoiceId?: string;
  xenditInvoiceUrl?: string;
  items: OrderItem[];
  createdAt: string;
  // POS branch tracking
  branch?: string;
  isPosOrder?: boolean;
}

export interface Bundle {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  imageUrl: string;
  isActive: boolean;
  items: string[];
  createdAt: string;
}

// ── Global Settings ────────────────────────────────────────────────────────────

export interface PromoPopupSettings {
  isActive: boolean;
  imageUrl?: string;
  title: string;
  description: string;
  buttonText: string;
  buttonUrl?: string;
}

export interface PromoListItem {
  icon: string;
  text: string;
  isHighlight?: boolean;
}

export interface EventPromoSettings {
  isActive: boolean;
  subtitle: string;
  title: string;
  imageUrl: string;
  badgeIcon: string;
  badgeText: string;
  heading: string;
  description: string;
  promoItems: PromoListItem[];
  locationName: string;
  locationText: string;
  locationUrl: string;
  timeName: string;
  timeText: string;
  reminderText: string;
  hashtags: string;
}

export interface AboutSettings {
  storyTitle: string;
  storyHighlight: string;
  storyParagraph1: string;
  storyParagraph2: string;
  storyParagraph3: string;
  storyImage: string;
}

export interface GlobalSettings {
  promoPopup?: PromoPopupSettings;
  eventPromo?: EventPromoSettings;
  aboutSettings?: AboutSettings;
  customBulkBoxPrice?: number;
}

export async function getGlobalSettings(): Promise<GlobalSettings> {
  const settings = await redis.get<GlobalSettings>("store_settings:global");
  if (!settings) {
    return {};
  }
  return settings;
}

export async function setGlobalSettings(settings: GlobalSettings): Promise<GlobalSettings> {
  await redis.set("store_settings:global", settings);
  return settings;
}

// ── Category Operations ───────────────────────────────────────────────────────

export async function getCategories(): Promise<DynamicCategory[]> {
  const ids = await redis.lrange<string>("categories:all", 0, -1);
  if (!ids || ids.length === 0) {
    // Seed initial categories if none exist (for backward compatibility during migration)
    const seedCategories: DynamicCategory[] = [
      { id: "ICE_CREAM", name: "Es Krim", emoji: "🍦", order: 1, bgColor: "linear-gradient(135deg, rgba(139,213,255,0.12), rgba(200,240,255,0.06))" },
      { id: "BREAD", name: "Roti", emoji: "🍞", order: 2, bgColor: "linear-gradient(135deg, rgba(230,200,160,0.12), rgba(245,225,195,0.06))" },
      { id: "PIZZA", name: "Pizza", emoji: "🍕", order: 3, bgColor: "linear-gradient(135deg, rgba(255,180,180,0.12), rgba(255,220,220,0.06))" },
      { id: "CAKE", name: "Kue", emoji: "🍰", order: 4, bgColor: "linear-gradient(135deg, rgba(255,200,220,0.12), rgba(255,230,240,0.06))" },
      { id: "MILKSHAKE", name: "Minuman", emoji: "🥤", order: 5, bgColor: "linear-gradient(135deg, rgba(200,255,200,0.12), rgba(230,255,230,0.06))" },
    ];
    for (const cat of seedCategories) {
      await saveCategory(cat);
    }
    return seedCategories;
  }
  const categories = await mgetInChunks<DynamicCategory>(ids.map((id) => `category:${id}`));
  return (categories.filter(Boolean) as DynamicCategory[]).sort((a, b) => a.order - b.order);
}

export async function saveCategory(category: DynamicCategory): Promise<DynamicCategory> {
  const isNew = !(await redis.get(`category:${category.id}`));
  await redis.set(`category:${category.id}`, category);
  if (isNew) {
    await redis.lpush("categories:all", category.id);
  }
  return category;
}

export async function deleteCategory(id: string): Promise<void> {
  await redis.del(`category:${id}`);
  await redis.lrem("categories:all", 0, id);
}

// ── Topping Operations ────────────────────────────────────────────────────────

export async function getAllToppings(): Promise<Topping[]> {
  const ids = await redis.lrange<string>("toppings:all", 0, -1);
  if (!ids || ids.length === 0) {
    // Seed initial toppings if none exist
    const seedToppings: Topping[] = [
      { id: "ic1", name: "Choco Chips", price: 3000, emoji: "🍫" },
      { id: "ic2", name: "Oreo Crumbs", price: 4000, emoji: "🍪" },
      { id: "ic3", name: "Kacang Sangrai", price: 3000, emoji: "🥜" },
      { id: "ic4", name: "Saus Karamel", price: 3000, emoji: "🍯" },
      { id: "bd1", name: "Keju Parut", price: 5000, emoji: "🧀" },
      { id: "bd2", name: "Meses Cokelat", price: 4000, emoji: "🍫" },
      { id: "bd3", name: "Abon Sapi", price: 7000, emoji: "🥩" },
      { id: "pz1", name: "Ekstra Mozzarella", price: 10000, emoji: "🧀" },
      { id: "pz2", name: "Sosis Sapi", price: 8000, emoji: "🌭" },
      { id: "pz3", name: "Pepperoni", price: 12000, emoji: "🍕" },
      { id: "pz4", name: "Jamur", price: 6000, emoji: "🍄" },
      { id: "ck1", name: "Buah Ceri", price: 5000, emoji: "🍒" },
      { id: "ck2", name: "Cokelat Serut", price: 6000, emoji: "🍫" },
      { id: "ck3", name: "Kacang Mede", price: 8000, emoji: "🥜" },
      { id: "ms1", name: "Boba", price: 4000, emoji: "🧋" },
      { id: "ms2", name: "Whipped Cream", price: 5000, emoji: "🍦" },
      { id: "ms3", name: "Cincau", price: 3000, emoji: "🌿" },
    ];
    for (const top of seedToppings) {
      await saveTopping(top);
    }
    return seedToppings;
  }
  const toppings = await mgetInChunks<Topping>(ids.map((id) => `topping:${id}`));
  return toppings.filter(Boolean) as Topping[];
}

export async function saveTopping(topping: Topping): Promise<Topping> {
  const isNew = !(await redis.get(`topping:${topping.id}`));
  await redis.set(`topping:${topping.id}`, topping);
  if (isNew) {
    await redis.lpush("toppings:all", topping.id);
  }
  return topping;
}

export async function deleteTopping(id: string): Promise<void> {
  await redis.del(`topping:${id}`);
  await redis.lrem("toppings:all", 0, id);
}

// ── Product Operations ────────────────────────────────────────────────────────
export async function getAllProducts(): Promise<Product[]> {
  const ids = await redis.lrange<string>("products:all", 0, -1);
  if (!ids || ids.length === 0) return [];
  const products = await mgetInChunks<Product>(ids.map((id) => `product:${id}`));
  return products.filter(Boolean) as Product[];
}

export async function getProductById(id: string): Promise<Product | null> {
  return redis.get<Product>(`product:${id}`);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const all = await getAllProducts();
  return all.filter((p) => p.isFeatured && p.isAvailable);
}

export async function getProductsByCategory(category: Category): Promise<Product[]> {
  const all = await getAllProducts();
  return all.filter((p) => p.category === category && p.isAvailable);
}

export async function createProduct(product: Omit<Product, "id" | "createdAt">): Promise<Product> {
  const id = `prod_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const newProduct: Product = { ...product, id, createdAt: new Date().toISOString() };
  await redis.set(`product:${id}`, newProduct);
  await redis.lpush("products:all", id);
  return newProduct;
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<Product | null> {
  const existing = await getProductById(id);
  if (!existing) return null;
  const updated = { ...existing, ...updates };
  await redis.set(`product:${id}`, updated);
  return updated;
}

export async function deleteProduct(id: string): Promise<void> {
  await redis.del(`product:${id}`);
  await redis.lrem("products:all", 0, id);
}

// ── Order Operations ──────────────────────────────────────────────────────────

export async function createOrder(order: Omit<Order, "id" | "createdAt" | "orderNumber">): Promise<Order> {
  const randomStr = Math.random().toString(36).slice(2, 7).toUpperCase();
  const id = `FN-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${randomStr}`;
  
  const globalOrderCount = await redis.incr("store_settings:order_count");
  const orderNumber = `TRX-${globalOrderCount.toString().padStart(4, "0")}`;
  
  const newOrder: Order = { ...order, id, orderNumber, createdAt: new Date().toISOString() };
  await redis.set(`order:${id}`, newOrder);
  await redis.lpush("orders:all", id);
  return newOrder;
}

export async function getOrderById(id: string): Promise<Order | null> {
  return redis.get<Order>(`order:${id}`);
}

export async function getAllOrders(): Promise<Order[]> {
  const ids = await redis.lrange<string>("orders:all", 0, -1);
  if (!ids || ids.length === 0) return [];
  const orders = await mgetInChunks<Order>(ids.map((id) => `order:${id}`));
  return orders.filter(Boolean) as Order[];
}

export async function updateOrderStatus(id: string, status: OrderStatus): Promise<void> {
  const order = await getOrderById(id);
  if (order) await redis.set(`order:${id}`, { ...order, status });
}

export async function updateOrder(id: string, updates: Partial<Order>): Promise<void> {
  const order = await getOrderById(id);
  if (order) await redis.set(`order:${id}`, { ...order, ...updates });
}



// ── Branch Operations ─────────────────────────────────────────────────────────

export async function getBranches(): Promise<BranchConfig[]> {
  try {
    const deletedIds = (await redis.smembers("branches:deleted")) || [];
    let dynamicIds = (await redis.lrange<string>("branches:all", 0, -1)) || [];

    // Auto-seed Coffeehouse Lab sanctuaries if Redis branches:all is empty
    if (dynamicIds.length === 0) {
      for (const sanctuary of DEFAULT_SANCTUARIES) {
        await redis.srem("branches:deleted", sanctuary.id);
        if (sanctuary.slug) await redis.srem("branches:deleted", sanctuary.slug);
        await redis.set(`branch:${sanctuary.id}`, sanctuary);
        await redis.rpush("branches:all", sanctuary.id);
      }
      dynamicIds = (await redis.lrange<string>("branches:all", 0, -1)) || [];
    }

    const allIds = Array.from(new Set(dynamicIds)).filter(
      (id) => !deletedIds.includes(id)
    );

    const branches = await Promise.all(
      allIds.map(async (key) => {
        const stored = await redis.get<BranchConfig>(`branch:${key}`);
        const fallback = DEFAULT_SANCTUARIES.find((s) => s.id === key || s.slug === key);
        const branch = stored || fallback;
        if (!branch) return null;
        return {
          ...branch,
          slug: branch.slug || slugifyBranchName(branch.name) || branch.id,
        };
      })
    );

    const activeBranches = branches.filter(Boolean) as BranchConfig[];
    return activeBranches.length > 0 ? activeBranches : DEFAULT_SANCTUARIES;
  } catch (error: any) {
    if (error?.digest === "DYNAMIC_SERVER_USAGE") {
      throw error;
    }
    console.error("[GET_BRANCHES_REDIS_ERROR]", error);
    return DEFAULT_SANCTUARIES;
  }
}

export async function getBranch(idOrSlug: string): Promise<BranchConfig | null> {
  if (!idOrSlug) return null;
  const trimmed = idOrSlug.trim();
  const normalized = trimmed.toLowerCase();

  try {
    const deletedIds = (await redis.smembers("branches:deleted")) || [];
    if (deletedIds.some((d) => d.toLowerCase() === normalized)) {
      return null;
    }

    // 1. Direct key lookup by ID
    const stored = await redis.get<BranchConfig>(`branch:${trimmed}`);
    if (stored) {
      if (deletedIds.includes(stored.id)) return null;
      return {
        ...stored,
        slug: stored.slug || slugifyBranchName(stored.name) || stored.id,
      };
    }

    // 2. Direct lookup in DEFAULT_SANCTUARIES
    const defaultSanctuary = DEFAULT_SANCTUARIES.find(
      (s) => s.id.toLowerCase() === normalized || s.slug?.toLowerCase() === normalized
    );
    if (defaultSanctuary && !deletedIds.includes(defaultSanctuary.id)) {
      return {
        ...defaultSanctuary,
        slug: defaultSanctuary.slug || slugifyBranchName(defaultSanctuary.name) || defaultSanctuary.id,
      };
    }

    // 3. Fallback scan all active branches to match slug, ID, or name
    const allBranches = await getBranches();
    const found = allBranches.find(
      (b) =>
        b.slug?.toLowerCase() === normalized ||
        b.id.toLowerCase() === normalized ||
        slugifyBranchName(b.name) === normalized ||
        b.name.toLowerCase() === normalized
    );

    return found ?? null;
  } catch (error: any) {
    if (error?.digest === "DYNAMIC_SERVER_USAGE") {
      throw error;
    }
    console.error("[GET_BRANCH_REDIS_ERROR]", error);
    const defaultSanctuary = DEFAULT_SANCTUARIES.find(
      (s) => s.id.toLowerCase() === normalized || s.slug?.toLowerCase() === normalized
    );
    return defaultSanctuary ?? null;
  }
}

export async function saveBranch(branch: BranchConfig): Promise<BranchConfig> {
  const prepared: BranchConfig = {
    ...branch,
    slug: branch.slug ? slugifyBranchName(branch.slug) : slugifyBranchName(branch.name) || branch.id,
  };

  await redis.srem("branches:deleted", prepared.id);
  if (prepared.slug) {
    await redis.srem("branches:deleted", prepared.slug);
  }

  await redis.set(`branch:${prepared.id}`, prepared);

  const existingIds = (await redis.lrange<string>("branches:all", 0, -1)) || [];
  if (!existingIds.includes(prepared.id)) {
    await redis.rpush("branches:all", prepared.id);
  }
  return prepared;
}

export async function deleteBranch(id: string): Promise<void> {
  const existing = await getBranch(id);
  await redis.del(`branch:${id}`);
  await redis.lrem("branches:all", 0, id);
  await redis.sadd("branches:deleted", id);
  if (existing?.slug) {
    await redis.sadd("branches:deleted", existing.slug);
  }
}

// ── Career Operations ─────────────────────────────────────────────────────────

export interface Career {
  id: string; // use a slug as ID, e.g. "store-crew-barista"
  title: string;
  type: string;
  location: string;
  description: string;
  requirements: string[];
  isActive: boolean;
  createdAt: string;
  imageUrl?: string;
}

export async function getAllCareers(): Promise<Career[]> {
  const ids = await redis.lrange<string>("careers:all", 0, -1);
  const seedCareers: Career[] = [
      {
        id: "specialty-barista",
        title: "Specialty Coffee Barista",
        type: "Full Time / Part Time",
        location: "Cikini, Central Jakarta",
        description: "Crafting exceptional espresso extractions, dialing in single origin pour overs, and delivering mindful, warm sanctuary hospitality.",
        requirements: [
          "Passion for specialty coffee and sensory cupping",
          "Experience with commercial espresso machines and manual brewing is preferred",
          "Warm communication and hospitable demeanor",
          "Enthusiasm to grow within our Coffee Master certification pathway",
        ],
        isActive: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: "roastery-lab-apprentice",
        title: "Roastery Lab Apprentice & QC Assistant",
        type: "Full Time",
        location: "Cikini, Central Jakarta",
        description: "Assisting our Head Roaster with Giesen drum roasting batches, green bean moisture evaluation, daily sensory cuppings, and packaging logistics.",
        requirements: [
          "Keen sensory palate and attention to thermodynamic detail",
          "Physical stamina for green bean handling and inventory",
          "Disciplined workspace cleanliness adhering to SCA standards",
          "Basic coffee roasting theory or strong enthusiasm to be trained",
        ],
        isActive: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: "cafe-shift-lead",
        title: "Cafe Shift Lead & Hospitality Supervisor",
        type: "Full Time",
        location: "Cikini, Central Jakarta",
        description: "Supervising daily sanctuary floor operations, mentoring junior baristas, ensuring seamless guest experiences, and maintaining beverage quality consistency.",
        requirements: [
          "Minimum 2 years experience in specialty cafe operations",
          "Demonstrated leadership and team mentoring abilities",
          "High standards for bar cleanliness, inventory, and equipment care",
          "Strong hospitality ethos and attention to guest comfort",
        ],
        isActive: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: "pastry-culinary-specialist",
        title: "Artisanal Pastry & Food Specialist",
        type: "Full Time",
        location: "Cikini, Central Jakarta",
        description: "Baking fresh artisanal brioche, sourdough items, and handcrafted pastries designed to pair harmoniously with our coffee roast spectrum.",
        requirements: [
          "Background in artisanal baking or pastry preparation",
          "Familiarity with temperature control, proofing, and presentation",
          "Food safety discipline and kitchen hygiene standards",
          "Enthusiasm for food and coffee pairing craft",
        ],
        isActive: true,
        createdAt: new Date().toISOString(),
      },
    ];
  if (!ids || ids.length === 0) {
    for (const career of seedCareers) {
      await saveCareer(career);
    }
    return seedCareers;
  }
  const careers = await mgetInChunks<Career>(ids.map((id) => `career:${id}`));
  const validCareers = careers.filter(Boolean) as Career[];

  // Auto-upgrade legacy bakery careers to Coffeehouse Lab positions
  if (validCareers.some((c) => c.location?.includes("Makassar") || c.description?.includes("FreeNow"))) {
    for (const oldId of ids) {
      await deleteCareer(oldId);
    }
    for (const career of seedCareers) {
      await saveCareer(career);
    }
    return seedCareers;
  }

  return validCareers;
}

export async function getCareerById(id: string): Promise<Career | null> {
  return redis.get<Career>(`career:${id}`);
}

export async function saveCareer(career: Career): Promise<Career> {
  const isNew = !(await redis.get(`career:${career.id}`));
  await redis.set(`career:${career.id}`, career);
  if (isNew) {
    await redis.lpush("careers:all", career.id);
  }
  return career;
}

export async function deleteCareer(id: string): Promise<void> {
  await redis.del(`career:${id}`);
  await redis.lrem("careers:all", 0, id);
}

// ── Testimonial Operations ────────────────────────────────────────────────────

export interface Testimonial {
  id: string;
  name: string;
  review: string;
  rating: number; // 1-5
  source?: string;
  avatarUrl?: string;
  isActive: boolean;
  createdAt: string;
}

export async function getAllTestimonials(): Promise<Testimonial[]> {
  const ids = await redis.lrange<string>("testimonials:all", 0, -1);
  if (!ids || ids.length === 0) return [];
  const testimonials = await mgetInChunks<Testimonial>(ids.map((id) => `testimonial:${id}`));
  return testimonials.filter(Boolean) as Testimonial[];
}

export async function getTestimonialById(id: string): Promise<Testimonial | null> {
  return redis.get<Testimonial>(`testimonial:${id}`);
}

export async function saveTestimonial(testimonial: Testimonial): Promise<Testimonial> {
  const isNew = !(await redis.get(`testimonial:${testimonial.id}`));
  await redis.set(`testimonial:${testimonial.id}`, testimonial);
  if (isNew) {
    await redis.lpush("testimonials:all", testimonial.id);
  }
  return testimonial;
}

export async function deleteTestimonial(id: string): Promise<void> {
  await redis.del(`testimonial:${id}`);
  await redis.lrem("testimonials:all", 0, id);
}

// ── Instagram Operations ──────────────────────────────────────────────────────

export interface InstagramPost {
  id: string;
  imageUrl: string;
  color: string;
  order: number;
}

export async function getInstagramPosts(): Promise<InstagramPost[]> {
  const ids = await redis.lrange<string>("instagram:all", 0, -1);
  if (!ids || ids.length === 0) return [];
  const posts = await mgetInChunks<InstagramPost>(ids.map((id) => `instagram:${id}`));
  return (posts.filter(Boolean) as InstagramPost[]).sort((a, b) => a.order - b.order);
}

export async function saveInstagramPost(post: Omit<InstagramPost, "id">): Promise<InstagramPost> {
  const id = `ig_${Date.now()}`;
  const newPost = { ...post, id };
  await redis.set(`instagram:${id}`, newPost);
  await redis.lpush("instagram:all", id);
  return newPost;
}

export async function deleteInstagramPost(id: string): Promise<void> {
  await redis.del(`instagram:${id}`);
  await redis.lrem("instagram:all", 0, id);
}

export async function seedInstagramPosts(): Promise<void> {
  const existingIds = await redis.lrange<string>("instagram:all", 0, -1);
  if (existingIds && existingIds.length > 0) {
    for (const id of existingIds) {
      await redis.del(`instagram:${id}`);
    }
    await redis.del("instagram:all");
  }

  const mockPosts = [
    { imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80", color: "#F5F7FB", order: 6 },
    { imageUrl: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&q=80", color: "#F5F7FB", order: 7 },
    { imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80", color: "#F5F7FB", order: 8 },
  ];

  for (const post of mockPosts) {
    await saveInstagramPost(post);
  }
}

// ── Event & Promo Operations ──────────────────────────────────────────────────

export interface EventPromoItem {
  id: string;
  title: string;
  subtitle?: string;
  badgeIcon?: string;
  badgeText?: string;
  heading?: string;
  imageUrl: string;
  description: string;
  locationName?: string;
  locationText?: string;
  locationUrl?: string;
  timeName?: string;
  timeText?: string;
  reminderText?: string;
  hashtags?: string;
  isActive: boolean;
  createdAt: string;
}

export async function getAllEventPromos(): Promise<EventPromoItem[]> {
  const ids = await redis.lrange<string>("event_promos:all", 0, -1);
  if (!ids || ids.length === 0) {
    // Check if there was an old single eventPromo in globalSettings
    const globalSettings = await getGlobalSettings();
    const oldPromo = globalSettings?.eventPromo;

    const seedPromo: EventPromoItem = {
      id: "cikini-flagship-opening",
      subtitle: oldPromo?.subtitle || "Special Event & Seasonal Tasting",
      title: oldPromo?.title || "EXCLUSIVE LAB EXPERIENCES ☕✨",
      imageUrl: oldPromo?.imageUrl || "/hero-section/Fajar.jpeg",
      badgeIcon: oldPromo?.badgeIcon || "☕",
      badgeText: oldPromo?.badgeText || "FLAGSHIP OPENING",
      heading: oldPromo?.heading || "Flagship Sanctuary Cikini is Officially Open! 🎉",
      description: oldPromo?.description || "Experience our artisanal single-origin pour-over bar, slow brew alchemy, and specialty coffee tasting flight.\n\nEnjoy our opening celebration offer:\n• Complimentary Single Origin Filter Tasting with any Pour-Over Order! 🎁",
      locationName: oldPromo?.locationName || "Location",
      locationText: oldPromo?.locationText || "Jl. Cikini Raya No. 45, Menteng, Central Jakarta, DKI Jakarta 10330",
      locationUrl: oldPromo?.locationUrl || "https://maps.google.com/?q=Jl.+Cikini+Raya+No.+45+Menteng+Jakarta+Pusat",
      timeName: oldPromo?.timeName || "Operating Hours",
      timeText: oldPromo?.timeText || "07:00 AM – 11:00 PM WIB\nDaily",
      reminderText: oldPromo?.reminderText || "Visit our slow bar or book your table early. We look forward to welcoming you! ☕",
      hashtags: oldPromo?.hashtags || "#CoffeehouseLab #SpecialtyCoffee #JakartaRoastery",
      isActive: oldPromo?.isActive ?? true,
      createdAt: new Date().toISOString(),
    };

    await saveEventPromo(seedPromo);
    return [seedPromo];
  }
  const items = await mgetInChunks<EventPromoItem>(ids.map((id) => `event_promo:${id}`));
  return items.filter(Boolean) as EventPromoItem[];
}

export async function getEventPromoById(id: string): Promise<EventPromoItem | null> {
  return redis.get<EventPromoItem>(`event_promo:${id}`);
}

export async function saveEventPromo(promo: EventPromoItem): Promise<EventPromoItem> {
  const isNew = !(await redis.get(`event_promo:${promo.id}`));
  await redis.set(`event_promo:${promo.id}`, promo);
  if (isNew) {
    await redis.lpush("event_promos:all", promo.id);
  }
  return promo;
}

export async function deleteEventPromo(id: string): Promise<void> {
  await redis.del(`event_promo:${id}`);
  await redis.lrem("event_promos:all", 0, id);
}

