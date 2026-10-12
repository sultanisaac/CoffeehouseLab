import { NextRequest, NextResponse } from "next/server";
import { getOrderById, updateOrderStatus } from "@/lib/redis";
import Xendit from "xendit-node";

function getXenditClient() {
  const secretKey = process.env.XENDIT_SECRET_KEY;
  if (!secretKey) return null;
  return new Xendit({ secretKey });
}

export async function GET(req: NextRequest) {
  const orderId = req.nextUrl.searchParams.get("orderId");
  if (!orderId) {
    return NextResponse.json({ error: "orderId diperlukan" }, { status: 400 });
  }

  const order = await getOrderById(orderId);
  if (!order) {
    return NextResponse.json({ error: "Order tidak ditemukan" }, { status: 404 });
  }

  // If local status is already PAID, return it
  if (order.status === "PAID" || order.status === "DELIVERED" || order.status === "PROCESSING") {
    return NextResponse.json({ status: order.status });
  }

  // Otherwise, proactively check Xendit to see if it was paid
  // This helps especially on localhost where webhooks can't reach
  try {
    const invoiceId = (order as any).xenditInvoiceId;
    const xendit = getXenditClient();
    if (invoiceId && xendit) {
      const { Invoice } = xendit;
      const xenditInvoice = await (Invoice as any).getInvoiceById({ invoiceId });
      
      if (xenditInvoice.status === "PAID" || xenditInvoice.status === "SETTLED") {
        await updateOrderStatus(orderId, "PAID");
        return NextResponse.json({ status: "PAID" });
      }
    }
  } catch (error) {
    console.error("[POS STATUS SYNC ERROR]", error);
  }

  return NextResponse.json({ status: order.status });
}
