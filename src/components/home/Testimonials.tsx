"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useRef, useEffect } from "react";

import type { Testimonial } from "@/lib/redis";

interface Props {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logic
  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const container = scrollRef.current;
        // If we reached the end, scroll back to the beginning
        if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 10) {
          container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          container.scrollBy({ left: 350, behavior: 'smooth' });
        }
      }
    }, 4000); // 4 seconds interval

    return () => clearInterval(interval);
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      // Get the width of one card + gap (approx 344px on mobile, 424px on desktop)
      // Using a safe estimate that works well for both
      const scrollAmount = direction === "left" ? -350 : 350;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="py-20" style={{ background: "#FFFFFA" }}>
      <ScrollReveal className="section-container">
        <div className="text-center mb-12">
          <span className="text-sm font-600 uppercase tracking-widest block mb-2" style={{ color: "#C8A36E" }}>
            Ulasan Pelanggan
          </span>
          <h2 className="text-3xl md:text-4xl font-700" style={{ color: "#362321" }}>
            Apa Kata Mereka?
          </h2>
        </div>

        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {testimonials.filter(t => t.isActive).map((review) => (
            <div 
              key={review.id} 
              className="flex-none w-[320px] md:w-[400px] p-6 rounded-2xl snap-center flex flex-col"
              style={{ background: "#F5F7FB", border: "1px solid rgba(200, 163, 110, 0.15)" }}
            >
              <div className="flex gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={14}
                    className={star <= (review.rating || 5) ? "fill-[#C8A36E] text-[#C8A36E]" : "fill-transparent text-gray-300"}
                  />
                ))}
              </div>
              <p className="text-sm italic mb-6 leading-relaxed" style={{ color: "#5a3b38" }}>
                "{review.review}"
              </p>

              <div className="flex items-center gap-3 mt-auto">
                {review.avatarUrl ? (
                  <div className="w-10 h-10 flex-shrink-0 rounded-full relative overflow-hidden bg-gray-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={review.avatarUrl} 
                      alt={`Profil ${review.name}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-10 h-10 flex-shrink-0 rounded-full flex items-center justify-center font-700 text-white" style={{ background: "linear-gradient(135deg, #A60A0C, #C8A36E)" }}>
                    {review.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <div className="font-600 text-sm" style={{ color: "#362321" }}>{review.name}</div>
                  <div className="text-xs" style={{ color: "#8a7a78" }}>{review.source}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center items-center gap-4 mt-4 md:mt-8">
          <button 
            onClick={() => scroll('left')}
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:-translate-y-1"
            style={{ background: "#FFFFFA", border: "1px solid rgba(200, 163, 110, 0.4)", color: "#A60A0C", boxShadow: "0 4px 12px rgba(54, 35, 33, 0.05)" }}
            aria-label="Ulasan sebelumnya"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:-translate-y-1"
            style={{ background: "#FFFFFA", border: "1px solid rgba(200, 163, 110, 0.4)", color: "#A60A0C", boxShadow: "0 4px 12px rgba(54, 35, 33, 0.05)" }}
            aria-label="Ulasan selanjutnya"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </ScrollReveal>
    </section>
  );
}
