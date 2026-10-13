import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { getInstagramPosts } from "@/lib/redis";

function InstagramIcon({ size = 24, className = "", style }: { size?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const DEFAULT_POSTS = [
  { id: "ig-1", imageUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80", color: "#1E3932", order: 1 },
  { id: "ig-2", imageUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80", color: "#2A2A2A", order: 2 },
  { id: "ig-3", imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=80", color: "#3B2F2F", order: 3 },
  { id: "ig-4", imageUrl: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80", color: "#1A3C34", order: 4 },
  { id: "ig-5", imageUrl: "https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=800&q=80", color: "#2E241E", order: 5 },
  { id: "ig-6", imageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80", color: "#1E3932", order: 6 },
];

export default async function InstagramGrid() {
  const rawPosts = await getInstagramPosts();
  const posts = rawPosts && rawPosts.length > 0 ? rawPosts : DEFAULT_POSTS;

  // Ensure baseItems has enough items to span wider than ultra-wide displays (minimum 12 cards per half)
  let baseItems = [...posts];
  if (baseItems.length > 0) {
    while (baseItems.length < 12) {
      baseItems = [...baseItems, ...posts];
    }
  }

  // Duplicate for seamless infinite loop (two identical halves translate -50% seamlessly)
  const marqueeItems = [...baseItems, ...baseItems];

  return (
    <section id="instagram-grid" className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#EDEEEE] overflow-hidden">
      <ScrollReveal className="section-container mb-12">
        <div className="text-center max-w-xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs uppercase tracking-widest font-700 bg-[#E7F1BF] text-[#007042] mb-4">
            <InstagramIcon size={14} />
            @coffeehouselab
          </div>
          <h2 className="text-3xl md:text-5xl font-900 text-[#1E3932] tracking-tight mb-4">
            Moments in Our Sanctuary
          </h2>
          <p className="text-base text-[#666666] font-light leading-relaxed">
            Follow our daily slow bar brews, roast profiles, and serene cafe moments. Tag <strong className="text-[#007042] font-600">#CoffeehouseLab</strong> to be featured.
          </p>
        </div>
      </ScrollReveal>

      {/* Infinite Marquee Track */}
      {marqueeItems.length > 0 && (
        <div className="relative w-full overflow-hidden py-4">
          {/* Subtle edge fade gradients */}
          <div className="absolute top-0 left-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 right-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div
            className="animate-marquee flex gap-6 px-4"
            style={{ animationDuration: `${Math.max(30, baseItems.length * 3.5)}s` }}
          >
            {marqueeItems.map((post, idx) => (
              <a
                key={`${post.id}-${idx}`}
                href="https://www.instagram.com/coffeehouselab"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-[240px] sm:w-[280px] aspect-square rounded-[2rem] overflow-hidden shrink-0 border border-[#EDEEEE] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
                style={{ background: post.color || "#F7F7F7" }}
              >
                {post.imageUrl ? (
                  <Image
                    src={post.imageUrl}
                    alt="Coffeehouse Lab Instagram Moment"
                    fill
                    sizes="280px"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-5xl">
                    ☕
                  </div>
                )}

                {/* Atmospheric Dark Green Glass Hover Overlay */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 text-center text-white backdrop-blur-[2px]"
                  style={{ background: "rgba(26,60,52,0.85)" }}
                >
                  <InstagramIcon size={32} className="text-[#D2A049] mb-2" />
                  <span className="text-xs font-700 uppercase tracking-widest text-[#E7F1BF] flex items-center gap-1">
                    View on Instagram
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Prominent Social CTA Button */}
      <div className="text-center mt-12">
        <a
          href="https://www.instagram.com/coffeehouselab"
          target="_blank"
          rel="noopener noreferrer"
          id="instagram-follow-btn"
          className="btn-pill-primary inline-flex items-center gap-2.5 px-8 py-3.5 text-xs uppercase tracking-wider shadow-md hover:scale-105 transition-all"
        >
          <InstagramIcon size={16} />
          Follow @coffeehouselab on Instagram
          <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  );
}
