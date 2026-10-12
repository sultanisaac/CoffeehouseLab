import os
import re

with open('src/app/book/MenuBookClient.tsx', 'r', encoding='utf-8') as f:
    original = f.read()

# 1. Imports
original = original.replace(
    'import { useState, useEffect, useCallback } from "react";',
    'import React, { useState, useEffect, useCallback, useRef } from "react";\nimport dynamic from "next/dynamic";'
)

# 2. Components
components = """
// ── Flipbook Components ───────────────────────────────────────────────────────
const HTMLFlipBook = dynamic(() => import('react-pageflip'), { ssr: false }) as any;

const Page = React.forwardRef<HTMLDivElement, React.PropsWithChildren<{ number?: number }>>((props, ref) => {
  return (
    <div ref={ref} className="page relative" style={{ background: "#FFFEF8", overflow: "hidden" }}>
      {/* Book spine on the left to simulate pages */}
      <div
        className="absolute left-0 top-0 bottom-0 w-7 z-10 pointer-events-none"
        style={{
          background: "linear-gradient(to right, rgba(0,0,0,0.15), rgba(0,0,0,0.05) 40%, transparent)",
          boxShadow: "inset -2px 0 4px rgba(0,0,0,0.05)",
        }}
      />
      <div className="pl-10 pr-6 pt-8 pb-10 h-full relative">
        {props.children}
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
"""
original = original.replace('// ── Main Component ────────────────────────────────────────────────────────────\nexport default function MenuBookClient({', components)

# 3. Component Body
pattern = re.compile(
    r'  const \[currentPage, setCurrentPage\].*?(?=      \{\/\* Topping \/ Fast Checkout Modal \*\/})',
    re.DOTALL
)

replacement = """  const [isMobile, setIsMobile] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 1000, height: 800 });
  const [mounted, setMounted] = useState(false);

  const { addItem, openCart, totalItems } = useCart();

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedToppings, setSelectedToppings] = useState<Topping[]>([]);
  const [qty, setQty] = useState(1);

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
  const pages = buildPages(initialProducts, perPage);

  const flipBook = useRef<any>(null);

  const goToPage = (idx: number) => {
    if (flipBook.current && flipBook.current.pageFlip) {
      flipBook.current.pageFlip().turnToPage(idx);
    }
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
      <div className="flex flex-col items-center justify-center min-h-screen py-6 md:py-10">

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
        <div className="relative w-full max-w-5xl px-4 flex justify-center cursor-grab active:cursor-grabbing">
          <HTMLFlipBook
            ref={flipBook}
            width={isMobile ? windowSize.width - 40 : 450}
            height={isMobile ? windowSize.height - 140 : 620}
            size="stretch"
            minWidth={300}
            maxWidth={500}
            minHeight={500}
            maxHeight={800}
            maxShadowOpacity={0.5}
            showCover={true}
            mobileScrollSupport={true}
            className="flipbook shadow-2xl"
            style={{ margin: '0 auto', boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}
          >
            {pages.map((page, index) => {
              if (page.type === "cover") {
                return (
                  <Page key={index}>
                    <CoverPage />
                  </Page>
                );
              }
              if (page.type === "toc") {
                return (
                  <Page key={index} number={index + 1}>
                    <TocPage 
                      pages={pages} 
                      allProducts={initialProducts}
                      pageIndex={page.tocPageIndex}
                      totalPages={page.totalTocPages}
                      onJump={(idx) => goToPage(idx)} 
                    />
                  </Page>
                );
              }
              if (page.type === "products") {
                return (
                  <Page key={index} number={index + 1}>
                    <ProductsPage
                      products={page.products}
                      category={page.category}
                      isFirstInCategory={page.isFirstInCategory}
                      onBackToMenu={() => goToPage(1)}
                      onOrder={(product) => openModal(product)}
                    />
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

"""

original = pattern.sub(replacement, original)

with open('src/app/book/MenuBookClient.tsx', 'w', encoding='utf-8') as f:
    f.write(original)

print("Modification complete!")
