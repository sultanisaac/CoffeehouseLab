"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, ArrowRight, Sparkles } from "lucide-react";
import { formatIDR } from "@/lib/utils";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Product, DynamicCategory } from "@/lib/redis";

interface Props {
  products: Product[];
  categories: DynamicCategory[];
}

export default function FeaturedMenuClient({ products, categories }: Props) {
  if (!products || products.length === 0) return null;

  const getCat = (catId: string) => categories.find((c) => c.id === catId);

  return (
    <section id="featured-menu" className="py-14 md:py-20 bg-[#FFFFFF] border-b border-[#EDEEEE]">
      <ScrollReveal className="section-container">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs uppercase tracking-widest font-700 bg-[#E7F1BF] text-[#007042] mb-3">
            <Sparkles size={13} className="text-[#007042]" />
            Curated Signatures
          </div>
          <h2 className="text-2xl md:text-4xl font-900 text-[#1E3932] tracking-tight mb-3">
            Signature &amp; Lab Favorites ☕
          </h2>
          <p className="text-sm sm:text-base text-[#666666] max-w-lg mx-auto font-light leading-relaxed">
            Distinctive espresso creations, single-origin pour-overs, and artisanal pastries curated by our baristas.
          </p>
        </div>

        {/* Uniform 3-Column Grid with Equal Card Sizes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch mb-12">
          {products.slice(0, 6).map((product) => {
            const cat = getCat(product.category);
            return (
              <div
                key={product.id}
                className="rounded-3xl bg-white border border-[#EDEEEE] p-5 sm:p-6 flex flex-col justify-between hover:shadow-[0_12px_32px_rgba(0,112,66,0.08)] hover:-translate-y-1 transition-all duration-300 group shadow-[0_4px_16px_rgba(0,0,0,0.02)]"
              >
                <div>
                  {/* Image Area with Badges */}
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-4 bg-[#FBFBFA] border border-[#EDEEEE]">
                    <div className="absolute top-2.5 left-2.5 right-2.5 z-10 flex items-center justify-between pointer-events-none">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-800 tracking-wider text-white bg-[#007042] shadow-sm flex items-center gap-1">
                        <span>{cat?.emoji || "☕"}</span>
                        <span>{cat?.name || "SIGNATURE"}</span>
                      </span>
                      {product.isFeatured && (
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-800 tracking-wider text-[#1E3932] bg-[#D2A049] shadow-sm">
                          ★ ROASTER&apos;S CHOICE
                        </span>
                      )}
                    </div>

                    {product.imageUrl ? (
                      <Image
                        src={product.imageUrl}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-4xl">
                        {cat?.emoji || "☕"}
                      </div>
                    )}
                  </div>

                  {/* Title & Price */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-800 text-base sm:text-lg text-[#1E3932] leading-snug group-hover:text-[#007042] transition-colors">
                      {product.name}
                    </h3>
                    <div className="text-right shrink-0">
                      {product.originalPrice && (
                        <del className="text-[10px] text-gray-400 block font-normal">
                          {formatIDR(product.originalPrice)}
                        </del>
                      )}
                      <span className="text-sm sm:text-base font-800 text-[#007042]">
                        {formatIDR(product.price)}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-[#666666] leading-relaxed mb-5 line-clamp-2 font-light">
                    {product.description}
                  </p>
                </div>

                {/* Card Order Button */}
                <div className="pt-3 border-t border-[#EDEEEE]">
                  <Link
                    href="/book"
                    id={`order-menu-${product.id}`}
                    className="w-full py-2.5 px-4 rounded-full border border-[#007042] text-[#007042] hover:bg-[#007042] hover:text-white text-xs font-700 uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200"
                  >
                    <ShoppingBag size={14} />
                    Order in Menu
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Menu CTA */}
        <div className="text-center">
          <Link
            href="/book"
            id="view-all-menu-btn"
            className="btn-pill-primary inline-flex items-center gap-2.5 px-8 py-3.5 text-xs uppercase tracking-wider shadow-md hover:scale-105 transition-all"
          >
            <span>Explore Complete Menu Book</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
