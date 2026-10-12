import { getAllProducts, getCategories, getAllToppings, getGlobalSettings } from "@/lib/redis";
import ProductListClient from "./ProductListClient";

export const dynamic = "force-dynamic";

export default async function AdminProduk() {
  const products = await getAllProducts();
  const categories = await getCategories();
  const toppings = await getAllToppings();
  const globalSettings = await getGlobalSettings();

  // Sort products newest first based on createdAt
  const sortedProducts = products.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return <ProductListClient 
    initialProducts={sortedProducts} 
    initialCategories={categories} 
    initialToppings={toppings} 
    initialGlobalSettings={globalSettings}
  />;
}
