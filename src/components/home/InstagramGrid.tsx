import type { CSSProperties } from "react";
import Image from "next/image";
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

export default async function InstagramGrid() {
  const posts = await getInstagramPosts();

  return (
    <section id="instagram-grid" className="py-12 md:py-16" style={{ background: "#F5F7FB" }}>
      <ScrollReveal className="section-container">
        <div className="text-center mb-10">
          <span className="text-sm font-600 uppercase tracking-widest" style={{ color: "#C8A36E" }}>
            @freenowofficial
          </span>
          <h2 className="text-3xl md:text-4xl font-700 mt-3 flex items-center justify-center gap-3" style={{ color: "#362321" }}>
            <InstagramIcon size={32} className="" style={{ color: "#C8A36E" }} />
            Di Instagram
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {posts.slice(0, 9).map((post) => (
              <a
                key={post.id}
                href="https://www.instagram.com/freenowofficial"
                target="_blank"
                rel="noopener noreferrer"
                id={`instagram-post-${post.id}`}
                className="group relative aspect-square rounded-2xl overflow-hidden flex items-center justify-center text-6xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(54,35,33,0.15)] hover:scale-[1.02]"
                style={{ background: post.color || "#F5F7FB" }}
              >
                {post.imageUrl && (
                  <Image src={post.imageUrl} alt="Instagram Post" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                )}
                {/* Hover overlay */}
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out backdrop-blur-[2px]"
                  style={{ background: "rgba(54,35,33,0.6)" }}
                >
                  <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 ease-out">
                    <InstagramIcon size={32} className="mx-auto text-white" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <a
            href="https://www.instagram.com/freenowofficial"
            target="_blank"
            rel="noopener noreferrer"
            id="instagram-follow-btn"
            className="inline-flex items-center gap-2 font-600 text-sm px-6 py-3 rounded-xl transition-all hover:gap-3"
            style={{ background: "#362321", color: "white" }}
          >
            <InstagramIcon size={16} />
            Follow @freenowofficial
          </a>
        </div>
      </ScrollReveal>
    </section>
  );
}
