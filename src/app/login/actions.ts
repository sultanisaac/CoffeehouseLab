"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { getBranches } from "@/lib/redis";
import { verifyAdminCredentials } from "@/lib/adminAuth";

export async function loginAction(formData: FormData) {
  const id = formData.get("id") as string;
  const pass = formData.get("password") as string;

  let isValid = false;
  let redirectUrl = "";
  let cookieId = id; // By default, use the submitted id as the cookie value

  if (await verifyAdminCredentials(id, pass)) {
    isValid = true;
    redirectUrl = "/admin";
    // The middleware identifies the admin session by this fixed value,
    // independent of the (changeable) admin login ID.
    cookieId = "admin";
  } else {
    // Check against branches
    const branches = await getBranches();
    const matchedBranch = branches.find(b => (b.loginId || `cabang${b.id.replace("branch", "")}`) === id);
    
    if (matchedBranch && (matchedBranch.password || "cabang123") === pass) {
      isValid = true;
      redirectUrl = `/${matchedBranch.id}`;
      // Note: The middleware expects the cookie to be "cabang1", "cabang2", etc.
      cookieId = matchedBranch.id.replace("branch", "cabang");
    }
  }

  if (isValid) {
    const cookieStore = await cookies();
    cookieStore.set("auth_token", cookieId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
    });
    
    redirect(redirectUrl);
  }

  return { error: "Invalid ID or Password. Please try again." };
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("auth_token");
  redirect("/login");
}
