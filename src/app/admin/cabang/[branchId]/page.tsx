import { notFound, redirect } from "next/navigation";
import { getBranch, getAllOrders, getAllProducts } from "@/lib/redis";
import { formatIDR } from "@/lib/utils";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Store, MapPin, Phone, TrendingUp, QrCode } from "lucide-react";
import BranchDashboardClient from "./BranchDashboardClient";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ branchId: string }>;
}

export default async function BranchAdminDashboard({ params }: Props) {
  const { branchId } = await params;
  const branch = await getBranch(branchId);

  if (!branch) {
    notFound();
  }

  // Canonical slug redirect for clean URL: e.g. /admin/cabang/branch1 -> /admin/cabang/sunu
  if (branch.slug && branchId !== branch.slug) {
    redirect(`/admin/cabang/${branch.slug}`);
  }

  // Fetch all orders to filter by branch
  const orders = await getAllOrders();
  const products = await getAllProducts();

  // Filter orders for this specific branch
  const branchOrders = orders
    .filter((o) => (o as any).branch === branch.id || (o as any).branch === branch.slug || (o as any).branch === branchId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return <BranchDashboardClient branchId={branchId} branch={branch} allBranchOrders={branchOrders} />;
}
