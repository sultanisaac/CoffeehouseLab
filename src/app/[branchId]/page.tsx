import { notFound } from "next/navigation";
import { getAllProducts, getCategories, getBranch } from "@/lib/redis";
import BranchPosClient from "./BranchPosClient";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ branchId: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { branchId } = await params;
  const branch = await getBranch(branchId);
  if (!branch) return { title: "Cabang Tidak Ditemukan" };
  return {
    title: `${branch.name} · POS FreeNow`,
    description: `Sistem kasir POS untuk ${branch.name} - FreeNow Bakery & Ice Cream`,
  };
}

export default async function BranchPosPage({ params }: Props) {
  const { branchId } = await params;
  const branch = await getBranch(branchId);

  if (!branch) notFound();

  const products = await getAllProducts();
  const categories = await getCategories();

  return (
    <BranchPosClient
      products={products}
      categories={categories}
    />
  );
}
