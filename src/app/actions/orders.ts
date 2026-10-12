"use server";

import { updateOrderStatus } from "@/lib/redis";
import { revalidatePath } from "next/cache";

export async function confirmOrderPickup(orderId: string, branchId: string) {
  try {
    await updateOrderStatus(orderId, "DELIVERED");
    
    // Revalidate the branch pos page and the admin branch page
    revalidatePath(`/${branchId}`);
    revalidatePath(`/admin/cabang/${branchId}`);
    
    return { success: true };
  } catch (error) {
    console.error("Error confirming order pickup:", error);
    return { success: false, error: "Failed to update order status" };
  }
}

export async function confirmOrderPayment(orderId: string, branchId: string) {
  try {
    await updateOrderStatus(orderId, "PAID");
    
    // Revalidate the branch pos page and the admin branch page
    revalidatePath(`/${branchId}`);
    revalidatePath(`/admin/cabang/${branchId}`);
    
    return { success: true };
  } catch (error) {
    console.error("Error confirming order payment:", error);
    return { success: false, error: "Failed to update order status" };
  }
}

export async function cancelOrder(orderId: string, branchId: string) {
  try {
    await updateOrderStatus(orderId, "CANCELLED");
    
    // Revalidate the branch pos page and the admin branch page
    revalidatePath(`/${branchId}`);
    revalidatePath(`/admin/cabang/${branchId}`);
    
    return { success: true };
  } catch (error) {
    console.error("Error cancelling order:", error);
    return { success: false, error: "Failed to cancel order" };
  }
}
