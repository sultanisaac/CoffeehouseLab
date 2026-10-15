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
  if (!branch) return { title: "Sanctuary Not Found" };
  return {
    title: `${branch.name} Sanctuary Dashboard · Coffeehouse Lab`,
    description: `Live orders queue and sanctuary operations for ${branch.name}`,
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
