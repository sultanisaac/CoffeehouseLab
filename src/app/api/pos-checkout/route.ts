import { NextRequest, NextResponse } from "next/server";
import { createOrder, getBranch } from "@/lib/redis";
import Xendit from "xendit-node";

function getXenditClient() {
  const secretKey = process.env.XENDIT_SECRET_KEY;
  if (!secretKey) return null;
  return new Xendit({ secretKey });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { branchId, items, totalAmount, cashierNote, customerName, paymentMethod } = body;

    if (!branchId || !items || !totalAmount) {
      return NextResponse.json({ error: "Data tidak lengkap." }, { status: 400 });
    }

    const branch = await getBranch(branchId);
    if (!branch) {
      return NextResponse.json({ error: "Cabang tidak valid." }, { status: 400 });
    }

    const finalCustomerName = customerName?.trim() || `Pelanggan ${branch.name}`;
    const isCash = paymentMethod === "CASH";

    // Create the POS order in Redis
    const order = await createOrder({
      customerName: finalCustomerName,
      customerWhatsapp: "",
      subtotal: totalAmount,
      discountAmount: 0,
      totalAmount,
      status: isCash ? "PAID" : "PENDING",
      items,
      orderNotes: cashierNote || `POS Order - ${branch.name}${isCash ? " (Cash)" : ""}`,
      branch: branchId,
      isPosOrder: true,
    });

    if (isCash) {
      return NextResponse.json({
        orderId: order.id,
        invoiceUrl: null,
        qrString: null,
      });
    }

    const xendit = getXenditClient();
    if (!xendit) {
      return NextResponse.json({ error: "Layanan QRIS sedang tidak aktif." }, { status: 503 });
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    // Create Xendit invoice (QRIS-focused for POS)
    const { Invoice } = xendit;
    const invoice = await (Invoice as any).createInvoice({
      data: {
        externalId: order.id,
        amount: totalAmount,
        payerEmail: `pos-${branchId}@freenow.id`,
        description: `FreeNow ${branch.name} - ${order.id}`,
        customer: { givenNames: finalCustomerName },
        invoiceDuration: 300, // 5 minutes for in-store POS
        successRedirectUrl: `${siteUrl}/${branchId}?paid=true`,
        failureRedirectUrl: `${siteUrl}/${branchId}?error=true`,
        paymentMethods: ["QRIS"],
        metadata: {
          branch: branchId,
          branchName: branch.name,
          isPosOrder: true,
        },
      },
    });

    // Save Xendit invoice details to the order
    const { getOrderById, redis } = await import("@/lib/redis");
    const existing = await getOrderById(order.id);
    if (existing) {
      await redis.set(`order:${order.id}`, {
        ...existing,
        xenditInvoiceId: invoice.id,
        xenditInvoiceUrl: invoice.invoiceUrl,
      });
    }

    return NextResponse.json({
      orderId: order.id,
      invoiceUrl: invoice.invoiceUrl,
      // Xendit invoice object contains the QR string for in-page display
      qrString: invoice.qrCode?.value ?? null,
    });
  } catch (error) {
    console.error("[POS CHECKOUT ERROR]", error);
    return NextResponse.json({ error: "Gagal membuat QR. Coba lagi." }, { status: 500 });
  }
}
