import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

async function main() {
  const { seedInstagramPosts } = await import('./src/lib/redis.js');
  console.log("Seeding Instagram via Redis...");
  await seedInstagramPosts();
  console.log("Done!");
}

main().catch(console.error);
