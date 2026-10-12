import { notFound } from "next/navigation";
import { getBranch } from "@/lib/redis";
import BranchDashboardClient from "./BranchDashboardClient";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ branchId: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { branchId } = await params;
  const branch = await getBranch(branchId);
  if (!branch) return { title: "Cabang Tidak Ditemukan" };
  return {
    title: `Dashboard ${branch.name} · FreeNow`,
    description: `Dashboard dan analitik untuk ${branch.name}`,
  };
}

export default async function BranchDashboardPage({ params }: Props) {
  const { branchId } = await params;
  const branch = await getBranch(branchId);

  if (!branch) notFound();

  return (
    <BranchDashboardClient />
  );
}
