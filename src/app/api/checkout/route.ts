import { NextRequest, NextResponse } from "next/server";
import { createOrder } from "@/lib/redis";
import Xendit from "xendit-node";

function getXenditClient() {
  const secretKey = process.env.XENDIT_SECRET_KEY;
  if (!secretKey) return null;
  return new Xendit({ secretKey });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      customerName, customerWhatsapp,
      orderNotes, promoCode, items, subtotal, discountAmount, totalAmount, branchId, paymentMethodType
    } = body;

    // Simpan order ke Upstash Redis
    const order = await createOrder({
      customerName, customerWhatsapp,
      orderNotes, promoCode, subtotal, discountAmount, totalAmount,
      status: "PENDING", items, branch: branchId
    });

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    if (paymentMethodType === "PAY_LATER") {
      // Jika pilih Bayar di Kasir, tidak perlu buat Xendit Invoice
      return NextResponse.json({ orderId: order.id, invoiceUrl: null });
    }

    const xendit = getXenditClient();
    if (!xendit) {
      return NextResponse.json({ error: "Layanan pembayaran online sedang tidak aktif." }, { status: 503 });
    }

    // Buat Xendit invoice untuk pembayaran
    const { Invoice } = xendit;
    const invoice = await (Invoice as any).createInvoice({
      data: {
        externalId: order.id,
        amount: totalAmount,
        payerEmail: `customer@freenow.id`,
        description: `FreeNow Order #${order.id} ${customerName}`,
        customer: { givenNames: customerName, mobileNumber: customerWhatsapp },
        invoiceDuration: 1800, // 30 minutes
        successRedirectUrl: `${siteUrl}/`,
        failureRedirectUrl: `${siteUrl}/checkout?error=pembayaran_gagal`,
      },
    });

    // Update order dengan Xendit invoice info
    const { updateOrderStatus, getOrderById, redis } = await import("@/lib/redis");
    const existing = await getOrderById(order.id);
    if (existing) {
      await redis.set(`order:${order.id}`, {
        ...existing,
        xenditInvoiceId: invoice.id,
        xenditInvoiceUrl: invoice.invoiceUrl,
      });
    }

    return NextResponse.json({ orderId: order.id, invoiceUrl: invoice.invoiceUrl });
  } catch (error: any) {
    console.error("[CHECKOUT ERROR]", error);
    return NextResponse.json({ error: error.message || "Gagal memproses pesanan. Coba lagi." }, { status: 500 });
  }
}
