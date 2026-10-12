"use client";

import { X, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "./CartProvider";
import { formatIDR } from "@/lib/utils";

export default function CartDrawer() {
  const { items, isCartOpen, closeCart, removeItem, updateQuantity, subtotal, totalItems } = useCart();

  // Check if pizza is in cart for cross-sell
  const hasPizza = items.some((item) => item.category === "PIZZA");
  const hasMilkshake = items.some((item) => item.category === "MILKSHAKE");

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="cart-overlay"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className="fixed right-0 top-0 h-full w-full max-w-md z-60 flex flex-col"
        style={{
          background: "#FFFFFA",
          boxShadow: "-8px 0 40px rgba(54, 35, 33, 0.15)",
          animation: "slideInRight 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          zIndex: 60,
        }}
        id="cart-drawer"
      >
        <style>{`
          @keyframes slideInRight {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
          }
        `}</style>

        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: "1px solid rgba(200, 163, 110, 0.2)" }}
        >
          <div className="flex items-center gap-3">
            <ShoppingBag size={22} style={{ color: "#A60A0C" }} />
            <h2 className="text-lg font-700" style={{ color: "#362321" }}>
              Keranjang
            </h2>
            {totalItems > 0 && (
              <span
                className="text-xs font-600 px-2 py-1 rounded-full"
                style={{ background: "#A60A0C", color: "white" }}
              >
                {totalItems}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Tutup keranjang"
            id="close-cart-btn"
          >
            <X size={20} style={{ color: "#362321" }} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center text-4xl"
                style={{ background: "#F8F3E8" }}
              >
                🛒
              </div>
              <div>
                <p className="font-600 text-lg" style={{ color: "#362321" }}>
                  Keranjang kosong
                </p>
                <p className="text-sm mt-1" style={{ color: "#5a3b38" }}>
                  Yuk tambahkan produk favorit kamu!
                </p>
              </div>
              <button
                onClick={closeCart}
                className="btn-outline text-sm px-6 py-3"
              >
                Lihat Menu
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 rounded-2xl"
                  style={{
                    background: "#F8F3E8",
                    border: "1px solid rgba(200, 163, 110, 0.15)",
                  }}
                >
                  <div
                    className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0"
                    style={{ background: "#F5F7FB" }}
                  >
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="font-600 text-sm leading-tight truncate"
                      style={{ color: "#362321" }}
                    >
                      {item.name}
                    </p>
                    {item.selectedToppings.length > 0 && (
                      <p
                        className="text-xs mt-1 truncate"
                        style={{ color: "#C8A36E" }}
                      >
                        + {item.selectedToppings.join(", ")}
                      </p>
                    )}
                    <p className="text-sm font-700 mt-1" style={{ color: "#A60A0C" }}>
                      {formatIDR(item.price * item.quantity)}
                    </p>
                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                        style={{ background: "rgba(166, 10, 12, 0.1)" }}
                        aria-label="Kurangi"
                      >
                        <Minus size={12} style={{ color: "#A60A0C" }} />
                      </button>
                      <span className="text-sm font-600 w-6 text-center" style={{ color: "#362321" }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                        style={{ background: "#A60A0C" }}
                        aria-label="Tambah"
                      >
                        <Plus size={12} color="white" />
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-auto text-xs hover:text-red-700 transition-colors"
                        style={{ color: "#5a3b38" }}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Cross-sell: Pizza → Milkshake */}
              {hasPizza && !hasMilkshake && (
                <div
                  className="p-4 rounded-2xl flex items-center gap-3"
                  style={{
                    background: "linear-gradient(135deg, rgba(200,163,110,0.12) 0%, rgba(166,10,12,0.08) 100%)",
                    border: "1px dashed rgba(200,163,110,0.4)",
                  }}
                >
                  <span className="text-2xl">🥤</span>
                  <div className="flex-1">
                    <p className="text-sm font-600" style={{ color: "#362321" }}>
                      Tambah Milkshake?
                    </p>
                    <p className="text-xs" style={{ color: "#5a3b38" }}>
                      Cocok banget sama pizzamu! mulai Rp15.000
                    </p>
                  </div>
                  <Link
                    href="/book"
                    onClick={closeCart}
                    className="text-xs font-600 px-3 py-1.5 rounded-lg transition-colors"
                    style={{ background: "#A60A0C", color: "white" }}
                  >
                    Lihat
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div
            className="px-6 py-5"
            style={{ borderTop: "1px solid rgba(200, 163, 110, 0.2)" }}
          >
            <div className="flex justify-between items-center mb-4">
              <span className="font-500" style={{ color: "#5a3b38" }}>
                Subtotal
              </span>
              <span className="text-xl font-700" style={{ color: "#362321" }}>
                {formatIDR(subtotal)}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="btn-primary w-full text-center flex items-center justify-center gap-2"
              id="checkout-from-cart-btn"
            >
              Lanjut ke Pembayaran
              <ArrowRight size={16} />
            </Link>
            <p className="text-center text-xs mt-3" style={{ color: "#5a3b38" }}>
              Ongkos kirim dihitung saat checkout
            </p>
          </div>
        )}
      </aside>
    </>
  );
}
