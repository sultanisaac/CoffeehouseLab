import { getBranches } from "@/lib/redis";
import BranchSettings from "../settings/BranchSettings";

export const dynamic = "force-dynamic";

export default async function AdminCabangIndexPage() {
  const branches = await getBranches();
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <BranchSettings initialBranches={branches} />
    </div>
  );
}
