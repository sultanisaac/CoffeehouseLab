import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { formatIDR } from "@/lib/utils";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { getAllProducts, getCategories } from "@/lib/redis";

export default async function FeaturedMenu() {
  const allProducts = await getAllProducts();
  const categories = await getCategories();
  const availableProducts = allProducts.filter(p => p.isAvailable);
  let products = availableProducts.filter(p => p.isFeatured).slice(0, 10);

  if (products.length === 0) {
    return null;
  }

  return (
    <section id="featured-menu" className="py-12 md:py-16" style={{ background: "#F5F7FB" }}>
      <ScrollReveal className="section-container">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-sm font-600 uppercase tracking-widest" style={{ color: "#C8A36E" }}>
            Menu Unggulan
          </span>
          <h2 className="text-3xl md:text-4xl font-700 mt-3" style={{ color: "#362321" }}>
            Bestseller Kami 🔥
          </h2>
          <p className="mt-3 text-base max-w-md mx-auto" style={{ color: "#5a3b38" }}>
            Produk-produk paling disukai pelanggan setia FreeNow.
          </p>
        </div>

        {/* Product Grid */}
        <div className="max-w-7xl mx-auto px-2 sm:px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-5">
            {products.map((product, i) => {
              const cat = categories.find(c => c.id === product.category);
              return (
              <div
                key={product.id}
                className="product-card group hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(200,163,110,0.15)] transition-all duration-500 ease-out flex flex-col bg-white"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                {/* Image area */}
                <div
                  className="relative w-full overflow-hidden shrink-0"
                  style={{
                    paddingTop: "65%",
                    background: "linear-gradient(135deg, #F8F3E8 0%, #f0e5cc 100%)",
                  }}
                >
                  <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full text-[9px] font-700 tracking-widest text-white shadow-sm" style={{ background: "#C8A36E" }}>
                    TERLARIS
                  </div>
                  {product.imageUrl ? (
                    <Image 
                      src={product.imageUrl} 
                      alt={product.name} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-4xl">
                      {cat?.emoji || "🍽️"}
                    </div>
                  )}
                </div>
                {/* Content */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col">
                  {/* Title and Price */}
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-700 text-[15px] sm:text-base leading-snug transition-colors group-hover:text-[#C8A36E]" style={{ color: "#362321" }}>
                      {product.name}
                    </h3>
                    <div className="flex flex-col items-end text-right shrink-0">
                      {product.originalPrice && (
                        <del className="text-[10px] text-gray-400 font-500 mb-0.5">{formatIDR(product.originalPrice)}</del>
                      )}
                      <span className="text-[15px] sm:text-base font-700 whitespace-nowrap" style={{ color: "#A60A0C" }}>
                        {formatIDR(product.price)}
                      </span>
                    </div>
                  </div>
                  
                  {/* Description */}
                  <p className="text-[11px] sm:text-xs leading-relaxed mb-4 text-gray-500 line-clamp-2">
                    {product.description}
                  </p>
                  
                  {/* Badges */}
                  <div className="flex items-center gap-2 mb-5 mt-auto">
                     <span className="px-2 py-0.5 rounded-full text-[9px] font-700 uppercase tracking-wider" style={{ background: "#F8F3E8", color: "#C8A36E" }}>
                        {cat?.emoji} {cat?.name || "Kategori"}
                     </span>
                  </div>

                  {/* Full Width Button */}
                  <Link
                    href={`/book`}
                    className="w-full flex items-center justify-center gap-2 text-xs font-600 py-2.5 rounded-xl transition-all border shadow-sm hover:shadow-md hover:bg-[#F3EAD3]"
                    style={{ background: "#FDFBF7", color: "#362321", borderColor: "#F3EAD3" }}
                    id={`add-to-cart-featured-${product.id}`}
                  >
                    <ShoppingBag size={14} className="w-3.5 h-3.5" />
                    Menu
                  </Link>
                </div>
              </div>
            )})}
          </div>
        </div>

        {/* View all */}
        <div className="text-center mt-10">
          <Link
            href="/book"
            id="view-all-menu-btn"
            className="inline-flex items-center gap-2 btn-outline px-8 py-3"
          >
            Lihat Semua Menu
            <ArrowRight size={16} />
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
