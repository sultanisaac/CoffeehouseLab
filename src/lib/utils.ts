/**
 * Format IDR currency
 */
export function formatIDR(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Generate a unique order ID
 */
export function generateOrderId(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0");
  return `FN-${year}${month}${day}-${random}`;
}

/**
 * Format WhatsApp number to wa.me format (remove + and spaces)
 */
export function formatWANumber(phone: string): string {
  return phone.replace(/\D/g, "");
}

/**
 * Get WhatsApp link
 */
export function getWhatsAppLink(phone: string, message?: string): string {
  const number = formatWANumber(phone);
  const encodedMessage = message ? encodeURIComponent(message) : "";
  return `https://wa.me/${number}${encodedMessage ? `?text=${encodedMessage}` : ""}`;
}


/**
 * Order status labels in Indonesian
 */
export const STATUS_LABELS: Record<string, string> = {
  PENDING: "Menunggu Pembayaran",
  PAID: "Lunas",
  PROCESSING: "Diproses",
  DELIVERED: "Terkirim",
  CANCELLED: "Dibatalkan",
};

/**
 * Order status badge colors
 */
export const STATUS_COLORS: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-700 border-amber-200",
  PAID: "bg-green-100 text-green-700 border-green-200",
  PROCESSING: "bg-blue-100 text-blue-700 border-blue-200",
  DELIVERED: "bg-emerald-100 text-emerald-700 border-emerald-200",
  CANCELLED: "bg-red-100 text-red-700 border-red-200",
};



/**
 * Admin WhatsApp notification message template
 */
export function buildAdminWAMessage(order: {
  id: string;
  customerName: string;
  customerWhatsapp: string;

  items: Array<{ name: string; quantity: number; price: number; toppings: string[] }>;
  total: number;
}): string {
  const itemsText = order.items
    .map((item) => {
      const toppings =
        item.toppings.length > 0 ? ` + ${item.toppings.join(", ")}` : "";
      return `- ${item.quantity}x ${item.name}${toppings} (${formatIDR(item.price)})`;
    })
    .join("\n");

  return `🔔 *Pesanan Baru Masuk!*
━━━━━━━━━━━━━━━━━━━━
📦 *Order ID:* ${order.id}
👤 *Nama:* ${order.customerName}
📱 *WhatsApp:* ${order.customerWhatsapp}

━━━━━━━━━━━━━━━━━━━━
🛒 *Item Pesanan:*
${itemsText}
━━━━━━━━━━━━━━━━━━━━
💰 *Total: ${formatIDR(order.total)}*
💳 *Pembayaran: LUNAS ✅*
━━━━━━━━━━━━━━━━━━━━
Silakan proses pesanan ini! 🚀`;
}
