"use client";

import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ShoppingBag,
  List,
  X,
  Plus,
  Minus,
  Coffee,
} from "lucide-react";
import type { Product, DynamicCategory, Topping, GlobalSettings } from "@/lib/redis";
import { formatIDR } from "@/lib/utils";
import { useCart } from "@/components/cart/CartProvider";
import CartDrawer from "@/components/cart/CartDrawer";

// ── Coffeehouse Lab Palette ───────────────────────────────────────────────────
const C = {
  forest: "#1E3932",
  siren: "#007042",
  gold: "#D2A049",
  paper: "#FAF7F2",
  cream: "#F2EDE3",
  ink: "#1E3932",
  muted: "#5C6B66",
  line: "rgba(30,57,50,0.12)",
};

const BOX_NAME = "Roastery Tasting Box";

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
  tocRows += 1; // Add row for the Roastery Tasting Box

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
    <div ref={ref} className="page relative h-full" style={{ overflow: "hidden" }}>
      {/* Paper background (inner layer — react-pageflip overrides the root's inline style) */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: C.paper }} />
      {/* Book spine on the left to simulate pages */}
      <div
        className="absolute left-0 top-0 bottom-0 w-7 z-10 pointer-events-none"
        style={{
          background: "linear-gradient(to right, rgba(30,57,50,0.16), rgba(30,57,50,0.05) 40%, transparent)",
          boxShadow: "inset -2px 0 4px rgba(0,0,0,0.04)",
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
          className="absolute bottom-4 right-6 text-xs font-600 z-10 tracking-widest"
          style={{ color: "rgba(30,57,50,0.4)" }}
        >
          {String(props.number).padStart(2, "0")}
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

  // Tasting Box State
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

    // Format selected add-ons for display: e.g. "1x Flat White (+ Oat Milk, Extra Shot)"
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
      name: BOX_NAME,
      price: bulkItemTotal,
      imageUrl: "📦",
      quantity: bulkQty,
      selectedToppings: formattedBoxContents,
      category: "bulk-box",
    });

    import("react-hot-toast").then((mod) => mod.default.success(`${BOX_NAME} added to your cart! ☕`));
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

    import("react-hot-toast").then((mod) => mod.default.success(`${selectedProduct.name} added to your cart! ☕`));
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

  const addonButton = (topping: Topping, isSelected: boolean, onClick: () => void) => (
    <button
      key={topping.id}
      onClick={onClick}
      className="flex items-center gap-2 p-3 rounded-xl text-left transition-all"
      style={{
        background: isSelected ? "rgba(0,112,66,0.08)" : C.cream,
        border: `1.5px solid ${isSelected ? C.siren : C.line}`,
      }}
    >
      <span className="text-xl">{topping.emoji}</span>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-600 truncate" style={{ color: C.ink }}>{topping.name}</p>
        <p className="text-xs" style={{ color: C.gold }}>+{formatIDR(topping.price)}</p>
      </div>
      {isSelected && (
        <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: C.siren }}>
          <span className="text-white text-xs">✓</span>
        </div>
      )}
    </button>
  );

  return (
    <div
      className="min-h-screen overflow-hidden"
      style={{
        background: "radial-gradient(ellipse at top, #24473E 0%, #1E3932 45%, #0F1F1B 100%)",
      }}
    >
      <div className="flex flex-col items-center justify-center min-h-screen py-6 md:py-10">

        {/* Floating Home Link */}
        <Link
          href="/"
          className="fixed top-4 left-4 z-[60] flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.3)] transition-transform hover:scale-105 active:scale-95"
          style={{ border: `2px solid ${C.gold}66` }}
          title="Back to Home"
        >
          <div className="relative w-9 h-9 rounded-full overflow-hidden">
            <Image
              src="/Logo/CoffehouseLab.jpg"
              alt="Coffeehouse Lab Home"
              fill
              sizes="36px"
              className="object-cover"
            />
          </div>
        </Link>

        {/* Floating Cart Button */}
        {totalItems > 0 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              openCart();
            }}
            id="book-cart-btn"
            className="fixed top-4 right-4 z-[60] flex items-center gap-2 px-4 py-2.5 rounded-full bg-white shadow-xl transition-transform active:scale-95"
            style={{ border: `1.5px solid ${C.siren}`, color: C.ink }}
            title="Open Cart"
          >
            <div className="relative">
              <ShoppingBag size={20} style={{ color: C.siren }} />
              <span
                className="absolute -top-2 -right-2 w-4 h-4 rounded-full text-[10px] font-700 flex items-center justify-center text-white"
                style={{ background: C.siren }}
              >
                {totalItems}
              </span>
            </div>
            <span className="text-xs font-700 hidden sm:block">Cart</span>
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

        <p className="mt-6 text-[11px] uppercase tracking-[0.3em] font-600 hidden md:block" style={{ color: "rgba(231,241,191,0.55)" }}>
          Drag the page corner or swipe to turn
        </p>
      </div>

      {/* Add-ons / Fast Checkout Modal */}
      {selectedProduct && (
        <>
          <div className="fixed inset-0 bg-black/50 z-[70] transition-opacity" onClick={closeModal} />
          <div
            className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-4"
            onClick={closeModal}
          >
            <div
              className="w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl"
              style={{ background: C.paper, maxHeight: "90vh", overflowY: "auto", animation: "scaleIn 0.3s ease" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-start gap-4 p-6 pb-5" style={{ borderBottom: `1px solid ${C.line}` }}>
                <div className="relative w-20 h-20 md:w-24 md:h-24 aspect-square shrink-0 rounded-2xl overflow-hidden" style={{ background: C.cream, border: `1px solid ${C.line}` }}>
                  {selectedProduct.imageUrl ? (
                    <Image src={selectedProduct.imageUrl} alt={selectedProduct.name} fill sizes="96px" className="object-cover" />
                  ) : (
                    <div className="flex items-center justify-center w-full h-full text-3xl">☕</div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-800 text-xl md:text-2xl mb-1 leading-tight" style={{ color: C.ink }}>{selectedProduct.name}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <p className="text-sm md:text-base font-700" style={{ color: C.siren }}>{formatIDR(selectedProduct.price)}</p>
                    {selectedProduct.originalPrice && (
                      <del className="text-xs md:text-sm text-gray-400 font-500">{formatIDR(selectedProduct.originalPrice)}</del>
                    )}
                  </div>
                  {selectedProduct.description && (
                    <p className="text-xs md:text-sm leading-relaxed" style={{ color: C.muted }}>
                      {selectedProduct.description}
                    </p>
                  )}
                </div>
                <button
                  onClick={closeModal}
                  className="p-2 shrink-0 rounded-full bg-black/5 hover:bg-black/10 transition-colors"
                  aria-label="Close"
                >
                  <X size={20} style={{ color: C.ink }} />
                </button>
              </div>

              <div className="p-6 pt-5">
                {/* Add-ons */}
                {selectedProduct.toppings && selectedProduct.toppings.length > 0 && (
                  <div className="mb-6">
                    <p className="font-700 text-sm mb-3" style={{ color: C.ink }}>
                      Customize with Add-ons ✨
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedProduct.toppings.map((topping) =>
                        addonButton(topping, selectedToppings.some((t) => t.id === topping.id), () => toggleTopping(topping))
                      )}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-600 text-sm" style={{ color: C.ink }}>Quantity</span>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-9 h-9 rounded-full flex items-center justify-center transition-colors" style={{ background: "rgba(0,112,66,0.1)" }}>
                      <Minus size={14} style={{ color: C.siren }} />
                    </button>
                    <span className="font-700 w-6 text-center" style={{ color: C.ink }}>{qty}</span>
                    <button onClick={() => setQty(qty + 1)} className="w-9 h-9 rounded-full flex items-center justify-center transition-colors" style={{ background: C.siren }}>
                      <Plus size={14} color="white" />
                    </button>
                  </div>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={handleAddToCart}
                  className="w-full py-4 rounded-full text-base font-700 text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 active:scale-95"
                  style={{ background: C.siren, boxShadow: "0 8px 24px rgba(0,112,66,0.3)" }}
                >
                  <ShoppingBag size={18} />
                  Add to Cart · {formatIDR(itemTotal)}
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Tasting Box Modal */}
      {isBulkModalOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-[70] transition-opacity" onClick={() => setIsBulkModalOpen(false)} />
          <div
            className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-4"
            onClick={() => setIsBulkModalOpen(false)}
          >
            <div
              className="w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl flex flex-col"
              style={{ background: C.paper, maxHeight: "90vh", animation: "scaleIn 0.3s ease" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between p-6 pb-4 shrink-0" style={{ borderBottom: `1px solid ${C.line}` }}>
                <div>
                  <h3 className="font-800 text-xl md:text-2xl mb-1" style={{ color: C.ink }}>{BOX_NAME}</h3>
                  <p className="text-xs md:text-sm" style={{ color: C.muted }}>
                    Curate up to 4 items ({bulkItems.length}/4 selected)
                  </p>
                </div>
                <button
                  onClick={() => setIsBulkModalOpen(false)}
                  className="p-2 shrink-0 rounded-full bg-black/5 hover:bg-black/10 transition-colors"
                  aria-label="Close"
                >
                  <X size={20} style={{ color: C.ink }} />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="p-6 overflow-y-auto">
                {bulkSelectedProduct ? (
                  <div>
                    <button onClick={() => setBulkSelectedProduct(null)} className="flex items-center gap-1 text-sm font-600 mb-4 hover:underline" style={{ color: C.siren }}>
                      <ChevronLeft size={16} /> Back
                    </button>
                    <div className="flex gap-4 items-center mb-6">
                      <div className="relative w-16 h-16 aspect-square shrink-0 rounded-xl overflow-hidden" style={{ background: C.cream, border: `1px solid ${C.line}` }}>
                        {bulkSelectedProduct.imageUrl ? (
                          <Image src={bulkSelectedProduct.imageUrl} alt={bulkSelectedProduct.name} fill sizes="64px" className="object-cover" />
                        ) : (
                          <div className="flex items-center justify-center w-full h-full text-2xl">☕</div>
                        )}
                      </div>
                      <div>
                        <h4 className="font-800 text-lg leading-tight" style={{ color: C.ink }}>{bulkSelectedProduct.name}</h4>
                        <p className="text-sm font-600" style={{ color: C.siren }}>{formatIDR(bulkSelectedProduct.price)}</p>
                      </div>
                    </div>

                    <p className="font-700 text-sm mb-3" style={{ color: C.ink }}>Customize with Add-ons ✨</p>
                    <div className="grid grid-cols-2 gap-2 mb-6">
                      {bulkSelectedProduct.toppings?.map((topping) =>
                        addonButton(topping, bulkSelectedToppings.some((t) => t.id === topping.id), () => toggleBulkTopping(topping))
                      )}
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
                      className="w-full py-3 rounded-full text-white font-700 transition-opacity hover:opacity-90"
                      style={{ background: C.forest }}
                    >
                      Confirm Selection
                    </button>
                  </div>
                ) : (
                  <>
                    {bulkItems.length > 0 && (
                      <div className="mb-6">
                        <p className="text-xs font-600 mb-2 uppercase tracking-wider" style={{ color: C.muted }}>Current Box Contents</p>
                        <div className="flex flex-col gap-2">
                          {bulkItems.map(item => (
                            <div key={item.tempId} className="flex items-center justify-between p-2.5 rounded-lg" style={{ background: C.cream, border: `1px solid ${C.line}` }}>
                              <div className="flex-1 min-w-0 pr-2">
                                <p className="text-xs font-700 truncate" style={{ color: C.ink }}>{item.product.name}</p>
                                {item.toppings.length > 0 && (
                                  <p className="text-[10px] truncate" style={{ color: C.siren }}>+ {item.toppings.map(t => t.name).join(", ")}</p>
                                )}
                              </div>
                              <button
                                onClick={() => setBulkItems(bulkItems.filter(i => i.tempId !== item.tempId))}
                                className="w-6 h-6 shrink-0 flex items-center justify-center bg-white rounded-full shadow-sm text-gray-400 hover:text-red-500"
                                aria-label="Remove item"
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
                            style={{ borderColor: C.line }}
                          >
                            <div className="relative w-12 h-12 aspect-square shrink-0 rounded-lg overflow-hidden" style={{ background: C.cream }}>
                              {p.imageUrl ? (
                                <Image src={p.imageUrl} alt={p.name} fill sizes="48px" className="object-cover" />
                              ) : (
                                <div className="flex items-center justify-center w-full h-full text-lg">☕</div>
                              )}
                            </div>
                            <div className="flex flex-col min-w-0 pr-2 flex-1">
                              <p className="text-xs font-700 line-clamp-1 w-full" style={{ color: C.ink }}>{p.name}</p>
                              <p className="text-[10px] mt-0.5 font-600" style={{ color: C.siren }}>{formatIDR(p.price)}</p>
                            </div>
                            <div className="w-6 h-6 shrink-0 rounded-full flex items-center justify-center" style={{ background: C.cream, border: `1px solid ${C.line}`, color: C.siren }}>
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
              <div className="p-6 shrink-0 bg-white border-t" style={{ borderColor: C.line }}>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-600 text-sm" style={{ color: C.ink }}>Box Quantity</span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setBulkQty(Math.max(1, bulkQty - 1))}
                      className="w-9 h-9 rounded-full flex items-center justify-center"
                      style={{ background: "rgba(0,112,66,0.1)" }}
                    >
                      <Minus size={14} style={{ color: C.siren }} />
                    </button>
                    <span className="font-700 w-6 text-center" style={{ color: C.ink }}>{bulkQty}</span>
                    <button
                      onClick={() => setBulkQty(bulkQty + 1)}
                      className="w-9 h-9 rounded-full flex items-center justify-center"
                      style={{ background: C.siren }}
                    >
                      <Plus size={14} color="white" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="w-full py-3 rounded-xl text-center font-700 text-sm" style={{ background: "rgba(210,160,73,0.08)", color: C.ink, border: `1px dashed ${C.gold}80` }}>
                    <div className="flex justify-between px-4 text-xs font-500 mb-1">
                      <span>Items ({bulkItems.length}):</span>
                      <span>{formatIDR(bulkItemTotal - boxFee)}</span>
                    </div>
                    <div className="flex justify-between px-4 text-xs font-500 mb-2">
                      <span>Packaging Fee:</span>
                      <span>{formatIDR(boxFee)}</span>
                    </div>
                    <div className="pt-2 border-t border-dashed mx-4 flex justify-between" style={{ borderColor: C.gold }}>
                      <span>Total ({bulkQty} Box):</span>
                      <span>{formatIDR(totalBulkPrice)}</span>
                    </div>
                  </div>
                  <button
                    onClick={handleAddToCartBulk}
                    disabled={bulkItems.length === 0}
                    className="w-full py-4 rounded-full text-base font-700 text-white flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 active:scale-95"
                    style={{ background: C.siren, boxShadow: "0 8px 24px rgba(0,112,66,0.3)" }}
                  >
                    <ShoppingBag size={18} />
                    Add to Cart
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
    <div
      className="absolute inset-0 flex flex-col items-center justify-between text-center pt-12 pb-14 px-8 overflow-hidden"
      style={{ background: "linear-gradient(160deg, #24473E 0%, #1E3932 50%, #12251F 100%)" }}
    >
      {/* Decorative gold frame */}
      <div className="absolute inset-5 rounded-[1.5rem] pointer-events-none" style={{ border: `1px solid ${C.gold}55` }} />
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(210,160,73,0.18), transparent 70%)" }} />

      {/* Top Title */}
      <div className="relative flex flex-col items-center mt-4">
        <span className="text-[10px] font-700 uppercase tracking-[0.4em] mb-4" style={{ color: C.gold }}>
          Est. Central Jakarta
        </span>
        <h1 className="font-900 text-5xl md:text-6xl tracking-tight leading-[0.95]" style={{ color: C.paper }}>
          The Tasting
          <br />
          <span style={{ color: C.gold }}>Book</span>
        </h1>
        <p className="text-sm mt-4 font-300 tracking-wide" style={{ color: "rgba(250,247,242,0.75)" }}>
          Specialty Coffee · Slow Bar · Artisanal Pairings
        </p>
      </div>

      {/* Circle Logo */}
      <div className="relative my-auto">
        <div className="w-44 h-44 md:w-52 md:h-52 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(0,0,0,0.35)]" style={{ background: C.paper, border: `3px solid ${C.gold}` }}>
          <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden">
            <Image src="/Logo/CoffehouseLab.jpg" alt="Coffeehouse Lab Emblem" fill sizes="160px" className="object-cover" />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="relative text-center mb-6" style={{ color: C.paper }}>
        <p className="font-800 text-xl tracking-tight">Coffeehouse Lab</p>
        <p className="text-[10px] uppercase tracking-[0.3em] mb-4" style={{ color: C.gold }}>Roastery & Sanctuary</p>
        <p className="text-sm font-300" style={{ color: "rgba(250,247,242,0.75)" }}>Open daily · 07:00 – 23:00 WIB</p>
        <p className="text-sm font-300" style={{ color: "rgba(250,247,242,0.75)" }}>Jl. Cikini Raya, Menteng, Central Jakarta</p>
      </div>

      {/* Bottom Tagline */}
      <div className="relative inline-flex items-center gap-2 px-6 py-2.5 rounded-full" style={{ background: "rgba(210,160,73,0.15)", border: `1px solid ${C.gold}66` }}>
        <Coffee size={14} style={{ color: C.gold }} />
        <span className="text-xs font-700 uppercase tracking-[0.25em]" style={{ color: C.gold }}>
          #CraftedToPerfection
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
        <span className="text-[10px] font-700 uppercase tracking-[0.3em]" style={{ color: C.gold }}>
          Table of Contents {totalPages > 1 ? `(${pageIndex + 1}/${totalPages})` : ""}
        </span>
        <h3 className="text-2xl font-900 mt-1" style={{ color: C.ink }}>The Menu</h3>
        <div className="w-10 h-[2px] mx-auto mt-3 rounded-full" style={{ background: C.siren }} />
      </div>

      <div className="w-full space-y-2 flex-1">
        {visibleRows.map((row) => {
          if (row.type === "category") {
            const isBulk = row.catId === "bulk-box";
            const cat = isBulk ? { name: BOX_NAME, emoji: "📦" } : categories.find(c => c.id === row.catId);
            return (
              <button
                key={`cat-${row.catId}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onJump(row.pageIndex);
                }}
                className="w-full pb-1 mt-4 transition-opacity hover:opacity-70"
                style={{ borderBottom: `1px dashed ${C.gold}66` }}
              >
                <div className="pointer-events-none flex items-center justify-between w-full">
                  <span className="flex items-center gap-2 font-800 text-sm" style={{ color: C.siren }}>
                    <span>{cat?.emoji || "☕"}</span>
                    {cat?.name || "Menu"}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-700 text-white px-2 py-0.5 rounded-full shadow-sm tracking-wider uppercase" style={{ background: C.forest }}>
                      Explore
                    </span>
                    <span className="text-[10px] font-600" style={{ color: C.gold }}>
                      p. {row.pageIndex + 1}
                    </span>
                  </div>
                </div>
              </button>
            );
          } else {
            const prod = row.product;
            return (
              <div key={prod.id} className="flex justify-between items-center text-[11px] font-500 pl-2" style={{ color: C.muted }}>
                <span className="truncate pr-2">– {prod.name}</span>
                <span className="font-600 shrink-0" style={{ color: C.ink }}>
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
  const label = cat?.name || "Category";

  return (
    <div>
      <div className={`flex items-center justify-between ${isFirstInCategory ? "mb-8" : "mb-6 pb-3"} mt-6 relative ml-1 pr-1`} style={!isFirstInCategory ? { borderBottom: `1px solid ${C.line}` } : undefined}>
        <div className="flex flex-col">
          {isFirstInCategory && (
            <span className="text-[9px] font-700 uppercase tracking-[0.3em] mb-1.5" style={{ color: C.gold }}>
              Chapter
            </span>
          )}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full" style={{ background: C.forest }}>
            <span className="text-sm">{cat?.emoji || "☕"}</span>
            <span className="text-xs md:text-sm font-800 uppercase text-white tracking-widest">{label}</span>
          </div>
        </div>

        <button
          onClick={(e) => { e.stopPropagation(); onBackToMenu(); }}
          className="text-[10px] font-700 px-3 py-1.5 bg-white rounded-full shadow-sm relative z-10 shrink-0"
          style={{ color: C.ink, border: `1px solid ${C.line}` }}
        >
          <div className="pointer-events-none flex items-center gap-1">
            <List size={11} />
            All Menu
          </div>
        </button>
      </div>

      {/* Product list */}
      <div className="space-y-6 px-1 md:px-2">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onOrder={onOrder} categoryEmoji={cat?.emoji || "☕"} />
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
      <div className="pointer-events-none flex gap-4 md:gap-5 w-full items-center relative pb-4" style={{ borderBottom: `1px solid ${C.line}` }}>
        {/* Image - strict 1:1 square */}
        <div
          className={`relative w-24 h-24 md:w-28 md:h-28 aspect-square shrink-0 rounded-2xl overflow-hidden shadow-sm ${!isAvailable ? 'grayscale' : ''}`}
          style={{ background: C.cream, border: `1px solid ${C.line}` }}
        >
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              sizes="112px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-4xl">
              {categoryEmoji}
            </div>
          )}
          {!isAvailable && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <span className="text-white font-900 text-[10px] md:text-xs px-2.5 py-1 rounded-sm shadow-md rotate-[-12deg] tracking-wider" style={{ background: C.forest }}>SOLD OUT</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-center min-w-0 pr-1">
          <div className="flex justify-between items-start gap-2">
            <div className="min-w-0">
              <h4 className="font-800 text-sm md:text-base leading-tight tracking-tight" style={{ color: C.ink }}>
                {product.name}
              </h4>
              <p className="text-xs mt-1 line-clamp-2 leading-relaxed" style={{ color: C.muted }}>
                {product.description || "Freshly crafted at the Lab."}
              </p>
              {product.toppings && product.toppings.length > 0 && (
                <p className="text-[10px] mt-1.5 font-700 uppercase tracking-wider" style={{ color: C.gold }}>
                  + Add-ons available
                </p>
              )}
            </div>

            {/* Price Badge */}
            <div className="flex flex-col items-center shrink-0" style={{ marginTop: "2px" }}>
              {product.originalPrice && (
                <del className="text-[9px] md:text-[10px] text-gray-400 font-700 leading-none mb-1">{formatShortPrice(product.originalPrice)}</del>
              )}
              <div className="w-11 h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center text-white font-800 text-xs md:text-sm shadow-sm" style={{ background: C.siren }}>
                {formatShortPrice(product.price)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}

// ── Page: Tasting Box ─────────────────────────────────────────────────────────
function BulkBoxPage({ onOrder }: { onOrder: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[480px] text-center py-6 px-4">
      <div className="text-center mb-8 mt-4">
        <span className="text-[10px] font-700 uppercase tracking-[0.3em]" style={{ color: C.gold }}>
          Curated Gifting
        </span>
        <h3 className="text-2xl font-900 mt-1" style={{ color: C.ink }}>{BOX_NAME}</h3>
      </div>

      <div className="w-32 h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center shadow-[0_0_24px_rgba(30,57,50,0.12)] mb-6" style={{ background: "white", border: `4px solid ${C.cream}` }}>
        <span className="text-6xl md:text-7xl">📦</span>
      </div>

      <p className="text-sm md:text-base mb-8 leading-relaxed max-w-[270px] font-500" style={{ color: C.muted }}>
        Curate up to 4 of your favorite brews and bakes in one box — perfect for gifting or sharing a slow morning together.
      </p>

      <button
        onClick={(e) => { e.stopPropagation(); onOrder(); }}
        className="w-full max-w-[230px] py-4 rounded-full text-white font-800 text-sm md:text-base shadow-lg transition-all hover:-translate-y-1 active:scale-[0.98] flex items-center justify-center gap-2"
        style={{ background: C.siren, boxShadow: "0 8px 24px rgba(0,112,66,0.25)" }}
      >
        <Plus size={18} />
        Build Your Box
      </button>
    </div>
  );
}

// ── Page: Back cover ──────────────────────────────────────────────────────────
function BackCoverPage({ onBackToMenu }: { onBackToMenu: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[380px] text-center py-10">
      <div className="relative w-20 h-20 rounded-full overflow-hidden mb-5 shadow-md" style={{ border: `2px solid ${C.gold}` }}>
        <Image src="/Logo/CoffehouseLab.jpg" alt="Coffeehouse Lab" fill sizes="80px" className="object-cover" />
      </div>

      <div className="flex items-center gap-3 mb-5">
        <div className="w-8 h-px" style={{ background: C.gold }} />
        <span className="text-[10px] font-700 uppercase tracking-[0.3em]" style={{ color: C.gold }}>
          Thank You
        </span>
        <div className="w-8 h-px" style={{ background: C.gold }} />
      </div>

      <h3 className="text-2xl md:text-3xl font-900 mb-3" style={{ color: C.ink }}>
        Until Your Next Cup
      </h3>
      <p className="text-sm max-w-xs mb-10 leading-relaxed" style={{ color: C.muted }}>
        It&apos;s a pleasure brewing for you. Savor every sip, every slow moment, at Coffeehouse Lab.
      </p>

      <button
        onClick={(e) => { e.stopPropagation(); onBackToMenu(); }}
        className="px-7 py-3.5 rounded-full transition-all hover:opacity-90 active:scale-95 mb-3"
        style={{ background: "rgba(0,112,66,0.08)", border: `1px solid ${C.siren}40` }}
      >
        <div className="pointer-events-none flex items-center gap-2 font-700 text-sm" style={{ color: C.siren }}>
          <List size={16} />
          Back to Table of Contents
        </div>
      </button>

      <p className="mt-10 text-xs" style={{ color: "rgba(30,57,50,0.5)" }}>
        Coffeehouse Lab · Jl. Cikini Raya, Menteng, Central Jakarta
      </p>
    </div>
  );
}
