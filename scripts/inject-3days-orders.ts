import { redis, getAllProducts, getBranches, Order } from "../src/lib/redis";

const CUSTOMER_NAMES = [
  "Aria Pratama",
  "Dimas Setiawan",
  "Maya Anggraini",
  "Reza Fahlevi",
  "Clarissa Wijaya",
  "Nadia Safitri",
  "Budi Santoso",
  "Jessica Tan",
  "Kevin Adrian",
  "Sarah Lestari",
  "Fajar Nugraha",
  "Tiara Putri",
  "Arif Hidayat",
  "Rina Amelia",
  "Gavin Alexander",
  "Dewi Kartika",
  "Farhan Maulana",
  "Steffanie Chen",
  "Bayu Wicaksono",
  "Anindya Kusuma"
];

const ORDER_NOTES = [
  "",
  "",
  "Less sweet, please",
  "Oat milk substitute",
  "Extra hot",
  "Dine-in table 3",
  "Takeaway / pack separately",
  "Extra shot espresso",
  ""
];

async function runInjection() {
  console.log("Connecting to database and fetching products & branches...");
  const [products, branches] = await Promise.all([
    getAllProducts(),
    getBranches(),
  ]);

  const availableProducts = products.filter((p) => p.isAvailable);
  if (availableProducts.length === 0) {
    console.error("❌ No available products found in database.");
    process.exit(1);
  }

  const branchList = branches.length > 0 ? branches : [{ id: "flagship-lab", name: "Flagship Lab & Roastery" }];
  console.log(`Found ${availableProducts.length} active products and ${branchList.length} branches.`);

  // Days: 0 (Today), 1 (Yesterday), 2 (2 days ago)
  const daysOffset = [0, 1, 2];
  const ordersPerDay = 10;
  let totalCreated = 0;

  console.log(`\nStarting injection of ${ordersPerDay} orders per day across 3 days (Total: ${ordersPerDay * daysOffset.length})...\n`);

  for (const dayOffset of daysOffset) {
    const baseDate = new Date();
    baseDate.setDate(baseDate.getDate() - dayOffset);
    const dateFormatted = baseDate.toISOString().slice(0, 10);
    console.log(`--- Injecting 10 orders for: ${dateFormatted} (${dayOffset === 0 ? "Today" : dayOffset === 1 ? "Yesterday" : "2 Days Ago"}) ---`);

    for (let i = 0; i < ordersPerDay; i++) {
      // Order items: 1 to 3 items
      const numItems = Math.floor(Math.random() * 3) + 1;
      const items = [];
      let subtotal = 0;

      for (let j = 0; j < numItems; j++) {
        const product = availableProducts[Math.floor(Math.random() * availableProducts.length)];
        const quantity = Math.floor(Math.random() * 2) + 1;
        
        let selectedToppings: string[] = [];
        if (product.toppings && product.toppings.length > 0 && Math.random() > 0.6) {
          const topping = product.toppings[Math.floor(Math.random() * product.toppings.length)];
          selectedToppings.push(topping.name);
        }

        items.push({
          productId: product.id,
          productName: product.name,
          quantity,
          unitPrice: product.price,
          selectedToppings,
        });
        subtotal += product.price * quantity;
      }

      // POS vs Online (60% POS, 40% Online)
      const isPosOrder = Math.random() > 0.4;
      const branch = branchList[Math.floor(Math.random() * branchList.length)].id;
      
      // Distribute time between 08:00 and 21:00
      const orderDate = new Date(baseDate);
      const hour = 8 + Math.floor((i / ordersPerDay) * 13) + (Math.floor(Math.random() * 2) - 1);
      const safeHour = Math.min(Math.max(hour, 8), 21);
      const minute = Math.floor(Math.random() * 60);
      const second = Math.floor(Math.random() * 60);
      orderDate.setHours(safeHour, minute, second, 0);

      const randomStr = Math.random().toString(36).slice(2, 7).toUpperCase();
      const dateIdPart = orderDate.toISOString().slice(0, 10).replace(/-/g, "");
      const orderId = `FN-${dateIdPart}-${randomStr}`;

      const globalOrderCount = await redis.incr("store_settings:order_count");
      const orderNumber = `TRX-${globalOrderCount.toString().padStart(4, "0")}`;

      const customerName = CUSTOMER_NAMES[Math.floor(Math.random() * CUSTOMER_NAMES.length)];
      const customerWhatsapp = `08${Math.floor(100000000 + Math.random() * 900000000)}`;
      const orderNotes = ORDER_NOTES[Math.floor(Math.random() * ORDER_NOTES.length)];

      const newOrder: Order = {
        id: orderId,
        orderNumber,
        customerName,
        customerWhatsapp,
        orderNotes: orderNotes || undefined,
        status: "PAID",
        subtotal,
        discountAmount: 0,
        totalAmount: subtotal,
        items,
        branch,
        isPosOrder,
        xenditInvoiceId: !isPosOrder ? `inv_mock_${Date.now()}_${i}` : undefined,
        createdAt: orderDate.toISOString(),
      };

      await redis.set(`order:${orderId}`, newOrder);
      await redis.lpush("orders:all", orderId);

      totalCreated++;
      console.log(`  ✓ [${orderNumber}] ${orderDate.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })} | ${isPosOrder ? "POS" : "ONLINE"} | ${branch} | Rp ${subtotal.toLocaleString("id-ID")} (${items.length} items) - ${customerName}`);
    }
    console.log("");
  }

  console.log(`🎉 Successfully injected ${totalCreated} PAID transactions into Upstash Redis!`);
}

runInjection().catch((err) => {
  console.error("❌ Injection error:", err);
  process.exit(1);
});
