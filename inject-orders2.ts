import { redis, getAllProducts } from "./src/lib/redis";
import { BRANCHES } from "./src/lib/branches";

async function seed() {
  console.log("Fetching products...");
  const products = await getAllProducts();
  const availableProducts = products.filter((p) => p.isAvailable);
  if (availableProducts.length === 0) {
    console.error("No available products found.");
    return;
  }

  const branches = Object.keys(BRANCHES);
  
  // 0 = today, 1 = yesterday
  const days = [0, 1];
  
  const statusesToInject = ["PENDING", "PAID", "DELIVERED"] as const;

  let createdCount = 0;

  for (const dayOffset of days) {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() - dayOffset);
    console.log(`\nSeeding for date: ${targetDate.toDateString()}`);
    
    for (const branchId of branches) {
      console.log(`  Seeding branch: ${branchId}`);
      
      for (const status of statusesToInject) {
        for (let i = 0; i < 5; i++) { // Generate 5 orders for each status
          // Randomly pick 1 to 3 products
          const numItems = Math.floor(Math.random() * 3) + 1;
          const items = [];
          let subtotal = 0;
          
          for (let j = 0; j < numItems; j++) {
            const product = availableProducts[Math.floor(Math.random() * availableProducts.length)];
            const quantity = Math.floor(Math.random() * 3) + 1;
            items.push({
              productId: product.id,
              productName: product.name,
              quantity,
              unitPrice: product.price,
              selectedToppings: []
            });
            subtotal += product.price * quantity;
          }
          
          const isPosOrder = Math.random() > 0.5; // 50% chance it's POS
          const totalAmount = subtotal;
          
          // Random time during business hours (8 AM to 8 PM) on that day
          const randomHour = Math.floor(Math.random() * 12) + 8;
          const randomMinute = Math.floor(Math.random() * 60);
          targetDate.setHours(randomHour, randomMinute, 0, 0);
          
          const randomStr = Math.random().toString(36).slice(2, 7).toUpperCase();
          const dateStr = targetDate.toISOString().slice(0, 10).replace(/-/g, "");
          const id = `FN-${dateStr}-${randomStr}`;
          
          const globalOrderCount = await redis.incr("store_settings:order_count");
          const orderNumber = `TRX-${globalOrderCount.toString().padStart(4, "0")}`;
          
          const newOrder = {
            id,
            orderNumber,
            customerName: `Customer ${Math.floor(Math.random() * 10000)}`,
            customerWhatsapp: `08${Math.floor(Math.random() * 1000000000)}`,
            status,
            subtotal,
            discountAmount: 0,
            totalAmount,
            items,
            branch: branchId,
            isPosOrder,
            createdAt: targetDate.toISOString(),
          };
          
          await redis.set(`order:${id}`, newOrder);
          await redis.lpush("orders:all", id);
          createdCount++;
        }
      }
    }
  }

  console.log(`\nSuccessfully created ${createdCount} mock orders!`);
}

seed().catch(console.error);
