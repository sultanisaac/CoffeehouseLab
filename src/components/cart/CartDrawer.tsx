"use client";

import { X, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "./CartProvider";
import { formatIDR } from "@/lib/utils";

const C = {
  forest: "#1E3932",
  siren: "#007042",
  gold: "#D2A049",
  paper: "#FFFFFA",
  cream: "#F8F5EE",
  ink: "#1E3932",
  muted: "#5C6B66",
  line: "rgba(30,57,50,0.12)",
};

export default function CartDrawer() {
  const { items, isCartOpen, closeCart, removeItem, updateQuantity, subtotal, totalItems } = useCart();

  const hasCoffee = items.some((item) => {
    const cat = (item.category || "").toLowerCase();
    return cat.includes("espresso") || cat.includes("brew") || cat.includes("coffee");
  });
  const hasPastry = items.some((item) => {
    const cat = (item.category || "").toLowerCase();
    return cat.includes("pastr") || cat.includes("bake") || cat.includes("bites");
  });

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
          background: C.paper,
          boxShadow: "-8px 0 40px rgba(30, 57, 50, 0.18)",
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
          style={{ borderBottom: `1px solid ${C.line}` }}
        >
          <div className="flex items-center gap-3">
            <ShoppingBag size={22} style={{ color: C.siren }} />
            <h2 className="text-lg font-700" style={{ color: C.ink }}>
              Your Cart
            </h2>
            {totalItems > 0 && (
              <span
                className="text-xs font-700 px-2 py-0.5 rounded-full"
                style={{ background: C.siren, color: "white" }}
              >
                {totalItems}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="p-2 rounded-full hover:bg-black/5 transition-colors"
            aria-label="Close cart"
            id="close-cart-btn"
          >
            <X size={20} style={{ color: C.ink }} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center text-4xl"
                style={{ background: C.cream }}
              >
                ☕
              </div>
              <div>
                <p className="font-700 text-lg" style={{ color: C.ink }}>
                  Your cart is empty
                </p>
                <p className="text-sm mt-1" style={{ color: C.muted }}>
                  Explore our freshly roasted brews and artisanal pairings!
                </p>
              </div>
              <button
                onClick={closeCart}
                className="btn-pill-primary text-sm px-6 py-3"
              >
                Explore Menu
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 rounded-2xl"
                  style={{
                    background: C.cream,
                    border: `1px solid ${C.line}`,
                  }}
                >
                  <div
                    className="relative w-16 h-16 aspect-square rounded-xl overflow-hidden flex-shrink-0"
                    style={{ background: "white", border: `1px solid ${C.line}` }}
                  >
                    {item.imageUrl && (item.imageUrl.startsWith("/") || item.imageUrl.startsWith("http")) ? (
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl">
                        {item.imageUrl || "☕"}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="font-700 text-sm leading-tight truncate"
                      style={{ color: C.ink }}
                    >
                      {item.name}
                    </p>
                    {item.selectedToppings.length > 0 && (
                      <p
                        className="text-xs mt-1 truncate"
                        style={{ color: C.gold }}
                      >
                        + {item.selectedToppings.join(", ")}
                      </p>
                    )}
                    <p className="text-sm font-700 mt-1" style={{ color: C.siren }}>
                      {formatIDR(item.price * item.quantity)}
                    </p>
                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                        style={{ background: "rgba(0, 112, 66, 0.1)" }}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} style={{ color: C.siren }} />
                      </button>
                      <span className="text-sm font-700 w-6 text-center" style={{ color: C.ink }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                        style={{ background: C.siren }}
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} color="white" />
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-auto text-xs hover:text-red-600 transition-colors"
                        style={{ color: C.muted }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Cross-sell: Coffee → Pastry Pairings */}
              {hasCoffee && !hasPastry && (
                <div
                  className="p-4 rounded-2xl flex items-center gap-3"
                  style={{
                    background: "linear-gradient(135deg, rgba(210,160,73,0.12) 0%, rgba(0,112,66,0.08) 100%)",
                    border: `1px dashed ${C.gold}`,
                  }}
                >
                  <span className="text-2xl">🥐</span>
                  <div className="flex-1">
                    <p className="text-sm font-700" style={{ color: C.ink }}>
                      Add an Artisan Croissant?
                    </p>
                    <p className="text-xs" style={{ color: C.muted }}>
                      The perfect buttery pairing for your coffee!
                    </p>
                  </div>
                  <Link
                    href="/book"
                    onClick={closeCart}
                    className="text-xs font-700 px-3 py-1.5 rounded-full transition-opacity hover:opacity-90"
                    style={{ background: C.siren, color: "white" }}
                  >
                    Explore
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div
            className="px-6 py-5 bg-white border-t"
            style={{ borderColor: C.line }}
          >
            <div className="flex justify-between items-center mb-4">
              <span className="font-600 text-sm" style={{ color: C.muted }}>
                Subtotal
              </span>
              <span className="text-xl font-800" style={{ color: C.ink }}>
                {formatIDR(subtotal)}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="btn-pill-primary w-full text-center flex items-center justify-center gap-2 py-3.5 text-sm uppercase tracking-wider"
              id="checkout-from-cart-btn"
            >
              Proceed to Checkout
              <ArrowRight size={16} />
            </Link>
            <p className="text-center text-xs mt-3" style={{ color: C.muted }}>
              Shipping and discounts calculated at checkout
            </p>
          </div>
        )}
      </aside>
    </>
  );
}
