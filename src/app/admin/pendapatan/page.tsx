import { getAllOrders, getBranches, getAllProducts } from "@/lib/redis";
import PendapatanClient from "./PendapatanClient";

export const dynamic = "force-dynamic";

export default async function AdminPendapatanPage() {
  const [orders, branches, products] = await Promise.all([
    getAllOrders(),
    getBranches(),
    getAllProducts(),
  ]);

  const activeProductsCount = products.filter(p => p.isAvailable).length;
  const totalProductsCount = products.length;

  return (
    <PendapatanClient 
      initialOrders={orders} 
      branches={branches}
      activeProductsCount={activeProductsCount}
      totalProductsCount={totalProductsCount}
    />
  );
}
