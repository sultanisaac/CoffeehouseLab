import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function AboutSnippet() {
  return (
    <section
      id="about-snippet"
      className="py-12 md:py-16"
      style={{ background: "#F8F3E8" }}
    >
      <ScrollReveal className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <Image 
                src="/hero-section/about-snippet.png" 
                alt="Tentang FreeNow Bakery & Ice Cream" 
                fill 
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            {/* Floating stat card */}
            <div
              className="absolute -bottom-6 -right-4 md:-right-8 glass-card px-5 py-4 shadow-xl"
              style={{ background: "rgba(255,255,250,0.95)" }}
            >
              <div className="text-3xl font-700" style={{ color: "#A60A0C" }}>
                5+
              </div>
              <div className="text-sm font-500 mt-1" style={{ color: "#362321" }}>
                Menu Kategori
              </div>
            </div>
            <div
              className="absolute -top-6 -left-4 md:-left-8 glass-card px-5 py-4 shadow-xl"
              style={{ background: "rgba(255,255,250,0.95)" }}
            >
              <div className="text-3xl font-700" style={{ color: "#C8A36E" }}>
                07 sampai 23
              </div>
              <div className="text-sm font-500 mt-1" style={{ color: "#362321" }}>
                Buka Setiap Hari
              </div>
            </div>
          </div>

          {/* Text side */}
          <div>
            <span
              className="text-sm font-600 uppercase tracking-widest"
              style={{ color: "#C8A36E" }}
            >
              Tentang FreeNow
            </span>
            <h2
              className="text-3xl md:text-4xl font-700 mt-3 mb-5 leading-tight"
              style={{ color: "#362321" }}
            >
              Topping Lebih Banyak,{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #A60A0C, #C8A36E)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Rasa Lebih Bahagia
              </span>
            </h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: "#5a3b38" }}>
              FreeNow Bakery & Ice Cream hadir untuk menghadirkan kebahagiaan lewat
              setiap gigitan. Kami percaya bahwa semakin banyak topping, semakin
              banyak kebahagiaan itulah filosofi <strong>#ToppingLebihBanyak</strong> kami.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: "#5a3b38" }}>
              Dari roti segar panggang setiap hari, ice cream dengan pilihan topping
              berlimpah, pizza crispy, hingga kue ulang tahun custom semua ada di satu
              tempat, Jl. Poros Sunu, Makassar.
            </p>
            <Link
              href="/about"
              id="about-snippet-link"
              className="inline-flex items-center gap-2 font-600 text-sm transition-all hover:gap-3"
              style={{ color: "#A60A0C" }}
            >
              Cerita Selengkapnya
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
