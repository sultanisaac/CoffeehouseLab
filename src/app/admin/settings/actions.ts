"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { getAdminInfo, verifyAdminCredentials, saveAdminCredentials } from "@/lib/adminAuth";
import { getBranches } from "@/lib/redis";

export interface UpdateAdminCredentialsInput {
  currentPassword: string;
  newId: string;
  newPassword: string;
}

export async function updateAdminCredentialsAction(
  input: UpdateAdminCredentialsInput
): Promise<{ success: boolean; error?: string }> {
  // Only a logged-in admin may change admin credentials.
  const cookieStore = await cookies();
  if (cookieStore.get("auth_token")?.value !== "admin") {
    return { success: false, error: "Sesi admin tidak valid. Silakan login ulang." };
  }

  const newId = input.newId.trim();
  const newPassword = input.newPassword;

  if (newId.length < 3) {
    return { success: false, error: "Admin ID minimal 3 karakter." };
  }
  if (/\s/.test(newId)) {
    return { success: false, error: "Admin ID tidak boleh mengandung spasi." };
  }
  if (newPassword.length < 6) {
    return { success: false, error: "Password baru minimal 6 karakter." };
  }

  const { id: currentId } = await getAdminInfo();
  if (!(await verifyAdminCredentials(currentId, input.currentPassword))) {
    return { success: false, error: "Password saat ini salah." };
  }

  // Prevent the admin ID from colliding with a branch POS login ID.
  const branches = await getBranches();
  const clash = branches.find(
    (b) => (b.loginId || "").toLowerCase() === newId.toLowerCase()
  );
  if (clash) {
    return { success: false, error: `Admin ID sudah dipakai sebagai Login ID cabang "${clash.name}".` };
  }

  await saveAdminCredentials(newId, newPassword);
  revalidatePath("/admin/settings");
  return { success: true };
}
