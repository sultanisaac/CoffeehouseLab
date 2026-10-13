import { getAllProducts, getCategories } from "@/lib/redis";
import FeaturedMenuClient from "./FeaturedMenuClient";

export default async function FeaturedMenu() {
  const allProducts = await getAllProducts();
  const categories = await getCategories();
  const availableProducts = allProducts.filter((p) => p.isAvailable);
  const products = availableProducts.filter((p) => p.isFeatured).slice(0, 10);

  if (products.length === 0) {
    return null;
  }

  return <FeaturedMenuClient products={products} categories={categories} />;
}
