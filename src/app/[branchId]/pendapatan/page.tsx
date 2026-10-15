import { getAllOrders, getBranches, getAllProducts } from "@/lib/redis";
import PendapatanClient from "@/app/admin/pendapatan/PendapatanClient";
import BranchPendapatanLock from "./BranchPendapatanLock";

export const dynamic = "force-dynamic";

export default async function BranchPendapatanPage({ params }: { params: Promise<{ branchId: string }> }) {
  const { branchId } = await params;
  const [orders, branches, products] = await Promise.all([
    getAllOrders(),
    getBranches(),
    getAllProducts(),
  ]);

  const activeProductsCount = products.filter(p => p.isAvailable).length;
  const totalProductsCount = products.length;

  const currentBranch = branches.find(b => b.id === branchId);

  return (
    <div className="p-4 md:p-8">
      <BranchPendapatanLock 
        branchName={currentBranch?.name || "Sanctuary"} 
        branchColor={currentBranch?.color || "#007042"} 
        branchPassword={currentBranch?.password}
      >
        <PendapatanClient 
          initialOrders={orders} 
          branches={branches}
          activeProductsCount={activeProductsCount}
          totalProductsCount={totalProductsCount}
          fixedBranchId={branchId}
        />
      </BranchPendapatanLock>
    </div>
  );
}
