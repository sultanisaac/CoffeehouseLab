import Link from "next/link";
import { ArrowRight, Flame, Globe2, Sparkles, Compass, ShieldCheck } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const PILLARS = [
  {
    icon: <Globe2 size={24} className="text-[#007042]" />,
    badge: "Terroir & Origin",
    title: "Direct Indonesian Trade",
    description:
      "We maintain direct partnerships with micro-lot growers across Gayo Highlands, Toraja Sapan, Bali Kintamani, and Flores Bajawa to source ethically harvested, exceptional cherries.",
    highlight: "100% Single-Origin Traceability",
    metric: "1,400m+ ASL",
  },
  {
    icon: <Flame size={24} className="text-[#B15B11]" />,
    badge: "Roast Precision",
    title: "Micro-Batch Alchemy",
    description:
      "Every batch is roasted in small quantities with meticulous rate-of-rise temperature curve logging, unlocking distinct terroir and natural floral-fruit complexity without scorched bitterness.",
    highlight: "Calibrated Roast Curves",
    metric: "Small-Batch Crafted",
  },
  {
    icon: <Sparkles size={24} className="text-[#D2A049]" />,
    badge: "The Third Place",
    title: "The Sanctuary Ritual",
    description:
      "More than a cafe, our Central Jakarta flagship is an acoustic sanctuary designed for mindful pauses, slow bar pour-over rituals, sensory discovery, and focused deep work.",
    highlight: "Artisanal Slow Bar & Espresso",
    metric: "Open Daily 07:00–23:00",
  },
];

export default function AboutSnippet() {
  return (
    <section
      id="about-snippet"
      className="py-20 md:py-28 bg-[#FBFBFA] border-b border-[#EDEEEE]"
    >
      <ScrollReveal className="section-container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs uppercase tracking-widest font-700 bg-[#E7F1BF] text-[#007042] mb-4">
            <Compass size={14} />
            Our Roastery Philosophy
          </div>
          <h2 className="text-3xl md:text-5xl font-900 text-[#1E3932] tracking-tight mb-5 leading-tight">
            Crafted by Science. <br className="hidden sm:inline" />
            <span
              style={{
                background: "linear-gradient(135deg, #007042, #D2A049)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Guided by Nature.
            </span>
          </h2>
          <p className="text-base text-[#666666] leading-relaxed font-light">
            At Coffeehouse Lab, every cup is an intentional dialogue between Indonesian fertile volcanic soil, laboratory roasting precision, and serene hospitality.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {PILLARS.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="group bg-white rounded-3xl p-8 border border-[#EDEEEE] shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_40px_rgba(0,112,66,0.08)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Top Badge & Metric */}
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#F7F7F7] border border-[#EDEEEE] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {pillar.icon}
                  </div>
                  <span className="text-[11px] font-700 uppercase tracking-wider text-[#8A8885] bg-[#F7F7F7] px-3 py-1 rounded-full border border-[#EDEEEE]">
                    {pillar.metric}
                  </span>
                </div>

                {/* Subtitle Badge */}
                <span className="text-xs font-700 uppercase tracking-widest text-[#007042] block mb-2">
                  Pillar 0{idx + 1} • {pillar.badge}
                </span>

                {/* Title */}
                <h3 className="text-xl font-800 text-[#1E3932] mb-3 leading-snug">
                  {pillar.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#666666] leading-relaxed mb-6 font-light">
                  {pillar.description}
                </p>
              </div>

              {/* Bottom Tag */}
              <div className="pt-4 border-t border-[#EDEEEE] flex items-center gap-2 text-xs font-700 text-[#1E3932]">
                <ShieldCheck size={16} className="text-[#007042]" />
                <span>{pillar.highlight}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Callout Bar */}
        <div className="rounded-2xl p-6 sm:p-8 bg-[#1E3932] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="text-center md:text-left">
            <h4 className="text-lg font-800 text-white mb-1">
              Curious about how we roast and brew?
            </h4>
            <p className="text-sm text-white/75 font-light">
              Explore our bean origin stories, green coffee sourcing ethics, and barista slow bar rituals.
            </p>
          </div>

          <Link
            href="/about"
            id="about-snippet-link"
            className="btn-pill-primary text-xs uppercase tracking-wider px-8 py-3.5 flex items-center gap-2.5 shrink-0 whitespace-nowrap bg-white text-[#1E3932] hover:bg-[#E7F1BF]"
          >
            Discover Our Story &amp; Origins
            <ArrowRight size={15} />
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
