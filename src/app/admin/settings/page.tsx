import { getAdminInfo } from "@/lib/adminAuth";
import { getBranches } from "@/lib/redis";
import AdminAccessSettings from "./AdminAccessSettings";
import BranchAccountsSettings from "./BranchAccountsSettings";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const [adminInfo, branches] = await Promise.all([
    getAdminInfo(),
    getBranches()
  ]);

  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-800 text-[#362321]">Pengaturan</h1>
        <p className="text-sm text-gray-500 mt-1">Kelola akses login Admin dan Akun POS Cabang.</p>
      </div>
      
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
        <AdminAccessSettings adminInfo={adminInfo} />
        <BranchAccountsSettings initialBranches={branches} adminId={adminInfo.id} />
      </div>
    </div>
  );
}
