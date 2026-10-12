import { NextRequest, NextResponse } from "next/server";
import { getOrderById, updateOrderStatus, updateOrder } from "@/lib/redis";
import { buildAdminWAMessage, formatIDR } from "@/lib/utils";

async function sendWhatsApp(to: string, message: string) {
  const apiKey = process.env.FONNTE_API_KEY;
  if (!apiKey) return;
  await fetch("https://api.fonnte.com/send", {
    method: "POST",
    headers: { Authorization: apiKey, "Content-Type": "application/json" },
    body: JSON.stringify({ target: to, message, countryCode: "62" }),
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { event, data } = body;

    const webhookToken = req.headers.get("x-callback-token");
    if (process.env.XENDIT_WEBHOOK_VERIFICATION_TOKEN && webhookToken !== process.env.XENDIT_WEBHOOK_VERIFICATION_TOKEN) {
      return NextResponse.json({ error: "Tidak diizinkan" }, { status: 401 });
    }

    const isPaid = body.event === "invoice.paid" || (body.status === "PAID" && !!body.external_id);
    const invoiceData = body.data || body;

    if (isPaid) {
      const orderId = invoiceData.external_id;
      const order = await getOrderById(orderId);
      if (!order) return NextResponse.json({ error: "Pesanan tidak ditemukan" }, { status: 404 });

      let finalName = order.customerName;
      
      if (!finalName || finalName.startsWith("Pelanggan Cabang")) {
        let extractedName = "";
        
        if (invoiceData.payer_email && !invoiceData.payer_email.includes("@freenow.id") && !invoiceData.payer_email.includes("pos-")) {
          extractedName = invoiceData.payer_email;
        } 
        
        if (invoiceData.payment_channel) {
          extractedName = extractedName ? `${extractedName} (${invoiceData.payment_channel})` : invoiceData.payment_channel;
        } else if (invoiceData.payment_method) {
          extractedName = extractedName ? `${extractedName} (${invoiceData.payment_method})` : invoiceData.payment_method;
        }

        if (extractedName) {
          finalName = extractedName;
        }
      }

      await updateOrder(orderId, { 
        status: "PAID",
        customerName: finalName 
      });

      const adminMessage = buildAdminWAMessage({
        id: orderId,
        customerName: finalName,
        customerWhatsapp: order.customerWhatsapp,
        items: order.items.map((i) => ({ name: i.productName || "Item", quantity: i.quantity, price: i.unitPrice * i.quantity, toppings: i.selectedToppings })),
        total: order.totalAmount,
      });

      await sendWhatsApp(process.env.ADMIN_WHATSAPP_NUMBER || "", adminMessage);
      await sendWhatsApp(order.customerWhatsapp, `✅ *Pesanan Kamu Dikonfirmasi!*\n\n📦 Order ID: *${orderId}*\n💰 Total: *${formatIDR(order.totalAmount)}*\n\nTerima kasih sudah order di *FreeNow Bakery & Ice Cream*! 🍦\n\nKami akan segera memproses pesananmu. Estimasi: 30 sampai 60 menit.\n\n_#ToppingLebihBanyak_`);
    } else if (body.event === "invoice.expired" || (body.status === "EXPIRED" && !!body.external_id)) {
      const orderId = invoiceData.external_id;
      const order = await getOrderById(orderId);
      if (order && order.status === "PENDING") {
        await updateOrderStatus(orderId, "CANCELLED");
      }
    }

    return NextResponse.json({ diterima: true });
  } catch (error) {
    console.error("[WEBHOOK ERROR]", error);
    return NextResponse.json({ error: "Webhook error" }, { status: 500 });
  }
}
