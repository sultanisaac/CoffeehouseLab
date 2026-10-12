"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  BookOpen,
  List,
  X,
  Plus,
  Minus,
} from "lucide-react";
import type { Product, DynamicCategory, Topping, GlobalSettings } from "@/lib/redis";
import { formatIDR } from "@/lib/utils";
import { useCart } from "@/components/cart/CartProvider";
import CartDrawer from "@/components/cart/CartDrawer";

function formatShortPrice(price: number) {
  if (price >= 1000) {
    return (price / 1000) + 'K';
  }
  return price.toString();
}

type PageDef =
  | { type: "cover" }
  | { type: "toc"; tocPageIndex: number; totalTocPages: number }
  | { type: "products"; category: string; products: Product[]; isFirstInCategory: boolean }
  | { type: "bulk-box" }
  | { type: "back-cover" };

function buildPages(products: Product[], categories: DynamicCategory[], perPage: number): PageDef[] {
  let tocRows = 0;
  for (const cat of categories) {
    const catProds = products.filter((p) => p.category === cat.id);
    if (catProds.length > 0) {
      tocRows += 1; // Category header row
      tocRows += catProds.length; // Product rows
    }
  }
  tocRows += 1; // Add row for "FreeNow Custom Bulk"

  const rowsPerTocPage = 15; // Display 15 items (categories/products) per TOC page
  const numTocPages = Math.max(1, Math.ceil(tocRows / rowsPerTocPage));

  const pages: PageDef[] = [{ type: "cover" }];
  
  for (let i = 0; i < numTocPages; i++) {
    pages.push({ type: "toc", tocPageIndex: i, totalTocPages: numTocPages });
  }

  for (const cat of categories) {
    const catProds = products.filter((p) => p.category === cat.id);
    if (catProds.length === 0) continue;
    
    // First page of category: large header style + max 4 products to fit screen
    pages.push({
      type: "products",
      category: cat.id,
      products: catProds.slice(0, 4),
      isFirstInCategory: true,
    });
    
    // Subsequent pages
    for (let i = 4; i < catProds.length; i += perPage) {
      pages.push({
        type: "products",
        category: cat.id,
        products: catProds.slice(i, i + perPage),
        isFirstInCategory: false,
      });
    }
  }

  pages.push({ type: "bulk-box" });
  pages.push({ type: "back-cover" });
  return pages;
}


// ── Flipbook Components ───────────────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const HTMLFlipBook = dynamic(() => import('react-pageflip'), { ssr: false }) as any;

const Page = React.forwardRef<HTMLDivElement, React.PropsWithChildren<{ number?: number }>>((props, ref) => {
  return (
    <div ref={ref} className="page relative h-full bg-paper" style={{ overflow: "hidden" }}>
      {/* Book spine on the left to simulate pages */}
      <div
        className="absolute left-0 top-0 bottom-0 w-7 z-10 pointer-events-none"
        style={{
          background: "linear-gradient(to right, rgba(0,0,0,0.15), rgba(0,0,0,0.05) 40%, transparent)",
          boxShadow: "inset -2px 0 4px rgba(0,0,0,0.05)",
        }}
      />
      <div 
        className="pl-10 pr-6 pt-8 pb-12 h-full relative overflow-y-auto"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <style dangerouslySetInnerHTML={{ __html: `
          .page-content-scroll::-webkit-scrollbar { display: none; }
        ` }} />
        <div className="page-content-scroll h-full">
          {props.children}
        </div>
      </div>
      {props.number !== undefined && (
        <div
          className="absolute bottom-4 right-6 text-xs font-600 z-10"
          style={{ color: "rgba(90,59,56,0.4)" }}
        >
          {props.number}
        </div>
      )}
    </div>
  );
});
Page.displayName = 'Page';

// ── Main Component ────────────────────────────────────────────────────────────
export default function MenuBookClient({
  initialProducts,
  categories,
  globalSettings,
}: {
  initialProducts: Product[];
  categories: DynamicCategory[];
  globalSettings?: GlobalSettings;
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 1000, height: 800 });
  const [mounted, setMounted] = useState(false);

  const { addItem, openCart, totalItems } = useCart();

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedToppings, setSelectedToppings] = useState<Topping[]>([]);
  const [qty, setQty] = useState(1);
  
  // Custom Bulk State
  interface BulkItem {
    tempId: string;
    product: Product;
    toppings: Topping[];
    totalPrice: number;
  }
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [bulkItems, setBulkItems] = useState<BulkItem[]>([]);
  const [bulkQty, setBulkQty] = useState(1);
  const [bulkSelectedProduct, setBulkSelectedProduct] = useState<Product | null>(null);
  const [bulkSelectedToppings, setBulkSelectedToppings] = useState<Topping[]>([]);
  
  function toggleBulkTopping(topping: Topping) {
    setBulkSelectedToppings(prev => 
      prev.some(t => t.id === topping.id) ? prev.filter(t => t.id !== topping.id) : [...prev, topping]
    );
  }
  
  const boxFee = globalSettings?.customBulkBoxPrice || 5000;
  const bulkItemTotal = bulkItems.reduce((acc, item) => acc + item.totalPrice, 0) + boxFee;
  const totalBulkPrice = bulkItemTotal * bulkQty;

  function handleAddToCartBulk() {
    if (bulkItems.length === 0) return;
    
    const cartItemId = `bulk-box-${Date.now()}`;
    const bulkName = `FreeNow Custom Bulk`;
    
    // Format selected toppings correctly for display: e.g. "Choco Crumble", "Brown Sugar Sundae (+ Keju, Choco)"
    const formattedBoxContents = bulkItems.map(item => {
      let str = `1x ${item.product.name}`;
      if (item.toppings.length > 0) {
        str += ` (+ ${item.toppings.map(t => t.name).join(", ")})`;
      }
      return str;
    });
    
    addItem({
      id: cartItemId,
      productId: "bulk-box",
      name: bulkName,
      price: bulkItemTotal,
      imageUrl: "📦", 
      quantity: bulkQty,
      selectedToppings: formattedBoxContents, 
      category: "bulk-box",
    });
    
    import("react-hot-toast").then((mod) => mod.default.success(`Custom Bulk Box ditambahkan ke keranjang! 📦`));
    setIsBulkModalOpen(false);
    setBulkItems([]);
    setBulkQty(1);
    setBulkSelectedProduct(null);
    setBulkSelectedToppings([]);
  }

  const toppingTotal = selectedToppings.reduce((s, t) => s + t.price, 0);
  const itemTotal = selectedProduct ? (selectedProduct.price + toppingTotal) * qty : 0;

  function openModal(product: Product) {
    setSelectedProduct(product);
    setSelectedToppings([]);
    setQty(1);
  }

  function closeModal() {
    setSelectedProduct(null);
    setSelectedToppings([]);
    setQty(1);
  }

  function toggleTopping(topping: Topping) {
    setSelectedToppings((prev) =>
      prev.find((t) => t.id === topping.id)
        ? prev.filter((t) => t.id !== topping.id)
        : [...prev, topping]
    );
  }

  function handleAddToCart() {
    if (!selectedProduct) return;
    const cartItemId = `${selectedProduct.id}-${selectedToppings.map((t) => t.id).sort().join("-")}`;
    
    addItem({
      id: cartItemId,
      productId: selectedProduct.id,
      name: selectedProduct.name,
      price: selectedProduct.price + toppingTotal,
      imageUrl: selectedProduct.imageUrl || "/images/products/placeholder.jpg",
      quantity: qty,
      selectedToppings: selectedToppings.map((t) => t.name),
      category: selectedProduct.category,
    });
    
    import("react-hot-toast").then((mod) => mod.default.success(`${selectedProduct.name} ditambahkan ke keranjang! 🛒`));
    closeModal();
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const check = () => {
      setIsMobile(window.innerWidth < 768);
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const perPage = 4;
  const pages = buildPages(initialProducts, categories, perPage);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const flipBook = useRef<any>(null);

  const goToPage = (idx: number) => {
    if (flipBook.current && flipBook.current.pageFlip) {
      flipBook.current.pageFlip().turnToPage(idx);
    }
  };

  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    // On desktop, only intercept button touches. On mobile, intercept everything.
    if (!isMobile && !(e.target as HTMLElement).closest("button")) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      time: Date.now(),
    };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const deltaX = touchEndX - touchStartRef.current.x;
    const deltaY = Math.abs(touchEndY - touchStartRef.current.y);
    const deltaTime = Date.now() - touchStartRef.current.time;

    // Detect horizontal swipe
    if (Math.abs(deltaX) > 40 && deltaY < 80 && deltaTime < 400) {
      const corner = touchStartRef.current.y < window.innerHeight / 2 ? 'top' : 'bottom';
      if (deltaX > 0) {
        if (flipBook.current?.pageFlip) flipBook.current.pageFlip().flipPrev(corner);
      } else {
        if (flipBook.current?.pageFlip) flipBook.current.pageFlip().flipNext(corner);
      }
    }
    touchStartRef.current = null;
  };

  if (!mounted) return null;

  return (
    <div
      className="min-h-screen overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at top, #362321 0%, #1a0a09 100%)",
      }}
    >
      {/* SVG Filter for realistic brush strokes */}
      <svg style={{ visibility: "hidden", position: "absolute" }} width="0" height="0" xmlns="http://www.w3.org/2000/svg" version="1.1">
        <defs>
          <filter id="brush-edges">
            <feTurbulence type="fractalNoise" baseFrequency="0.04 0.15" numOctaves="4" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="15" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <div className="flex flex-col items-center justify-center min-h-screen py-6 md:py-10">

        {/* Floating Home Link */}
        <Link 
          href="/" 
          className="fixed top-4 left-4 z-[60] flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.3)] transition-transform hover:scale-105 active:scale-95"
          style={{ border: "2px solid rgba(200,163,110,0.4)" }}
          title="Kembali ke Beranda"
        >
          <div className="relative w-8 h-8 rounded-full overflow-hidden">
            <Image 
              src="/Logo/freenow.jpeg" 
              alt="FreeNow Home" 
              fill 
              className="object-cover"
            />
          </div>
        </Link>

        {/* Fixed Cart Button */}
        {totalItems > 0 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              openCart();
            }}
            className="fixed top-4 right-4 z-[60] flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white shadow-xl transition-transform active:scale-95"
            style={{ border: "1px solid rgba(200,163,110,0.5)", color: "#362321" }}
          >
            <div className="relative">
              <ShoppingBag size={20} style={{ color: "#A60A0C" }} />
              <span
                className="absolute -top-2 -right-2 w-4 h-4 rounded-full text-[10px] font-700 flex items-center justify-center text-white"
                style={{ background: "#A60A0C" }}
              >
                {totalItems}
              </span>
            </div>
            <span className="text-xs font-700 hidden sm:block">Keranjang</span>
          </button>
        )}

        {/* Drop shadow container */}
        <div 
          className="relative w-full max-w-5xl px-4 flex justify-center cursor-grab active:cursor-grabbing"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <HTMLFlipBook
            ref={flipBook}
            width={isMobile ? windowSize.width - 40 : 450}
            height={isMobile ? windowSize.height - 180 : 800}
            size="stretch"
            minWidth={300}
            maxWidth={500}
            minHeight={500}
            maxHeight={1200}
            maxShadowOpacity={0.5}
            showCover={true}
            mobileScrollSupport={true}
            useMouseEvents={!isMobile}
            className="flipbook shadow-2xl"
            style={{ margin: '0 auto', boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}
          >
            {pages.map((page, index) => {
              const pageNumber = index + 1;
              if (page.type === "cover") {
                return (
                  <Page key={index}>
                    <CoverPage />
                  </Page>
                );
              }
              if (page.type === "toc") {
                return (
                  <Page key={index} number={pageNumber}>
                    <TocPage 
                      pages={pages} 
                      allProducts={initialProducts} 
                      categories={categories}
                      onJump={goToPage} 
                      pageIndex={page.tocPageIndex}
                      totalPages={page.totalTocPages}
                    />
                  </Page>
                );
              }
              if (page.type === "products") {
                return (
                  <Page key={index} number={pageNumber}>
                    <ProductsPage 
                      products={page.products} 
                      category={page.category}
                      categories={categories}
                      isFirstInCategory={page.isFirstInCategory}
                      onBackToMenu={() => goToPage(1)}
                      onOrder={(p) => {
                        openModal(p);
                      }}
                    />
                  </Page>
                );
              }
              if (page.type === "bulk-box") {
                return (
                  <Page key={index} number={pageNumber}>
                    <BulkBoxPage onOrder={() => setIsBulkModalOpen(true)} />
                  </Page>
                );
              }
              if (page.type === "back-cover") {
                return (
                  <Page key={index}>
                    <BackCoverPage 
                      onBackToMenu={() => goToPage(1)} 
                    />
                  </Page>
                );
              }
              return null;
            })}
          </HTMLFlipBook>
        </div>
      </div>

      {/* Topping / Fast Checkout Modal */}
      {selectedProduct && (
        <>
          <div className="fixed inset-0 bg-black/40 z-[70] transition-opacity" onClick={closeModal} />
          <div
            className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-4"
            onClick={closeModal}
          >
            <div
              className="w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl"
              style={{ background: "#FFFFFA", maxHeight: "90vh", overflowY: "auto", animation: "scaleIn 0.3s ease" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between p-6 pb-5" style={{ borderBottom: "1px solid rgba(200,163,110,0.2)" }}>
                <div className="pr-4">
                  <h3 className="font-800 text-xl md:text-2xl mb-1" style={{ color: "#362321" }}>{selectedProduct.name}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <p className="text-sm md:text-base font-600" style={{ color: "#C8A36E" }}>{formatIDR(selectedProduct.price)} dasar</p>
                    {selectedProduct.originalPrice && (
                      <del className="text-xs md:text-sm text-gray-400 font-500">{formatIDR(selectedProduct.originalPrice)}</del>
                    )}
                  </div>
                  {selectedProduct.description && (
                    <p className="text-xs md:text-sm leading-relaxed" style={{ color: "#5a3b38" }}>
                      {selectedProduct.description}
                    </p>
                  )}
                </div>
                <button 
                  onClick={closeModal} 
                  className="p-2 shrink-0 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <X size={20} style={{ color: "#362321" }} />
                </button>
              </div>

              <div className="p-6 pt-5">
                {/* Toppings */}
                {selectedProduct.toppings && selectedProduct.toppings.length > 0 && (
                  <div className="mb-6">
                    <p className="font-600 text-sm mb-3" style={{ color: "#362321" }}>
                      Pilih Topping Tambahan 🍫
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedProduct.toppings.map((topping) => {
                        const isSelected = selectedToppings.some((t) => t.id === topping.id);
                        return (
                          <button
                            key={topping.id}
                            onClick={() => toggleTopping(topping)}
                            className="flex items-center gap-2 p-3 rounded-xl text-left transition-all"
                            style={{
                              background: isSelected ? "rgba(166,10,12,0.08)" : "#F8F3E8",
                              border: `1.5px solid ${isSelected ? "#A60A0C" : "rgba(200,163,110,0.2)"}`,
                            }}
                          >
                            <span className="text-xl">{topping.emoji}</span>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-600 truncate" style={{ color: "#362321" }}>{topping.name}</p>
                              <p className="text-xs" style={{ color: "#C8A36E" }}>+{formatIDR(topping.price)}</p>
                            </div>
                            {isSelected && <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#A60A0C" }}><span className="text-white text-xs">✓</span></div>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-600 text-sm" style={{ color: "#362321" }}>Jumlah</span>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-9 h-9 rounded-full flex items-center justify-center transition-colors" style={{ background: "rgba(166,10,12,0.1)" }}>
                      <Minus size={14} style={{ color: "#A60A0C" }} />
                    </button>
                    <span className="font-700 w-6 text-center" style={{ color: "#362321" }}>{qty}</span>
                    <button onClick={() => setQty(qty + 1)} className="w-9 h-9 rounded-full flex items-center justify-center transition-colors" style={{ background: "#A60A0C" }}>
                      <Plus size={14} color="white" />
                    </button>
                  </div>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={handleAddToCart}
                  className="w-full py-4 rounded-xl text-base font-700 text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 active:scale-95"
                  style={{ background: "#A60A0C", boxShadow: "0 8px 24px rgba(166,10,12,0.3)" }}
                >
                  <ShoppingBag size={18} />
                  Tambah ke Keranjang {formatIDR(itemTotal)}
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Bulk Box Modal */}
      {isBulkModalOpen && (
        <>
          <div className="fixed inset-0 bg-black/40 z-[70] transition-opacity" onClick={() => setIsBulkModalOpen(false)} />
          <div
            className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-4"
            onClick={() => setIsBulkModalOpen(false)}
          >
            <div
              className="w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl flex flex-col"
              style={{ background: "#FFFFFA", maxHeight: "90vh", animation: "scaleIn 0.3s ease" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between p-6 pb-4 shrink-0" style={{ borderBottom: "1px solid rgba(200,163,110,0.2)" }}>
                <div>
                  <h3 className="font-800 text-xl md:text-2xl mb-1" style={{ color: "#362321" }}>FreeNow Custom Bulk</h3>
                  <p className="text-xs md:text-sm" style={{ color: "#5a3b38" }}>
                    Pilih hingga 4 produk ({bulkItems.length}/4 terpilih)
                  </p>
                </div>
                <button 
                  onClick={() => setIsBulkModalOpen(false)} 
                  className="p-2 shrink-0 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <X size={20} style={{ color: "#362321" }} />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="p-6 overflow-y-auto">
                {bulkSelectedProduct ? (
                  <div>
                    <button onClick={() => setBulkSelectedProduct(null)} className="flex items-center gap-1 text-sm text-[#A60A0C] font-600 mb-4 hover:underline">
                      <ChevronLeft size={16} /> Kembali
                    </button>
                    <div className="flex gap-4 items-center mb-6">
                      <div className="relative w-16 h-16 shrink-0 bg-gray-100 rounded-xl overflow-hidden border border-[#C8A36E]/20">
                        {bulkSelectedProduct.imageUrl ? (
                          <Image src={bulkSelectedProduct.imageUrl} alt={bulkSelectedProduct.name} fill className="object-cover" />
                        ) : (
                          <div className="flex items-center justify-center w-full h-full text-2xl">🍰</div>
                        )}
                      </div>
                      <div>
                        <h4 className="font-800 text-[#362321] text-lg leading-tight">{bulkSelectedProduct.name}</h4>
                        <p className="text-[#C8A36E] text-sm font-600">{formatIDR(bulkSelectedProduct.price)}</p>
                      </div>
                    </div>

                    <p className="font-600 text-sm mb-3" style={{ color: "#362321" }}>Pilih Topping Tambahan 🍫</p>
                    <div className="grid grid-cols-2 gap-2 mb-6">
                      {bulkSelectedProduct.toppings?.map((topping) => {
                        const isSelected = bulkSelectedToppings.some((t) => t.id === topping.id);
                        return (
                          <button
                            key={topping.id}
                            onClick={() => toggleBulkTopping(topping)}
                            className="flex items-center gap-2 p-3 rounded-xl text-left transition-all"
                            style={{
                              background: isSelected ? "rgba(166,10,12,0.08)" : "#F8F3E8",
                              border: `1.5px solid ${isSelected ? "#A60A0C" : "rgba(200,163,110,0.2)"}`,
                            }}
                          >
                            <span className="text-xl">{topping.emoji}</span>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-600 truncate" style={{ color: "#362321" }}>{topping.name}</p>
                              <p className="text-xs" style={{ color: "#C8A36E" }}>+{formatIDR(topping.price)}</p>
                            </div>
                            {isSelected && <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#A60A0C" }}><span className="text-white text-xs">✓</span></div>}
                          </button>
                        );
                      })}
                    </div>
                    <button
                      onClick={() => {
                        const toppingPrice = bulkSelectedToppings.reduce((acc, t) => acc + t.price, 0);
                        setBulkItems([...bulkItems, { 
                          tempId: Date.now().toString(), 
                          product: bulkSelectedProduct, 
                          toppings: bulkSelectedToppings, 
                          totalPrice: bulkSelectedProduct.price + toppingPrice 
                        }]);
                        setBulkSelectedProduct(null);
                        setBulkSelectedToppings([]);
                      }}
                      className="w-full py-3 rounded-xl text-white font-700 bg-[#362321] transition-colors hover:bg-[#2a1b1a]"
                    >
                      Konfirmasi Pilihan
                    </button>
                  </div>
                ) : (
                  <>
                    {bulkItems.length > 0 && (
                      <div className="mb-6">
                        <p className="text-xs font-600 text-gray-500 mb-2 uppercase tracking-wider">Isi Box Saat Ini:</p>
                        <div className="flex flex-col gap-2">
                          {bulkItems.map(item => (
                            <div key={item.tempId} className="flex items-center justify-between p-2.5 rounded-lg bg-[#F8F3E8] border border-[#C8A36E]/20">
                              <div className="flex-1 min-w-0 pr-2">
                                <p className="text-xs font-700 text-[#362321] truncate">{item.product.name}</p>
                                {item.toppings.length > 0 && (
                                  <p className="text-[10px] text-[#A60A0C] truncate">+ {item.toppings.map(t => t.name).join(", ")}</p>
                                )}
                              </div>
                              <button 
                                onClick={() => setBulkItems(bulkItems.filter(i => i.tempId !== item.tempId))}
                                className="w-6 h-6 shrink-0 flex items-center justify-center bg-white rounded-full shadow-sm text-gray-400 hover:text-red-500"
                              >
                                <X size={12} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                      {initialProducts.map((p) => {
                        const isDisabled = bulkItems.length >= 4;

                        return (
                          <button
                            key={p.id}
                            disabled={isDisabled}
                            onClick={() => {
                              if (p.toppings && p.toppings.length > 0) {
                                setBulkSelectedProduct(p);
                                setBulkSelectedToppings([]);
                              } else {
                                setBulkItems([...bulkItems, { 
                                  tempId: Date.now().toString(), 
                                  product: p, 
                                  toppings: [], 
                                  totalPrice: p.price 
                                }]);
                              }
                            }}
                            className={`relative flex items-center gap-3 p-2.5 rounded-xl text-left transition-all border ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:-translate-y-0.5 active:scale-95 bg-white shadow-sm'}`}
                            style={{ borderColor: "rgba(200,163,110,0.2)" }}
                          >
                            <div className="relative w-12 h-12 shrink-0 bg-gray-100 rounded-lg overflow-hidden border border-[#C8A36E]/10">
                              {p.imageUrl ? (
                                <Image src={p.imageUrl} alt={p.name} fill className="object-cover" />
                              ) : (
                                <div className="flex items-center justify-center w-full h-full text-lg">🍰</div>
                              )}
                            </div>
                            <div className="flex flex-col min-w-0 pr-2 flex-1">
                              <p className="text-xs font-700 line-clamp-1 w-full" style={{ color: "#362321" }}>{p.name}</p>
                              <p className="text-[10px] mt-0.5 font-500" style={{ color: "#C8A36E" }}>{formatIDR(p.price)}</p>
                            </div>
                            <div className="w-6 h-6 shrink-0 rounded-full flex items-center justify-center bg-[#F8F3E8] border border-[#C8A36E]/30 text-[#A60A0C]">
                              <Plus size={12} />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>

              {/* Footer */}
              <div className="p-6 shrink-0 bg-white border-t border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-600 text-sm" style={{ color: "#362321" }}>Jumlah Box</span>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => setBulkQty(Math.max(1, bulkQty - 1))} 
                      className="w-9 h-9 rounded-full flex items-center justify-center" 
                      style={{ background: "rgba(166,10,12,0.1)" }}
                    >
                      <Minus size={14} style={{ color: "#A60A0C" }} />
                    </button>
                    <span className="font-700 w-6 text-center" style={{ color: "#362321" }}>{bulkQty}</span>
                    <button 
                      onClick={() => setBulkQty(bulkQty + 1)} 
                      className="w-9 h-9 rounded-full flex items-center justify-center" 
                      style={{ background: "#A60A0C" }}
                    >
                      <Plus size={14} color="white" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="w-full py-3 rounded-xl text-center font-700 text-sm" style={{ background: "rgba(200,163,110,0.1)", color: "#362321", border: "1px dashed rgba(200,163,110,0.4)" }}>
                    <div className="flex justify-between px-4 text-xs font-500 mb-1">
                      <span>Produk ({bulkItems.length}):</span>
                      <span>{formatIDR(bulkItemTotal - boxFee)}</span>
                    </div>
                    <div className="flex justify-between px-4 text-xs font-500 mb-2">
                      <span>Packaging Fee:</span>
                      <span>{formatIDR(boxFee)}</span>
                    </div>
                    <div className="pt-2 border-t border-dashed border-[#C8A36E] mx-4 flex justify-between">
                      <span>Total ({bulkQty} Box):</span>
                      <span>{formatIDR(totalBulkPrice)}</span>
                    </div>
                  </div>
                  <button
                    onClick={handleAddToCartBulk}
                    disabled={bulkItems.length === 0}
                    className="w-full py-4 rounded-xl text-base font-700 text-white flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 active:scale-95"
                    style={{ background: "#A60A0C", boxShadow: "0 8px 24px rgba(166,10,12,0.3)" }}
                  >
                    <ShoppingBag size={18} />
                    Tambah ke Keranjang
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Cart Drawer rendered here to be outside the sticky header */}
      <CartDrawer />
    </div>
  );
}

// ── Page: Cover ───────────────────────────────────────────────────────────────
function CoverPage() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-between text-center pt-10 pb-16" style={{ background: "linear-gradient(135deg, #A84020 0%, #682005 100%)" }}>
      {/* Top Banner (Menu Book) */}
      <div className="w-full flex flex-col items-center mt-4 mb-8">
        <div className="relative inline-block px-12 py-4">
          {/* Red brush stroke background */}
          <div className="absolute inset-0 bg-[#ff2a2a]" style={{ filter: "url(#brush-edges)", transform: "rotate(-1deg) scaleY(0.9)" }} />
          <h1 className="relative z-10 font-serif text-5xl md:text-6xl font-400 tracking-tight" style={{ color: "#FCEEC2", textShadow: "1px 1px 2px rgba(0,0,0,0.2)" }}>
            Menu Book
          </h1>
        </div>
        <p className="text-white text-lg mt-5 font-300 tracking-wide">Bakery And Ice Cream</p>
      </div>

      {/* Circle Logo */}
      <div className="w-48 h-48 md:w-56 md:h-56 bg-white rounded-full flex flex-col items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.3)] my-auto">
        <div className="relative w-24 h-24 md:w-28 md:h-28 mb-1">
          <Image src="/Logo/freenow.jpeg" alt="FreeNow Mascot" fill className="object-contain" />
        </div>
        <div className="text-center">
          <p className="text-[#A60A0C] font-900 text-2xl md:text-3xl leading-none">FreeNow<span className="text-[10px] align-top">®</span></p>
          <p className="text-[#A60A0C] font-800 text-[10px] md:text-[11px] tracking-tight uppercase">Topping Lebih Banyak</p>
        </div>
      </div>

      {/* Info */}
      <div className="text-white text-center mb-8">
        <p className="text-base font-300">Buka setiap hari</p>
        <p className="text-xl font-600 my-1">07:00-23:00</p>
        <p className="text-base font-300">Jl. Poros Sunu, Makassar</p>
      </div>

      {/* Bottom Hashtag */}
      <div className="relative inline-block mt-4 px-10 py-3">
        <div className="absolute inset-0 bg-[#F8ECD5]" style={{ filter: "url(#brush-edges)", transform: "rotate(1deg) scaleY(0.9)" }} />
        <span className="relative z-10 text-[#591605] font-serif font-700 text-xl md:text-2xl tracking-wide">
          #toppinglebihbanyak
        </span>
      </div>
    </div>
  );
}

// ── Page: TOC ─────────────────────────────────────────────────────────────────
function TocPage({ pages, allProducts, categories, onJump, pageIndex, totalPages }: { pages: PageDef[]; allProducts: Product[]; categories: DynamicCategory[]; onJump: (idx: number) => void; pageIndex: number; totalPages: number }) {
  const allRows: ({ type: "category"; catId: string; pageIndex: number } | { type: "product"; product: Product })[] = [];

  categories.forEach((cat) => {
    const p = pages.find((p) => p.type === "products" && p.category === cat.id);
    if (!p) return;
    const index = pages.indexOf(p);
    const products = allProducts.filter((prod) => prod.category === cat.id);
    
    allRows.push({ type: "category", catId: cat.id, pageIndex: index });
    products.forEach((prod) => allRows.push({ type: "product", product: prod }));
  });

  const bulkBoxPage = pages.find((p) => p.type === "bulk-box");
  if (bulkBoxPage) {
    allRows.push({ type: "category", catId: "bulk-box", pageIndex: pages.indexOf(bulkBoxPage) });
  }

  const rowsPerPage = 15;
  const startIndex = pageIndex * rowsPerPage;
  const visibleRows = allRows.slice(startIndex, startIndex + rowsPerPage);

  return (
    <div className="flex flex-col text-left py-4 min-h-[480px]">
      <div className="text-center mb-6">
        <span className="text-[10px] font-700 uppercase tracking-[0.3em] text-[#C8A36E]">
          Daftar Isi {totalPages > 1 ? `(${pageIndex + 1}/${totalPages})` : ""}
        </span>
        <h3 className="text-2xl font-900 mt-1 text-[#362321]">Menu Utama</h3>
      </div>
      
      <div className="w-full space-y-2 flex-1">
        {visibleRows.map((row) => {
          if (row.type === "category") {
            const isBulk = row.catId === "bulk-box";
            const cat = isBulk ? { name: "FreeNow Custom Bulk", emoji: "📦" } : categories.find(c => c.id === row.catId);
            return (
              <button
                key={`cat-${row.catId}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onJump(row.pageIndex);
                }}
                className="w-full pb-1 mt-4 transition-opacity hover:opacity-70"
                style={{ borderBottom: "1px dashed rgba(200,163,110,0.4)" }}
              >
                <div className="pointer-events-none flex items-center justify-between w-full">
                  <span className="flex items-center gap-2 font-800 text-[#A60A0C] text-sm">
                    <span>{cat?.emoji || "🍰"}</span>
                    {cat?.name || "Menu"}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-700 bg-[#A60A0C] text-white px-2 py-0.5 rounded-full shadow-sm tracking-wider uppercase">
                      Pilih
                    </span>
                    <span className="text-[10px] font-600 text-[#C8A36E]">
                      Hal {row.pageIndex + 1}
                    </span>
                  </div>
                </div>
              </button>
            );
          } else {
            const prod = row.product;
            return (
              <div key={prod.id} className="flex justify-between items-center text-[11px] font-500 text-[#5a3b38] pl-2">
                <span className="truncate pr-2">- {prod.name}</span>
                <span className="font-600 shrink-0 text-[#362321]">
                  {prod.originalPrice && <del className="text-gray-400 mr-1 text-[9px]">{formatIDR(prod.originalPrice)}</del>}
                  {formatIDR(prod.price)}
                </span>
              </div>
            );
          }
        })}
      </div>
    </div>
  );
}

// ── Page: Products ────────────────────────────────────────────────────────────
function ProductsPage({
  products,
  category,
  categories,
  isFirstInCategory,
  onBackToMenu,
  onOrder,
}: {
  products: Product[];
  category: string;
  categories: DynamicCategory[];
  isFirstInCategory: boolean;
  onBackToMenu: () => void;
  onOrder: (product: Product) => void;
}) {
  const cat = categories.find(c => c.id === category);
  const label = cat?.name || "Kategori";

  return (
    <div>
      {isFirstInCategory ? (
        <div className="flex items-center justify-between mb-8 mt-6 relative ml-2 pr-2">
          <div className="relative inline-block px-4 py-1">
            <div className="absolute inset-0 bg-[#ff2a2a]" style={{ filter: "url(#brush-edges)", transform: "rotate(-1deg) scaleY(0.9)" }} />
            <span className="relative z-10 text-xs md:text-sm font-800 uppercase text-white tracking-widest">{label}</span>
          </div>
          
          <button 
            onClick={(e) => { e.stopPropagation(); onBackToMenu(); }}
            className="text-[10px] font-700 text-[#362321] px-3 py-1.5 bg-white border border-gray-200 rounded shadow-sm relative z-10 shrink-0"
          >
            <div className="pointer-events-none flex items-center">
              Semua Menu!
            </div>
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between mb-6 mt-6 pb-2 border-b border-gray-300 relative">
          <div className="relative inline-block px-4 py-1">
            <div className="absolute inset-0 bg-[#ff2a2a]" style={{ filter: "url(#brush-edges)", transform: "rotate(-1deg) scaleY(0.9)" }} />
            <span className="relative z-10 text-xs md:text-sm font-800 uppercase text-white tracking-widest">{label}</span>
          </div>
          <button 
            onClick={(e) => { e.stopPropagation(); onBackToMenu(); }}
            className="text-[10px] font-700 text-[#362321] px-3 py-1.5 bg-white border border-gray-200 rounded shadow-sm relative z-10 shrink-0"
          >
            <div className="pointer-events-none flex items-center">
              Semua Menu!
            </div>
          </button>
        </div>
      )}

      {/* Product list */}
      <div className="space-y-10 px-2 md:px-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onOrder={onOrder} categoryEmoji={cat?.emoji || "🍽️"} />
        ))}
      </div>
    </div>
  );
}

// ── ProductCard ───────────────────────────────────────────────────────────────
function ProductCard({ product, onOrder, categoryEmoji }: { product: Product; onOrder: (p: Product) => void, categoryEmoji: string }) {
  const isAvailable = product.isAvailable !== false;

  return (
    <button
      disabled={!isAvailable}
      onClick={(e) => {
        e.stopPropagation();
        if (isAvailable) onOrder(product);
      }}
      className={`w-full text-left transition-transform group block ${isAvailable ? 'hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer' : 'opacity-60 cursor-not-allowed'}`}
    >
      <div className="pointer-events-none flex gap-4 md:gap-6 w-full items-center relative pb-2">
        {/* Image - Cutout style */}
        <div className={`relative w-24 h-28 md:w-32 md:h-36 shrink-0 mix-blend-multiply ${!isAvailable ? 'grayscale' : ''}`}>
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-contain"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-4xl bg-gray-200 rounded-xl">
              {categoryEmoji}
            </div>
          )}
          {!isAvailable && (
            <div className="absolute inset-0 flex items-center justify-center">
               <span className="bg-red-600 text-white font-900 text-xs md:text-sm px-3 py-1 rounded-sm shadow-md rotate-[-15deg]">HABIS</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-center min-w-0 pr-1">
          <div className="flex justify-between items-start gap-2">
            <div>
              <h4 className="font-900 text-sm md:text-base uppercase text-black leading-tight tracking-tight">
                {product.name}
              </h4>
              <p className="text-xs text-gray-700 mt-1 line-clamp-2">
                {product.description || "Food description"}
              </p>
              {product.toppings && product.toppings.length > 0 && (
                <p className="text-[10px] mt-1 text-[#FF3333] font-600">
                  + Pilihan Topping
                </p>
              )}
            </div>
            
            {/* Red Price Circle */}
            <div className="flex flex-col items-center shrink-0" style={{ marginTop: "2px" }}>
              {product.originalPrice && (
                <del className="text-[9px] md:text-[10px] text-gray-400 font-700 leading-none mb-1">{formatShortPrice(product.originalPrice)}</del>
              )}
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#FF3333] flex items-center justify-center text-white font-900 text-xs md:text-sm shadow-sm">
                {formatShortPrice(product.price)}
              </div>
            </div>
          </div>
          
          {/* Black Underline */}
          <div className="w-full h-[1px] bg-black mt-3 opacity-80"></div>
        </div>
      </div>
    </button>
  );
}

// ── Page: Bulk Box ────────────────────────────────────────────────────────────
function BulkBoxPage({ onOrder }: { onOrder: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[480px] text-center py-6 px-4">
      <div className="text-center mb-8 mt-4">
        <span className="text-[10px] font-700 uppercase tracking-[0.3em] text-[#C8A36E]">
          Paket Spesial
        </span>
        <h3 className="text-2xl font-900 mt-1 text-[#362321]">FreeNow Custom Bulk</h3>
      </div>

      <div className="w-32 h-32 md:w-40 md:h-40 bg-white rounded-full flex flex-col items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.1)] mb-6 border-4 border-[#F8ECD5]">
        <span className="text-6xl md:text-7xl">📦</span>
      </div>
      
      <p className="text-sm md:text-base text-[#5a3b38] mb-8 leading-relaxed max-w-[260px] font-500">
        Pilih hingga 4 produk favoritmu dalam satu box. Sempurna untuk hadiah atau dinikmati bersama!
      </p>
      
      <button
        onClick={(e) => { e.stopPropagation(); onOrder(); }}
        className="w-full max-w-[220px] py-4 rounded-2xl text-white font-800 text-sm md:text-base shadow-lg transition-all hover:-translate-y-1 active:scale-[0.98] flex items-center justify-center gap-2"
        style={{ background: "#A60A0C", boxShadow: "0 8px 24px rgba(166,10,12,0.25)" }}
      >
        <Plus size={18} />
        Mulai Custom Box
      </button>
    </div>
  );
}

// ── Page: Back cover ──────────────────────────────────────────────────────────
function BackCoverPage({ onBackToMenu }: { onBackToMenu: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[380px] text-center py-10">
      <span className="text-5xl mb-5">🙏</span>

      <div className="flex items-center gap-3 mb-5">
        <div className="w-8 h-px" style={{ background: "#C8A36E" }} />
        <span
          className="text-[10px] font-700 uppercase tracking-[0.3em]"
          style={{ color: "#C8A36E" }}
        >
          Terima Kasih
        </span>
        <div className="w-8 h-px" style={{ background: "#C8A36E" }} />
      </div>

      <h3
        className="text-2xl md:text-3xl font-900 mb-3"
        style={{ color: "#362321" }}
      >
        Sampai Jumpa Lagi!
      </h3>
      <p
        className="text-sm max-w-xs mb-10 leading-relaxed"
        style={{ color: "#5a3b38" }}
      >
        Kami senang melayani Anda. Nikmati setiap gigitan penuh kebahagiaan
        bersama FreeNow.
      </p>

      <button
        onClick={(e) => { e.stopPropagation(); onBackToMenu(); }}
        className="px-7 py-3.5 rounded-xl transition-all hover:opacity-90 active:scale-95 mb-3"
        style={{ background: "rgba(200,163,110,0.1)", border: "1px solid rgba(200,163,110,0.3)" }}
      >
        <div className="pointer-events-none flex items-center gap-2 font-700 text-sm text-[#C8A36E]">
          <List size={16} />
          Kembali ke Daftar Menu
        </div>
      </button>

      <p className="mt-10 text-xs" style={{ color: "rgba(90,59,56,0.5)" }}>
        FreeNow Bakery & Ice Cream · Jl. Poros Sunu, Makassar
      </p>
    </div>
  );
}
