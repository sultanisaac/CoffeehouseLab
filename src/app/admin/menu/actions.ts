"use server"

import { createProduct, updateProduct, deleteProduct, Product, Category, Topping, getGlobalSettings, setGlobalSettings } from "@/lib/redis";
import { revalidatePath } from "next/cache";

export async function uploadImageToImgBB(formData: FormData): Promise<string> {
  const file = formData.get("file") as File;
  if (!file) throw new Error("File tidak ditemukan");

  const apiKey = process.env.IMGBB_API_KEY || "4a3d5bdaa25b64bcea8da70a27405886";

  const imgbbFormData = new FormData();
  imgbbFormData.append("image", file);
  imgbbFormData.append("key", apiKey);

  const res = await fetch("https://api.imgbb.com/1/upload", {
    method: "POST",
    body: imgbbFormData,
  });

  const data = await res.json();
  if (!data.success) {
    throw new Error(data.error?.message || "Gagal upload gambar ke ImgBB");
  }

  return data.data.url;
}

export async function addProductAction(data: Omit<Product, "id" | "createdAt">) {
  await createProduct(data);
  revalidatePath('/admin/menu');
  revalidatePath('/admin');
  revalidatePath('/'); // Revalidate home page to show new products
}

export async function editProductAction(id: string, updates: Partial<Product>) {
  await updateProduct(id, updates);
  revalidatePath('/admin/menu');
  revalidatePath('/admin');
  revalidatePath('/');
}

export async function deleteProductAction(id: string) {
  await deleteProduct(id);
  revalidatePath('/admin/menu');
  revalidatePath('/admin');
  revalidatePath('/');
}

export async function toggleProductAvailability(id: string, isAvailable: boolean) {
  await updateProduct(id, { isAvailable });
  revalidatePath('/admin/menu');
  revalidatePath('/');
}

export async function updateCustomBulkBoxPrice(price: number) {
  const current = await getGlobalSettings();
  await setGlobalSettings({ ...current, customBulkBoxPrice: price });
  revalidatePath('/admin/menu');
  revalidatePath('/book');
}
