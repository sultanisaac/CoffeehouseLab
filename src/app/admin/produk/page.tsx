import { redirect } from "next/navigation";

// Legacy URL — the product manager now lives at /admin/menu
export default function LegacyProdukRedirect() {
  redirect("/admin/menu");
}
