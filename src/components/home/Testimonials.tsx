"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Sparkles, Quote, Coffee } from "lucide-react";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Testimonial } from "@/lib/redis";

interface Props {
  testimonials: Testimonial[];
}

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: "default-1",
    name: "Raditya Pratama",
    review: "The V60 Gayo Honey at the slow bar had incredible jasmine and stone fruit clarity. Hands down the most peaceful roastery workspace in Jakarta.",
    rating: 5,
    source: "Specialty Pour-Over Regular",
    isActive: true,
    createdAt: "2026-01-01T00:00:00Z",
  },
  {
    id: "default-2",
    name: "Sarah Michelle",
    review: "Their Cold Brew Alchemy and Almond Croissant pair like heaven. The ambient lighting and calm acoustics make it an absolute refuge from the city hustle.",
    rating: 5,
    source: "Verified Sanctuary Guest",
    isActive: true,
    createdAt: "2026-01-01T00:00:00Z",
  },
  {
    id: "default-3",
    name: "Kevin Hendrawan",
    review: "Micro-batch roasted right before your eyes. The baristas actually explain the rate of rise and flavor notes with genuine knowledge and passion.",
    rating: 5,
    source: "Q-Grader & Coffee Enthusiast",
    isActive: true,
    createdAt: "2026-01-01T00:00:00Z",
  },
  {
    id: "default-4",
    name: "Amanda Sutanto",
    review: "Clean architectural aesthetic, world-class flat whites, and incredible natural light. Coffeehouse Lab has become our team's designated Friday sanctuary.",
    rating: 5,
    source: "Central Jakarta Regular",
    isActive: true,
    createdAt: "2026-01-01T00:00:00Z",
  },
];

export default function Testimonials({ testimonials }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const displayTestimonials =
    testimonials && testimonials.length > 0 ? testimonials : DEFAULT_TESTIMONIALS;

  // Check scroll positions
  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 20);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 20);
    }
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll, { passive: true });
      return () => el.removeEventListener("scroll", checkScroll);
    }
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -320 : 320;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="py-14 md:py-20 overflow-hidden relative" style={{ backgroundColor: "#1E3932" }}>
      {/* Ambient Lighting */}
      <div 
        className="absolute top-10 left-1/3 w-80 h-80 rounded-full opacity-20 pointer-events-none blur-3xl"
        style={{ background: "#007042" }}
      />
      <div 
        className="absolute bottom-0 right-10 w-72 h-72 rounded-full opacity-15 pointer-events-none blur-3xl"
        style={{ background: "#D2A049" }}
      />

      <ScrollReveal className="section-container relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-widest font-700 bg-white/10 border border-white/15 text-[#D2A049] mb-3 backdrop-blur-sm">
              <Sparkles size={13} className="text-[#D2A049]" />
              The Sanctuary Guestbook
            </div>
            <h2 className="text-2xl md:text-4xl font-900 text-white tracking-tight mb-2">
              Guest Reflections &amp; Sensory Notes
            </h2>
            <p className="text-sm sm:text-base text-white/75 max-w-lg font-light leading-relaxed">
              Real reflections from mindful drinkers, roastery regulars, and visitors who found their sanctuary in Central Jakarta.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all bg-white/10 border border-white/15 text-white hover:bg-[#D2A049] hover:text-[#1E3932] disabled:opacity-30 disabled:hover:bg-white/10 disabled:hover:text-white"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all bg-white/10 border border-white/15 text-white hover:bg-[#D2A049] hover:text-[#1E3932] disabled:opacity-30 disabled:hover:bg-white/10 disabled:hover:text-white"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Guestbook Scroll Container */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-5 pb-4 pt-1 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {displayTestimonials.map((review, idx) => (
            <div
              key={review.id || idx}
              className="w-[270px] sm:w-[320px] shrink-0 snap-start rounded-2xl bg-white/5 border border-white/10 p-5 sm:p-6 flex flex-col justify-between hover:border-[#D2A049]/40 hover:bg-white/[0.08] transition-all duration-300 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
            >
              <div>
                {/* Top Row: Stars + Quote Icon */}
                <div className="flex items-center justify-between mb-3.5">
                  <div className="flex items-center gap-1 text-[#D2A049]">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < review.rating ? "fill-[#D2A049] text-[#D2A049]" : "text-white/20"}
                      />
                    ))}
                  </div>
                  <Quote size={16} className="text-white/20" />
                </div>

                {/* Quote Content */}
                <p className="text-white/85 text-xs sm:text-sm leading-relaxed mb-4 font-light italic line-clamp-4">
                  &ldquo;{review.review}&rdquo;
                </p>
              </div>

              {/* Guest Profile Footer */}
              <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                {review.avatarUrl ? (
                  <div className="w-9 h-9 rounded-full overflow-hidden relative shrink-0 border border-white/20">
                    <Image src={review.avatarUrl} alt={review.name} fill className="object-cover" />
                  </div>
                ) : (
                  <div className="w-9 h-9 rounded-full bg-[#D2A049]/20 border border-[#D2A049]/40 text-[#D2A049] flex items-center justify-center font-800 text-xs shrink-0">
                    {review.name.charAt(0)}
                  </div>
                )}
                <div>
                  <div className="font-700 text-xs sm:text-sm text-white">{review.name}</div>
                  <div className="text-[11px] text-[#E7F1BF]/75 flex items-center gap-1 mt-0.5">
                    <Coffee size={10} className="text-[#D2A049]" />
                    <span>{review.source || "Verified Sanctuary Guest"}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
