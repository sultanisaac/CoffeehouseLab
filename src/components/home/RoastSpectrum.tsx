import Link from "next/link";
import { ArrowRight, Flame, Sparkles } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const ROAST_FLIGHTS = [
  {
    id: "blonde",
    name: "Blonde Roast",
    badge: "Light & Vibrant",
    level: "Level 1 of 3",
    color: "#E6A513",
    bgAccent: "rgba(230, 165, 19, 0.08)",
    borderAccent: "rgba(230, 165, 19, 0.3)",
    description:
      "A bright, crisp, and refreshing profile featuring delicate floral aromatics of jasmine and soft citrus blossom.",
    acidity: 4,
    body: 2,
    sweetness: 4,
    notes: ["Citrus Blossom", "Wild Honey", "Sweet Apricot"],
    brews: "V60 Pour Over · Iced Filter · AeroPress",
    origins: "Gayo Honey Process & Bali Kintamani",
    isSignature: false,
  },
  {
    id: "medium",
    name: "Medium Roast",
    badge: "Balanced & Rich",
    level: "Level 2 of 3",
    color: "#B15B11",
    bgAccent: "rgba(177, 91, 17, 0.08)",
    borderAccent: "rgba(177, 91, 17, 0.35)",
    description:
      "A harmonious balance between a smooth mouthfeel, roasted hazelnut aroma, and gentle caramel sweetness.",
    acidity: 3,
    body: 4,
    sweetness: 5,
    notes: ["Toasted Hazelnut", "Caramel", "Milk Chocolate"],
    brews: "Espresso Lab · Flat White · Chemex",
    origins: "Toraja Sapan Washed & Flores Bajawa",
    isSignature: true,
  },
  {
    id: "dark",
    name: "Dark Roast",
    badge: "Bold & Intense",
    level: "Level 3 of 3",
    color: "#7A003C",
    bgAccent: "rgba(122, 0, 60, 0.08)",
    borderAccent: "rgba(122, 0, 60, 0.3)",
    description:
      "Bold and full-bodied with aromatic smoky notes and an indulgent, lingering dark chocolate finish.",
    acidity: 2,
    body: 5,
    sweetness: 4,
    notes: ["85% Dark Cocoa", "Aromatic Clove", "Molasses"],
    brews: "French Press · Ristretto · Cold Drip",
    origins: "Mandheling Triple Pick & Java Preanger",
    isSignature: false,
  },
];

function Meter({ label, score, color }: { label: string; score: number; color: string }) {
  return (
    <div className="flex items-center justify-between text-xs py-1">
      <span className="text-[#8A8885] font-600">{label}</span>
      <div className="flex items-center gap-1.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className="w-2.5 h-2.5 rounded-full transition-all"
            style={{
              backgroundColor: i <= score ? color : "#E5E5E5",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function RoastSpectrum() {
  return (
    <section id="roast-spectrum" className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#EDEEEE]">
      <ScrollReveal className="section-container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs uppercase tracking-widest font-700 bg-[#F7F7F7] border border-[#EDEEEE] text-[#007042] mb-4">
            <Sparkles size={14} className="text-[#D2A049]" />
            Coffee Roast Spectrum
          </div>
          <h2 className="text-3xl md:text-5xl font-900 text-[#1E3932] tracking-tight mb-4">
            The 3-Roast Sensory Suite
          </h2>
          <p className="text-base text-[#666666] leading-relaxed font-light">
            Each roast profile at Coffeehouse Lab is calibrated with precision to illuminate the distinct terroir and natural aromatics of Indonesian coffee beans.
          </p>
        </div>

        {/* 3-Column Flight Suite */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-12">
          {ROAST_FLIGHTS.map((roast) => (
            <div
              key={roast.id}
              className={`relative rounded-3xl p-8 border transition-all duration-300 flex flex-col justify-between ${
                roast.isSignature
                  ? "shadow-[0_12px_40px_rgba(177,91,17,0.14)] -translate-y-2 lg:-translate-y-3 bg-[#FCFAF7]"
                  : "shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-xl hover:-translate-y-1 bg-white"
              }`}
              style={{
                borderColor: roast.borderAccent,
              }}
            >
              {/* Featured Tag for Signature Roast */}
              {roast.isSignature && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#B15B11] text-white text-[10px] font-800 uppercase tracking-widest px-4 py-1 rounded-full shadow-md">
                  ★ HOUSE SIGNATURE
                </div>
              )}

              <div>
                {/* Top Badge & Icon */}
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm"
                    style={{ backgroundColor: roast.bgAccent, color: roast.color }}
                  >
                    <Flame size={24} />
                  </div>
                  <span
                    className="text-[11px] font-800 uppercase tracking-wider px-3 py-1 rounded-full"
                    style={{ backgroundColor: roast.bgAccent, color: roast.color }}
                  >
                    {roast.badge}
                  </span>
                </div>

                {/* Roast Title & Level */}
                <h3 className="text-2xl font-800 text-[#1E3932] mb-1">
                  {roast.name}
                </h3>
                <span className="text-xs text-[#8A8885] font-600 block mb-4">
                  {roast.level}
                </span>

                {/* Description */}
                <p className="text-sm text-[#666666] leading-relaxed mb-6 font-light">
                  {roast.description}
                </p>

                {/* Sensory Radar Meters */}
                <div className="p-4 rounded-2xl bg-[#FBFBFA] border border-[#EDEEEE] mb-6 space-y-1">
                  <Meter label="Acidity & Brightness" score={roast.acidity} color={roast.color} />
                  <Meter label="Body & Mouthfeel" score={roast.body} color={roast.color} />
                  <Meter label="Caramel Sweetness" score={roast.sweetness} color={roast.color} />
                </div>

                {/* Tasting Notes */}
                <div className="mb-6">
                  <span className="text-[11px] font-700 uppercase tracking-wider text-[#8A8885] block mb-2">
                    Tasting Notes:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {roast.notes.map((note) => (
                      <span
                        key={note}
                        className="px-2.5 py-1 rounded-full text-xs font-700 border"
                        style={{
                          borderColor: roast.borderAccent,
                          color: roast.color,
                          backgroundColor: roast.bgAccent,
                        }}
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Brew Specs */}
                <div className="pt-4 border-t border-[#EDEEEE] space-y-2 mb-8">
                  <div>
                    <span className="text-[10px] font-700 uppercase tracking-wider text-[#8A8885] block">
                      Best Brew Methods:
                    </span>
                    <p className="text-xs font-600 text-[#1E3932]">{roast.brews}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-700 uppercase tracking-wider text-[#8A8885] block">
                      Selected Origins:
                    </span>
                    <p className="text-xs font-600 text-[#1E3932]">{roast.origins}</p>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <Link
                href="/book"
                className="btn-pill-primary w-full text-xs uppercase tracking-wider py-3.5 flex items-center justify-center gap-2 transition-all"
                style={{
                  backgroundColor: roast.isSignature ? "#B15B11" : "#1E3932",
                  color: "#FFFFFF",
                }}
              >
                Explore {roast.name.split(" ")[0]} in Menu
                <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
