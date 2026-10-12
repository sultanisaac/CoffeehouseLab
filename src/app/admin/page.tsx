import { getAllOrders, getAllProducts, getBranches, getCategories } from "@/lib/redis";
import { formatIDR } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight, TrendingUp, Store } from "lucide-react";
import AdminDashboardClient from "./AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [orders, products, branches, categories] = await Promise.all([
    getAllOrders(),
    getAllProducts(),
    getBranches(),
    getCategories(),
  ]);

  const allOrders = [...orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const activeProducts = products.filter((p) => p.isAvailable).length;

  return (
    <AdminDashboardClient 
      allOrders={allOrders} 
      activeProductsCount={activeProducts} 
      totalProductsCount={products.length} 
      branches={branches}
      products={products}
      categories={categories}
    />
  );
}
