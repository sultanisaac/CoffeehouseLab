"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Plus, Minus, Trash2, ShoppingCart, QrCode, CheckCircle, RotateCcw, ChevronDown, X } from "lucide-react";
import type { Product, DynamicCategory } from "@/lib/redis";
import { formatIDR } from "@/lib/utils";
import { useBranchContext } from "./BranchContext";

interface CartItem {
  productId: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  selectedToppings: string[];
  imageUrl: string;
}

type PosState = "menu" | "confirm" | "qr" | "success";

interface BranchPosClientProps {
  products: Product[];
  categories: DynamicCategory[];
}

export default function BranchPosClient({ products, categories }: BranchPosClientProps) {
  const { branch } = useBranchContext();

  // ── POS State ──────────────────────────────────────────────────────────────
  const [cart, setCart] = useState<CartItem[]>([]);
  const [posState, setPosState] = useState<PosState>("menu");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [invoiceUrl, setInvoiceUrl] = useState("");
  const [orderId, setOrderId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [cashierNote, setCashierNote] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProductForTopping, setSelectedProductForTopping] = useState<Product | null>(null);
  const [tempToppings, setTempToppings] = useState<string[]>([]);

  const availableProducts = products.filter((p) => p.isAvailable);
  // Get unique category IDs present in available products
  const productCategoryIds = Array.from(new Set(availableProducts.map((p) => p.category)));
  // Filter the full categories list to only include ones that have available products
  const activeCategories = categories.filter(c => productCategoryIds.includes(c.id));

  const filteredProducts =
    selectedCategory === "ALL"
      ? availableProducts
      : availableProducts.filter((p) => p.category === selectedCategory);

  const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
  const totalAmount = cart.reduce((s, i) => s + i.unitPrice * i.quantity, 0);

  const addToCart = (product: Product, selectedToppings: string[] = []) => {
    const toppingsPrice = selectedToppings.reduce((sum, toppingName) => {
      const topping = product.toppings?.find((t) => t.name === toppingName);
      return sum + (topping?.price || 0);
    }, 0);
    const finalUnitPrice = product.price + toppingsPrice;

    setCart((prev) => {
      const existing = prev.find((i) => 
        i.productId === product.id && 
        JSON.stringify([...i.selectedToppings].sort()) === JSON.stringify([...selectedToppings].sort())
      );
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id && JSON.stringify([...i.selectedToppings].sort()) === JSON.stringify([...selectedToppings].sort())
            ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          productName: product.name,
          unitPrice: finalUnitPrice,
          quantity: 1,
          selectedToppings,
          imageUrl: product.imageUrl,
        },
      ];
    });
  };

  const handleProductClick = (product: Product) => {
    if (product.toppings && product.toppings.length > 0) {
      setSelectedProductForTopping(product);
      setTempToppings([]);
    } else {
      addToCart(product);
    }
  };

  const confirmToppings = () => {
    if (selectedProductForTopping) {
      addToCart(selectedProductForTopping, tempToppings);
      setSelectedProductForTopping(null);
      setTempToppings([]);
    }
  };

  const updateQty = (productId: string, selectedToppings: string[], delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.productId === productId && JSON.stringify([...i.selectedToppings].sort()) === JSON.stringify([...selectedToppings].sort()) ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const removeItem = (productId: string, selectedToppings: string[]) => {
    setCart((prev) => prev.filter((i) => !(i.productId === productId && JSON.stringify([...i.selectedToppings].sort()) === JSON.stringify([...selectedToppings].sort()))));
  };

  const handleCheckout = async (paymentMethod: "QR" | "CASH") => {
    if (cart.length === 0) return;
    setIsLoading(true);
    try {
      const res = await fetch("/api/pos-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          branchId: branch.id,
          totalAmount,
          customerName,
          cashierNote,
          paymentMethod,
          items: cart.map((i) => ({
            productId: i.productId,
            productName: i.productName,
            quantity: i.quantity,
            unitPrice: i.unitPrice,
            selectedToppings: i.selectedToppings,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      if (paymentMethod === "CASH") {
        setOrderId(data.orderId);
        setPosState("success");
      } else {
        setInvoiceUrl(data.invoiceUrl);
        setOrderId(data.orderId);
        setPosState("qr");
      }
      setIsCartOpen(false);
    } catch (err) {
      alert("Failed to process payment. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = async () => {
    if (orderId && posState === "qr") {
      try {
        await fetch("/api/pos-cancel", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId }),
        });
      } catch (err) {
        console.error("Failed to cancel order:", err);
      }
    }
    
    setCart([]);
    setPosState("menu");
    setInvoiceUrl("");
    setOrderId("");
    setCustomerName("");
    setCashierNote("");
    setIsCartOpen(false);
  };

  // ── Poll for payment status ────────────────────────────────────────────────
  const pollPaymentStatus = useCallback(async () => {
    if (!orderId || posState !== "qr") return;
    try {
      const res = await fetch(`/api/pos-status?orderId=${orderId}`);
      const data = await res.json();
      if (data.status === "PAID") {
        setPosState("success");
      }
    } catch {}
  }, [orderId, posState]);

  useEffect(() => {
    if (posState !== "qr") return;
    const interval = setInterval(pollPaymentStatus, 3000);
    return () => clearInterval(interval);
  }, [posState, pollPaymentStatus]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedProductForTopping) {
          setSelectedProductForTopping(null);
          setTempToppings([]);
        }
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [selectedProductForTopping]);

  // ── Render: Success (Full Screen Overlay) ──────────────────────────────────
  if (posState === "success") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4" style={{ background: "#F4F8F5", position: "fixed", inset: 0, zIndex: 100 }}>
        <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-sm w-full border border-[#007042]/20">
          <CheckCircle size={64} className="mx-auto mb-4" style={{ color: "#007042" }} />
          <h2 className="text-2xl font-bold mb-2" style={{ color: "#007042" }}>Payment Successful! ✅</h2>
          <p className="text-sm text-gray-500 mb-2">Order ID: <span className="font-mono font-600">{orderId}</span></p>
          <p className="text-3xl font-900 mb-6" style={{ color: "#1E3932" }}>{formatIDR(totalAmount)}</p>
          <button
            onClick={handleReset}
            className="w-full py-4 rounded-xl font-700 text-white flex items-center justify-center gap-2 text-lg shadow-sm hover:opacity-95 transition-all"
            style={{ background: branch.color || "#007042" }}
          >
            <RotateCcw size={20} />
            New Transaction
          </button>
        </div>
      </div>
    );
  }

  // ── Render: QR Payment Screen (Full Screen Overlay) ────────────────────────
  if (posState === "qr") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4" style={{ background: "#111827", position: "fixed", inset: 0, zIndex: 100 }}>
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center">
          <div className="mb-4">
            <p className="text-xs font-600 uppercase tracking-widest mb-1" style={{ color: "#007042" }}>
              {branch.name} · {orderId}
            </p>
            <p className="text-3xl font-900" style={{ color: "#1E3932" }}>{formatIDR(totalAmount)}</p>
          </div>

          <div
            className="my-6 p-4 rounded-2xl flex items-center justify-center"
            style={{ background: "#F4F8F5", minHeight: "280px" }}
          >
            <div className="text-center">
              <QrCode size={48} className="mx-auto mb-3" style={{ color: "#007042" }} />
              <p className="text-sm font-600 mb-4" style={{ color: "#1E3932" }}>
                Scan QR to Pay
              </p>
              <a
                href={invoiceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 rounded-xl font-700 text-white text-sm hover:opacity-90 transition-opacity"
                style={{ background: "#007042" }}
              >
                Open Payment Page
              </a>
              <p className="text-xs text-gray-400 mt-3">
                or present link directly to guest
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 justify-center text-xs text-gray-500 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
            Waiting for payment verification...
          </div>

          <button
            onClick={handleReset}
            className="w-full py-3 rounded-xl font-600 text-sm border border-gray-200 text-gray-500 hover:bg-gray-50 transition-all"
          >
            Cancel Transaction
          </button>
        </div>
      </div>
    );
  }

  // ── Render: Main App Content ───────────────────────────────────
  return (
    <div className="flex flex-1 overflow-hidden min-h-0 h-full">
      {/* Left: Product Grid */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex items-center px-4 h-14 md:hidden border-b border-gray-100 bg-white shrink-0">
          <span className="font-700 text-lg" style={{ color: "#1E3932" }}>POS Register</span>
        </div>
        {/* Category Filter */}
        <div className="flex gap-2 px-4 py-3 overflow-x-auto shrink-0" style={{ background: "white", borderBottom: "1px solid #f0f0f0" }}>
          <button
            onClick={() => setSelectedCategory("ALL")}
            className="whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-600 transition-all"
            style={{
              background: selectedCategory === "ALL" ? (branch.color || "#007042") : "#F5F7FB",
              color: selectedCategory === "ALL" ? "white" : "#1E3932",
            }}
          >
            All Items
          </button>
          {activeCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className="whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-600 transition-all"
              style={{
                background: selectedCategory === cat.id ? (branch.color || "#007042") : "#F5F7FB",
                color: selectedCategory === cat.id ? "white" : "#1E3932",
              }}
            >
              {cat.emoji} {cat.name}
            </button>
          ))}
        </div>

        {/* Products */}
        <div className="flex-1 overflow-y-auto p-3 md:p-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {filteredProducts.map((product) => {
              const cartItem = cart.find((i) => i.productId === product.id);
              return (
                <button
                  key={product.id}
                  onClick={() => handleProductClick(product)}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all text-left active:scale-95 flex flex-col border"
                  style={{ borderColor: cartItem ? (branch.color || "#007042") : "transparent" }}
                >
                  <div className="relative w-full aspect-square">
                    {product.imageUrl ? (
                      <Image src={product.imageUrl} alt={product.name} fill className="object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-3xl" style={{ background: "#F4F8F5" }}>
                        ☕
                      </div>
                    )}
                    {cartItem && (
                      <span
                        className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full text-xs font-800 flex items-center justify-center text-white shadow-sm"
                        style={{ background: branch.color || "#007042" }}
                      >
                        {cartItem.quantity}
                      </span>
                    )}
                  </div>
                  <div className="p-2.5 flex-1 flex flex-col justify-between">
                    <p className="text-xs font-600 leading-tight mb-1" style={{ color: "#1E3932" }}>{product.name}</p>
                    <div>
                      {product.originalPrice && (
                        <del className="text-[10px] text-gray-400 block font-500 mb-0.5">{formatIDR(product.originalPrice)}</del>
                      )}
                      <p className="text-xs font-700" style={{ color: branch.color || "#007042" }}>
                        {formatIDR(product.price)}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right: Cart (Desktop) */}
      <div className="hidden md:flex w-72 lg:w-80 flex-col bg-white border-l border-gray-100">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-700 text-base" style={{ color: "#1E3932" }}>
            Current Order
          </h2>
          <span className="text-xs font-700 px-2.5 py-0.5 rounded-full" style={{ background: `${branch.color || "#007042"}15`, color: branch.color || "#007042" }}>
            {totalItems} {totalItems === 1 ? "item" : "items"}
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart size={32} className="mx-auto mb-2 text-gray-300" />
              <p className="text-xs text-gray-400">Select items from the catalog</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={`${item.productId}-${JSON.stringify(item.selectedToppings)}`} className="flex items-center gap-2 border-b border-gray-50 pb-2.5">
                <div className="flex-1">
                  <p className="text-xs font-600" style={{ color: "#1E3932" }}>{item.productName}</p>
                  {item.selectedToppings.length > 0 && (
                    <p className="text-[10px] text-gray-500">{item.selectedToppings.join(", ")}</p>
                  )}
                  <p className="text-xs font-700" style={{ color: branch.color || "#007042" }}>{formatIDR(item.unitPrice)}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => updateQty(item.productId, item.selectedToppings, -1)}
                    className="w-6 h-6 rounded-full flex items-center justify-center transition-all bg-gray-100 hover:bg-gray-200"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="w-5 text-center text-xs font-700">{item.quantity}</span>
                  <button
                    onClick={() => updateQty(item.productId, item.selectedToppings, 1)}
                    className="w-6 h-6 rounded-full flex items-center justify-center transition-all bg-gray-100 hover:bg-gray-200"
                  >
                    <Plus size={12} />
                  </button>
                  <button onClick={() => removeItem(item.productId, item.selectedToppings)} className="w-6 h-6 rounded-full flex items-center justify-center ml-1 bg-red-50 hover:bg-red-100 transition-all">
                    <Trash2 size={12} className="text-red-600" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-4 border-t border-gray-100 space-y-3 bg-gray-50">
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Guest name (optional)"
              className="w-full text-xs px-3 py-2 rounded-xl border border-gray-200 outline-none bg-white font-600 text-[#1E3932] focus:border-[#007042]"
            />
            <textarea
              value={cashierNote}
              onChange={(e) => setCashierNote(e.target.value)}
              placeholder="Cashier note (table #, instructions)..."
              className="w-full text-xs px-3 py-2 rounded-xl border border-gray-200 outline-none resize-none bg-white focus:border-[#007042]"
              rows={2}
            />
            <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-gray-200">
              <span className="text-sm font-600" style={{ color: "#1E3932" }}>Total Amount</span>
              <span className="text-lg font-900" style={{ color: "#1E3932" }}>{formatIDR(totalAmount)}</span>
            </div>
            <div className="flex flex-col gap-2">
              <button
                // onClick={() => handleCheckout("QR")} // Online payments postponed for now
                disabled={true}
                className="w-full py-2.5 rounded-xl font-800 text-white text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-60 cursor-not-allowed"
                style={{ background: branch.color || "#007042" }}
              >
                <QrCode size={16} />
                Coming Soon
              </button>
              <button
                onClick={() => handleCheckout("CASH")}
                disabled={isLoading}
                className="w-full py-2.5 rounded-xl font-800 text-white text-sm flex items-center justify-center gap-2 transition-all hover:opacity-95 disabled:opacity-60 shadow-sm"
                style={{ background: "#007042" }}
              >
                <span className="text-lg leading-none">💵</span>
                {isLoading ? "Processing..." : "Pay with Cash"}
              </button>
            </div>
            <button onClick={handleReset} className="w-full py-2 text-xs font-600 text-gray-400 hover:text-red-500 transition-colors">
              Cancel Order
            </button>
          </div>
        )}
      </div>

      {/* Topping Selection Modal */}
      {selectedProductForTopping && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
          onClick={() => {
            setSelectedProductForTopping(null);
            setTempToppings([]);
          }}
        >
          <div 
            className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 border border-gray-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-gray-100 flex items-center justify-between" style={{ background: "#F4F8F5" }}>
              <div>
                <h3 className="font-800 text-[#1E3932]">{selectedProductForTopping.name}</h3>
                <p className="text-xs text-gray-500">Select Add-ons & Modifiers</p>
              </div>
              <button
                onClick={() => {
                  setSelectedProductForTopping(null);
                  setTempToppings([]);
                }}
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-500 hover:text-red-500 shadow-sm transition-colors"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-4 max-h-[50vh] overflow-y-auto space-y-2">
              {selectedProductForTopping.toppings?.filter((t) => t.isAvailable !== false).map((topping) => (
                <label
                  key={topping.id}
                  onClick={() => {
                    if (tempToppings.includes(topping.name)) {
                      setTempToppings(tempToppings.filter((t) => t !== topping.name));
                    } else {
                      setTempToppings([...tempToppings, topping.name]);
                    }
                  }}
                  className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                    tempToppings.includes(topping.name)
                      ? "border-[#007042] bg-[#007042]/5"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded border border-gray-300 flex items-center justify-center flex-shrink-0"
                         style={{ background: tempToppings.includes(topping.name) ? (branch.color || "#007042") : "white", borderColor: tempToppings.includes(topping.name) ? (branch.color || "#007042") : undefined }}>
                      {tempToppings.includes(topping.name) && <CheckCircle size={14} className="text-white" />}
                    </div>
                    <div>
                      <p className="text-sm font-600 text-[#1E3932]">
                        {topping.emoji} {topping.name}
                        {topping.price > 0 && (
                          <span className="text-xs text-gray-500 font-normal ml-1">
                            (+{formatIDR(topping.price)})
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                </label>
              ))}
            </div>
            <div className="p-4 border-t border-gray-100">
              <button
                onClick={confirmToppings}
                className="w-full py-3 rounded-xl font-800 text-white transition-all hover:opacity-95 shadow-sm"
                style={{ background: branch.color || "#007042" }}
              >
                Add to Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile: Floating Cart Button + Bottom Sheet (Only in Kasir tab) */}
      {totalItems > 0 && (
        <div className="md:hidden">
          {!isCartOpen && (
            <button
              onClick={() => setIsCartOpen(true)}
              className="fixed bottom-4 left-4 right-4 py-4 rounded-2xl shadow-xl font-700 text-white flex items-center justify-between px-5 text-base z-50"
              style={{ background: branch.color || "#007042" }}
            >
              <span className="flex items-center gap-2">
                <ShoppingCart size={20} />
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </span>
              <span className="flex items-center gap-2">
                {formatIDR(totalAmount)}
                <ChevronDown size={18} />
              </span>
            </button>
          )}

          {isCartOpen && (
            <div className="fixed inset-0 z-40 flex flex-col justify-end">
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
              <div className="relative bg-white rounded-t-2xl p-6 max-h-[80vh] flex flex-col z-50">
                <h2 className="font-700 text-lg mb-4" style={{ color: "#1E3932" }}>
                  Current Order ({totalItems} {totalItems === 1 ? "item" : "items"})
                </h2>
                <div className="flex-1 overflow-y-auto space-y-3 mb-4">
                  {cart.map((item) => (
                    <div key={`${item.productId}-${JSON.stringify(item.selectedToppings)}`} className="flex items-center gap-3 border-b border-gray-50 pb-2.5">
                      <div className="flex-1">
                        <p className="text-sm font-600" style={{ color: "#1E3932" }}>{item.productName}</p>
                        {item.selectedToppings.length > 0 && (
                          <p className="text-xs text-gray-500">{item.selectedToppings.join(", ")}</p>
                        )}
                        <p className="text-xs font-700" style={{ color: branch.color || "#007042" }}>{formatIDR(item.unitPrice)}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button onClick={() => updateQty(item.productId, item.selectedToppings, -1)} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center"><Minus size={14} /></button>
                        <span className="w-7 text-center font-700">{item.quantity}</span>
                        <button onClick={() => updateQty(item.productId, item.selectedToppings, 1)} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center"><Plus size={14} /></button>
                        <button onClick={() => removeItem(item.productId, item.selectedToppings)} className="w-7 h-7 rounded-full bg-red-50 flex items-center justify-center ml-1"><Trash2 size={14} className="text-red-600" /></button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mb-4 space-y-3">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Guest name (optional)"
                    className="w-full text-sm px-3 py-3 rounded-xl border border-gray-200 outline-none bg-gray-50 font-600 text-[#1E3932] focus:border-[#007042]"
                  />
                  <textarea
                    value={cashierNote}
                    onChange={(e) => setCashierNote(e.target.value)}
                    placeholder="Cashier note (table #, instructions)..."
                    className="w-full text-sm px-3 py-3 rounded-xl border border-gray-200 outline-none resize-none bg-gray-50 focus:border-[#007042]"
                    rows={2}
                  />
                </div>

                <div className="flex justify-between items-center mb-4">
                  <span className="font-600" style={{ color: "#1E3932" }}>Total Amount</span>
                  <span className="text-xl font-900" style={{ color: "#1E3932" }}>{formatIDR(totalAmount)}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    // onClick={() => handleCheckout("QR")} // Online payments postponed for now
                    disabled={true}
                    className="w-full py-3.5 rounded-xl font-800 text-white flex items-center justify-center gap-2 disabled:opacity-60 cursor-not-allowed"
                    style={{ background: branch.color || "#007042" }}
                  >
                    <QrCode size={18} />
                    Coming Soon
                  </button>
                  <button
                    onClick={() => handleCheckout("CASH")}
                    disabled={isLoading}
                    className="w-full py-3.5 rounded-xl font-800 text-white flex items-center justify-center gap-2 disabled:opacity-60 shadow-sm"
                    style={{ background: "#007042" }}
                  >
                    <span className="text-xl leading-none">💵</span>
                    {isLoading ? "Processing..." : "Pay with Cash"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
