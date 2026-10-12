import { notFound } from "next/navigation";
import { getBranch, getAllOrders } from "@/lib/redis";
import { BranchProvider } from "./BranchContext";
import BranchSidebar from "./BranchSidebar";

interface Props {
  params: Promise<{ branchId: string }>;
  children: React.ReactNode;
}

export default async function BranchLayout({ params, children }: Props) {
  const { branchId } = await params;
  const branch = await getBranch(branchId);

  if (!branch) notFound();

  const allOrders = await getAllOrders();
  const branchOrders = allOrders
    .filter((o) => (o as any).branch === branchId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <BranchProvider branch={branch} initialOrders={branchOrders}>
      <BranchSidebar>
        {children}
      </BranchSidebar>
    </BranchProvider>
  );
}
