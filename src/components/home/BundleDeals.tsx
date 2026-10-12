import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatIDR } from "@/lib/utils";
import ScrollReveal from "@/components/ui/ScrollReveal";

const BUNDLES = [
  {
    id: "movie-night",
    emoji: "🎬",
    name: "Movie Night Combo",
    description: "2 Ice Cream + 1 Pizza Mini + 2 Milkshake. Sempurna untuk nonton bareng!",
    price: 75000,
    originalPrice: 90000,
    tag: "Hemat 17%",
  },
  {
    id: "family-bakery",
    emoji: "🏠",
    name: "Family Bakery Box",
    description: "1 Loaf Bread + 4 Croissant + 1 Whole Cake Mini. Sarapan sekeluarga!",
    price: 85000,
    originalPrice: 105000,
    tag: "Hemat 19%",
  },
  {
    id: "birthday-party",
    emoji: "🎂",
    name: "Birthday Party Pack",
    description: "1 Birthday Cake + 5 Ice Cream + 3 Pizza. Rayakan momen spesialmu!",
    price: 180000,
    originalPrice: 220000,
    tag: "Paling Populer",
  },
];

export default function BundleDeals() {
  return (
    <section id="bundle-deals" className="py-12 md:py-16" style={{ background: "#F8F3E8" }}>
      <ScrollReveal className="section-container">
        <div className="text-center mb-12">
          <span className="text-sm font-600 uppercase tracking-widest" style={{ color: "#C8A36E" }}>
            Bundle Hemat
          </span>
          <h2 className="text-3xl md:text-4xl font-700 mt-3" style={{ color: "#362321" }}>
            Paket Spesial 🎁
          </h2>
          <p className="mt-3 text-base max-w-md mx-auto" style={{ color: "#5a3b38" }}>
            Beli paket bundel, hemat lebih banyak!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BUNDLES.map((bundle, i) => (
            <div
              key={bundle.id}
              className="relative rounded-2xl p-6 overflow-hidden transition-all hover:-translate-y-2"
              style={{
                background: i === 2
                  ? "linear-gradient(135deg, #A60A0C 0%, #850809 100%)"
                  : "#FFFFFA",
                border: i === 2
                  ? "none"
                  : "1px solid rgba(200,163,110,0.2)",
                boxShadow: i === 2
                  ? "0 12px 40px rgba(166,10,12,0.3)"
                  : "0 4px 24px rgba(54,35,33,0.06)",
                transition: "all 0.3s ease",
              }}
            >
              {/* Tag */}
              <div
                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-700 mb-4"
                style={{
                  background: i === 2 ? "rgba(255,255,255,0.2)" : "rgba(166,10,12,0.08)",
                  color: i === 2 ? "white" : "#A60A0C",
                }}
              >
                {bundle.tag}
              </div>

              <div className="text-5xl mb-4">{bundle.emoji}</div>

              <h3
                className="font-700 text-lg mb-2"
                style={{ color: i === 2 ? "white" : "#362321" }}
              >
                {bundle.name}
              </h3>
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: i === 2 ? "rgba(255,255,255,0.8)" : "#5a3b38" }}
              >
                {bundle.description}
              </p>

              <div className="flex items-end gap-2 mb-5">
                <span
                  className="text-2xl font-700"
                  style={{ color: i === 2 ? "white" : "#A60A0C" }}
                >
                  {formatIDR(bundle.price)}
                </span>
                <span
                  className="text-sm line-through pb-0.5"
                  style={{ color: i === 2 ? "rgba(255,255,255,0.5)" : "#aaa" }}
                >
                  {formatIDR(bundle.originalPrice)}
                </span>
              </div>

              <Link
                href="/book"
                id={`bundle-${bundle.id}-btn`}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-600 text-sm transition-all"
                style={{
                  background: i === 2 ? "white" : "#A60A0C",
                  color: i === 2 ? "#A60A0C" : "white",
                }}
              >
                Pesan Paket Ini
                <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
