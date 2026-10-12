import { notFound } from "next/navigation";
import { format } from "date-fns";
import { getOrderById, getBranch } from "@/lib/redis";

export default async function ReceiptPage({
  params,
}: {
  params: Promise<{ orderId: string }> | { orderId: string };
}) {
  const resolvedParams = await params;
  const { orderId } = resolvedParams;

  const order: any = await getOrderById(orderId);
  if (!order) {
    return notFound();
  }

  // Fetch branch if exists
  let branchName = "FreeNow Bakery & Ice Cream";
  if (order.branch) {
    const branch = await getBranch(order.branch);
    if (branch) {
      branchName = `FreeNow ${branch.name}`;
    }
  }

  // Format currency
  const formatIDR = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const statusText = order.status === "PAID" ? "PAID" : order.status;
  // If it's a POS order or doesn't have delivery Method
  const orderType = order.isPosOrder ? "Takeaway (POS)" : "Pickup/Delivery";

  return (
    <div style={{ backgroundColor: "#fff", display: "flex", justifyContent: "center", minHeight: "100vh" }}>
      <style dangerouslySetInnerHTML={{
        __html: `
          body {
            font-family: 'Courier New', Courier, monospace;
            font-size: 12px;
            margin: 0;
            padding: 10px;
            width: 80mm;
            color: #000;
            background: #fff;
          }
          .text-center { text-align: center; }
          .text-right { text-align: right; }
          .font-bold { font-weight: bold; }
          .divider { border-bottom: 1px dashed #000; margin: 8px 0; }
          .solid-divider { border-bottom: 1px solid #000; margin: 8px 0; }
          table { width: 100%; border-collapse: collapse; }
          td { vertical-align: top; padding: 2px 0; }
          @media print {
            @page { margin: 0; }
            body { padding: 10px; }
          }
        `
      }} />

      <div style={{ width: "100%", maxWidth: "80mm" }}>
        {/* Header */}
        <div className="text-center font-bold" style={{ fontSize: "16px", marginBottom: "4px" }}>
          {branchName}
        </div>
        <div className="text-center" style={{ fontSize: "10px", marginBottom: "8px" }}>
          Order ID: {order.orderNumber || order.id}<br />
          {format(new Date(order.createdAt), "dd MMM yyyy, HH:mm")}
        </div>

        <div className="divider"></div>

        {/* Customer Info */}
        <table>
          <tbody>
            <tr>
              <td>Nama:</td>
              <td className="text-right">{order.customerName}</td>
            </tr>
            {(order.customerWhatsapp || order.customerPhone) && (
              <tr>
                <td>No. HP:</td>
                <td className="text-right">{order.customerWhatsapp || order.customerPhone}</td>
              </tr>
            )}
            <tr>
              <td>Status:</td>
              <td className="text-right">{statusText}</td>
            </tr>
            <tr>
              <td>Tipe:</td>
              <td className="text-right">{orderType}</td>
            </tr>
          </tbody>
        </table>

        <div className="divider"></div>

        {/* Items */}
        {order.items?.map((item: any, idx: number) => (
          <div key={idx} style={{ marginBottom: "6px" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{item.quantity}x {item.productName}</span>
              <span>{formatIDR(item.unitPrice * item.quantity)}</span>
            </div>
            {item.selectedToppings && item.selectedToppings.length > 0 && (
              <div style={{ paddingLeft: "10px", fontSize: "10px", marginTop: "2px" }}>
                {item.productId === "bulk-box" ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <span style={{ fontWeight: 'bold' }}>Isi Box:</span>
                    {item.selectedToppings.map((top: string, tIdx: number) => (
                      <span key={tIdx}>- {top}</span>
                    ))}
                  </div>
                ) : (
                  <span>+ Topping: {item.selectedToppings.join(", ")}</span>
                )}
              </div>
            )}
          </div>
        ))}

        <div className="divider"></div>

        {/* Totals */}
        <table>
          <tbody>
              <tr>
                <td>Subtotal:</td>
                <td className="text-right">{formatIDR(order.subtotal)}</td>
              </tr>
              {order.discountAmount > 0 && (
                <tr>
                  <td>Diskon:</td>
                  <td className="text-right">-{formatIDR(order.discountAmount)}</td>
                </tr>
              )}
              {/* FreeNow might have delivery fee, but it's not in the Order type in Redis. We'll leave it out if it doesn't exist */}
              {order.deliveryFee && order.deliveryFee > 0 ? (
                <tr>
                  <td>Ongkir:</td>
                  <td className="text-right">{formatIDR(order.deliveryFee)}</td>
                </tr>
              ) : null}
          </tbody>
        </table>
        
        <div className="solid-divider"></div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px" }} className="font-bold">
          <span>TOTAL:</span>
          <span>{formatIDR(order.totalAmount)}</span>
        </div>

        <div className="divider"></div>

        {/* Footer */}
        <div className="text-center" style={{ marginTop: "12px", fontSize: "10px" }}>
          Terima kasih atas kunjungan Anda!<br />
          Tunjukkan struk ini saat pickup.
        </div>
      </div>

      {/* Auto print on load */}
      <script dangerouslySetInnerHTML={{ __html: 'window.onload = function() { setTimeout(function() { window.print(); }, 500); }' }} />
    </div>
  );
}
