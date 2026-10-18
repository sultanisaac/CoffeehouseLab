"use client";

import { useState, useEffect } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { formatIDR } from "@/lib/utils";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { MapPin, ShoppingBag, Store, Truck, Tag } from "lucide-react";
import type { BranchConfig } from "@/lib/branches";
export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState<"QRIS" | "PAY_LATER">("PAY_LATER");
  const [form, setForm] = useState({
    name: "",
    whatsapp: "",
    address: "",
    notes: "",
  });
  const [branches, setBranches] = useState<BranchConfig[]>([]);

  const [selectedBranch, setSelectedBranch] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const [branchesRes, globalRes] = await Promise.all([
          fetch("/api/settings/branches"),
          fetch("/api/settings/global")
        ]);
        if (branchesRes.ok) {
          const branchesData = await branchesRes.json();
          setBranches(branchesData);
          if (branchesData.length > 0) setSelectedBranch(branchesData[0].id);
        }
      } catch (e) {
        console.error(e);
      }
    }
    fetchData();
  }, []);


  const total = subtotal;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    if (!selectedBranch) {
      toast.error("Please select a pickup branch.");
      return;
    }

    if (!form.name.trim()) {
      toast.error("Full name is required.");
      return;
    }

    const phoneStr = form.whatsapp.trim();
    if (!phoneStr) {
      toast.error("WhatsApp number is required.");
      return;
    }

    const digits = phoneStr.replace(/\D/g, "");
    if (digits.length < 9 || digits.length > 15) {
      toast.error("Invalid WhatsApp number. Please enter a valid phone number.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.name,
          customerWhatsapp: form.whatsapp,

          orderNotes: form.notes,
          promoCode: null,
          branchId: selectedBranch,
          paymentMethodType: paymentMethod,
          items: items.map((i) => ({
            productId: i.productId,
            productName: i.name,
            quantity: i.quantity,
            unitPrice: i.price,
            selectedToppings: i.selectedToppings || [],
          })),
          subtotal,

          discountAmount: 0,
          totalAmount: total,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => null);
        throw new Error(errData?.error || "Checkout failed");
      }
      
      const data = await res.json();

      if (data.invoiceUrl) {
        clearCart();
        window.location.href = data.invoiceUrl;
      } else {
        router.push(`/checkout/success?orderId=${data.orderId}`);
        clearCart();
      }
    } catch (error: any) {
      console.error("Checkout error:", error);
      toast.error(error.message || "Failed to process order. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="pt-[72px] min-h-screen flex items-center justify-center" style={{ background: "#F5F7FB" }}>
        <div className="text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-xl font-700 mb-2" style={{ color: "#362321" }}>Your Cart is Empty</h2>
          <p className="text-sm mb-6" style={{ color: "#5a3b38" }}>Add items to your cart before proceeding to checkout.</p>
          <a href="/book" className="btn-primary px-8 py-3">View Menu</a>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-[72px] min-h-screen" style={{ background: "#F5F7FB" }}>
      <div className="section-container py-12">
        <h1 className="text-3xl font-700 mb-8" style={{ color: "#362321" }}>Checkout 🛒</h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Customer Details */}
          <div className="flex flex-col gap-6">
            {/* Customer Info */}
            <div className="rounded-2xl p-6" style={{ background: "#FFFFFA", border: "1px solid rgba(200,163,110,0.15)" }}>
              <h2 className="font-700 text-lg mb-5" style={{ color: "#362321" }}>Customer Details</h2>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="form-label" htmlFor="checkout-name">Full Name *</label>
                  <input id="checkout-name" type="text" required className="form-input" placeholder="Your full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div>
                  <label className="form-label" htmlFor="checkout-wa">WhatsApp Number *</label>
                  <input id="checkout-wa" type="tel" required className="form-input" placeholder="e.g. 08123456789" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} />
                </div>
              </div>
            </div>

            {/* Pick Up Method */}
            <div className="rounded-2xl p-6" style={{ background: "#FFFFFA", border: "1px solid rgba(200,163,110,0.15)" }}>
              <h2 className="font-700 text-lg mb-5" style={{ color: "#362321" }}>Fulfillment & Location</h2>

              {branches.length > 0 && (
                <div>
                  <label className="form-label" htmlFor="checkout-branch">
                    Select Pickup Branch *
                  </label>
                  <select id="checkout-branch" required className="form-input" value={selectedBranch} onChange={(e) => setSelectedBranch(e.target.value)}>
                    {branches.map(b => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>
              )}
              <div className="mt-4">
                <label className="form-label" htmlFor="checkout-notes">Order Notes (optional)</label>
                <input id="checkout-notes" type="text" className="form-input" placeholder="e.g. less sweet, oat milk preference, pack securely, etc." value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
              </div>
            </div>

          </div>

          {/* Right: Order Summary & Payment Method */}
          <div className="flex flex-col gap-6">
            {/* Payment Method */}
            <div className="rounded-2xl p-6" style={{ background: "#FFFFFA", border: "1px solid rgba(200,163,110,0.15)" }}>
              <h2 className="font-700 text-lg mb-5" style={{ color: "#362321" }}>Payment Method</h2>
              <div className="grid grid-cols-2 gap-3">
                {([
                  { id: "QRIS", label: "Pay Online", sub: "Coming Soon", disabled: true },
                  { id: "PAY_LATER", label: "Pay at Cashier", sub: "Cash / In-Store QR", disabled: false },
                ] as const).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={opt.disabled}
                    onClick={() => !opt.disabled && setPaymentMethod(opt.id as any)}
                    className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                      borderColor: paymentMethod === opt.id ? "#A60A0C" : "rgba(200,163,110,0.2)",
                      background: paymentMethod === opt.id ? "rgba(166,10,12,0.06)" : "transparent",
                      color: paymentMethod === opt.id ? "#A60A0C" : "#362321",
                    }}
                  >
                    <span className="font-600 text-sm">{opt.label}</span>
                    <span className="text-xs" style={{ color: "#C8A36E" }}>{opt.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl p-6 sticky top-24" style={{ background: "#FFFFFA", border: "1px solid rgba(200,163,110,0.15)" }}>
              <h2 className="font-700 text-lg mb-5 flex items-center gap-2" style={{ color: "#362321" }}>
                <ShoppingBag size={18} style={{ color: "#A60A0C" }} /> Order Summary
              </h2>
              <div className="flex flex-col gap-3 mb-5">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm">
                    <div>
                      <p className="font-600" style={{ color: "#362321" }}>{item.name} <span style={{ color: "#5a3b38" }}>x{item.quantity}</span></p>
                      {item.selectedToppings.length > 0 && <p className="text-xs" style={{ color: "#C8A36E" }}>+ {item.selectedToppings.join(", ")}</p>}
                    </div>
                    <span className="font-600" style={{ color: "#362321" }}>{formatIDR(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2 py-4" style={{ borderTop: "1px solid rgba(200,163,110,0.15)" }}>
                <div className="flex justify-between text-sm" style={{ color: "#5a3b38" }}>
                  <span>Subtotal</span><span>{formatIDR(subtotal)}</span>
                </div>

                <div className="flex justify-between text-lg font-700 pt-2" style={{ borderTop: "1px solid rgba(200,163,110,0.15)", color: "#362321" }}>
                  <span>Total</span><span style={{ color: "#A60A0C" }}>{formatIDR(total)}</span>
                </div>
              </div>
              <button
                type="submit"
                id="pay-now-btn"
                disabled={loading}
                className="btn-primary w-full py-4 text-base justify-center mt-2"
              >
                {loading ? "Processing..." : "📥 Place Order & Pay at Cashier"}
              </button>
              <p className="text-xs text-center mt-3" style={{ color: "#5a3b38" }}>
                Pay directly when collecting your order at the store
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
