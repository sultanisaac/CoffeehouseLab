import { NextRequest, NextResponse } from "next/server";
import { updateOrderStatus } from "@/lib/redis";

export async function POST(req: NextRequest) {
  try {
    const { orderId } = await req.json();
    
    if (!orderId) {
      return NextResponse.json({ error: "orderId is required" }, { status: 400 });
    }

    await updateOrderStatus(orderId, "CANCELLED");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[POS_CANCEL_ERROR]", error);
    return NextResponse.json({ error: "Failed to cancel order" }, { status: 500 });
  }
}
