import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { 
  Leaf, 
  Flame, 
  MapPin, 
  Scale, 
  Droplets, 
  ArrowRight, 
  Coffee,
  CheckCircle2
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Our Story & Sanctuary | Coffeehouse Lab",
  description:
    "Discover the heritage, roasting science, and tranquil sanctuary philosophy behind Coffeehouse Lab. Specialty coffee crafted with precision in Cikini, Central Jakarta.",
  keywords: [
    "Coffeehouse Lab",
    "About Coffeehouse Lab",
    "Specialty Coffee Roaster Jakarta",
    "Artisanal Coffee Jakarta",
    "Giesen Roastery Jakarta",
    "Single Origin Indonesia",
    "Coffee Sanctuary Cikini",
    "Pour Over Bar Jakarta",
  ],
  alternates: { canonical: "https://coffeehouselab.vercel.app/about" },
  openGraph: {
    title: "Our Story & Sanctuary | Coffeehouse Lab",
    description: "Where Roasting Science Meets Botanical Sanctuary in Cikini, Central Jakarta.",
    url: "https://coffeehouselab.vercel.app/about",
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    images: [{ url: "https://coffeehouselab.vercel.app/og-image.png", width: 1200, height: 630, alt: "Coffeehouse Lab Roastery & Sanctuary" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Story & Sanctuary | Coffeehouse Lab",
    description: "Bridging Indonesian single origin terroir with empirical roasting science.",
    creator: "@coffeehouselab",
    site: "@coffeehouselab",
    images: ["https://coffeehouselab.vercel.app/og-image.png"],
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Coffeehouse Lab",
  url: "https://coffeehouselab.com/about",
  description: "Bridging Indonesian single origin terroirs with precision sensory roasting science and sanctuary hospitality.",
  mainEntity: {
    "@type": "Organization",
    name: "Coffeehouse Lab",
    foundingDate: "2024",
    slogan: "Crafted to Perfection, Roasted with Passion",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Cikini Raya No. 45, Menteng",
      addressLocality: "Jakarta Pusat",
      addressRegion: "DKI Jakarta",
      postalCode: "10330",
      addressCountry: "ID",
    },
    areaServed: {
      "@type": "City",
      name: "Jakarta",
    },
    knowsAbout: [
      "Specialty Coffee Roasting",
      "Single Origin Pour Over",
      "SCA Sensory Cupping",
      "Espresso Lab Formulations",
      "Artisanal Pastry Pairings",
      "Botanical Coffee Sanctuary",
    ],
  },
};

const aboutBreadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://coffeehouselab.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Our Story",
      item: "https://coffeehouselab.com/about",
    },
  ],
};

const PILLARS = [
  {
    icon: <Leaf size={24} className="text-[#007042]" />,
    title: "Direct Trade Terroir",
    subtitle: "Farm Level Traceability",
    desc: "We work directly with generational micro lot farmers in Gayo, Toraja, Kintamani, and Flores, guaranteeing fair premiums and sustainable regenerative agriculture.",
  },
  {
    icon: <Flame size={24} className="text-[#E6A513]" />,
    title: "Precision Roasting",
    subtitle: "Giesen Drum Curves",
    desc: "Every single origin crop has a dedicated thermodynamic roast profile, monitored in real time to accentuate sweetness and aromatics without roast bitterness.",
  },
  {
    icon: <Scale size={24} className="text-[#8D644B]" />,
    title: "SCA Sensory Standard",
    subtitle: "Rigorous Cupping Table",
    desc: "Only lots cupping 84 points or higher earn a place on our tasting bar. Every batch is QC cupped within 24 hours of roasting by licensed Q graders.",
  },
  {
    icon: <Droplets size={24} className="text-[#007042]" />,
    title: "Circular Ecology",
    subtitle: "Zero Waste Grounds",
    desc: "All spent coffee grounds are donated to local Jakarta urban gardens for nutrient compost. 100% of our takeaway cups, bags, and straws are plant based biodegradable.",
  },
];

const TERROIRS = [
  {
    origin: "Aceh Gayo",
    region: "Sumatra, Indonesia",
    altitude: "1,500m MASL",
    process: "Wet Hulled / Semi Washed",
    notes: ["Dark Cocoa", "Cedar", "Sweet Pipe Tobacco", "Herbal Finish"],
    badgeColor: "#1A3C34",
  },
  {
    origin: "Toraja Sapan",
    region: "South Sulawesi, Indonesia",
    altitude: "1,700m MASL",
    process: "Fully Washed",
    notes: ["Bing Cherry", "Wild Mountain Honey", "Red Currant", "Velvet Body"],
    badgeColor: "#382F2D",
  },
  {
    origin: "Bali Kintamani",
    region: "Mount Batur, Bali",
    altitude: "1,350m MASL",
    process: "Natural Anaerobic",
    notes: ["Citrus Blossom", "Ripe Peach", "Brown Sugar", "Crisp Apple"],
    badgeColor: "#B15B11",
  },
  {
    origin: "Flores Bajawa",
    region: "Ngada Regency, Flores",
    altitude: "1,400m MASL",
    process: "Honey Processed",
    notes: ["Roasted Hazelnut", "Caramelized Sugar", "Warm Spice", "Milk Chocolate"],
    badgeColor: "#8D644B",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F7F7F7" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutBreadcrumbJsonLd) }}
      />

      {/* ── Compact Editorial Hero Banner with Roastery Image Backdrop ── */}
      <section className="relative pt-24 pb-14 md:pt-28 md:pb-16 overflow-hidden bg-[#1A3C34] text-white">
        {/* Roastery Backdrop Image */}
        <Image
          src="/tentang kami/About Section.jpg"
          alt="Coffeehouse Lab Sanctuary & Roastery"
          fill
          priority
          sizes="100vw"
          className="object-cover z-0 pointer-events-none opacity-30 brightness-90"
        />
        {/* Subtle geometric background glow and gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A3C34]/85 via-[#1A3C34]/80 to-[#1A3C34]/95 z-[1] pointer-events-none" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#E6A513_1px,transparent_1px)] [background-size:24px_24px] z-[2] pointer-events-none" />

        <div className="section-container relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-900 tracking-tight text-white leading-tight">
            Where Roasting Science <br className="hidden sm:inline" />
            <span className="text-[#E6A513] font-serif italic font-normal">
              Meets Botanical Sanctuary.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-2xl mx-auto font-light leading-relaxed">
            Born in Cikini, Central Jakarta, Coffeehouse Lab was established to honor Indonesia’s
            storied volcanic terroirs through rigorous sensory chemistry, custom drum roasting,
            and tranquil architectural hospitality.
          </p>
        </div>
      </section>

      {/* ── Main Story Split Section: Visual + Narrative ── */}
      <section className="section-container py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Narrative & Values */}
          <ScrollReveal className="lg:col-span-7 space-y-6">
            <div className="text-xs font-700 uppercase tracking-widest text-[#007042]">
              Origins & Craftsmanship
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-900 text-[#1A3C34] tracking-tight leading-snug">
              Crafting a Mindful Oasis <br className="hidden sm:inline" />
              for Every Savoring Sip.
            </h2>

            <div className="space-y-4 text-[#3D3935] text-base leading-relaxed font-normal">
              <p>
                Coffeehouse Lab began not as a commercial coffee chain, but as an experimental cupping
                room in Central Jakarta. We asked an essential question:{" "}
                <em className="text-[#1A3C34] font-500">
                  What happens when Indonesia’s ancient volcanic coffee terroirs are roasted with the empirical
                  precision of modern sensory science?
                </em>
              </p>
              <p>
                Our sanctuary in Cikini is centered around a custom matte black Giesen drum roaster.
                Each harvest from Aceh Gayo, Toraja Sapan, Bali Kintamani, and Flores Bajawa is analyzed for
                moisture density and roasted along custom thermal development curves, unlocking delicate floral
                aromatics, honey sweetness, and complex fruit notes without bitter charcoal over roasting.
              </p>
              <p>
                We believe great coffee deserves an equally thoughtful environment. High steel framed windows,
                natural daylight, living indoor botanicals, and hand chiseled volcanic stone counters frame a space
                designed to slow down the urban pulse, whether you are diving into deep work or sharing conversation
                over a single origin pour over.
              </p>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#EDEEEE]">
              <div className="p-3.5 rounded-2xl bg-white border border-[#EDEEEE] shadow-sm">
                <span className="block text-2xl font-900 text-[#007042]">100%</span>
                <span className="text-xs text-[#666666] font-500">Direct Trade Indonesian</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-[#EDEEEE] shadow-sm">
                <span className="block text-2xl font-900 text-[#E6A513]">84+</span>
                <span className="text-xs text-[#666666] font-500">SCA Minimum Score</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-[#EDEEEE] shadow-sm">
                <span className="block text-2xl font-900 text-[#1A3C34]">Giesen</span>
                <span className="text-xs text-[#666666] font-500">Precision Drum Roasting</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-[#EDEEEE] shadow-sm">
                <span className="block text-2xl font-900 text-[#8D644B]">0%</span>
                <span className="text-xs text-[#666666] font-500">Commercial Additives</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Featured Image Card */}
          <ScrollReveal className="lg:col-span-5" delay={0.2}>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white group">
              <div className="relative aspect-[9/15] sm:aspect-[9/14] lg:aspect-[9/15] w-full">
                <Image
                  src="/tentang kami/About Us.jpg"
                  alt="Coffeehouse Lab Roastery & Botanical Sanctuary Cikini"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Ambient vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A3C34]/85 via-transparent to-black/25 pointer-events-none" />

                {/* Floating Top Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1A3C34]/80 backdrop-blur-md text-white font-600 text-xs border border-white/20">
                    <MapPin size={12} className="text-[#E6A513]" /> Cikini Flagship Sanctuary
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#007042] text-white font-700 text-[10px] uppercase tracking-wider">
                    Roasting Live
                  </span>
                </div>

                {/* Bottom Story Caption */}
                <div className="absolute bottom-6 left-6 right-6 text-white pointer-events-none">
                  <span className="text-[11px] font-700 uppercase tracking-widest text-[#E6A513]">
                    The Roastery Experience
                  </span>
                  <h3 className="text-lg font-800 text-white mt-1 leading-snug">
                    Giesen Drum Roasting & Botanical Sanctuary Bar
                  </h3>
                  <p className="text-xs text-white/80 mt-1 font-light leading-relaxed">
                    Designed for mindful contemplation, specialty coffee appreciation, and calm focus.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Four Core Pillars ── */}
      <section className="py-16 md:py-20 bg-white border-y border-[#EDEEEE]">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-700 uppercase tracking-widest text-[#007042]">
              Foundational Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-900 text-[#1A3C34] tracking-tight mt-2">
              Four Pillars of The Lab
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#666666] font-light leading-relaxed">
              Every bean, roast profile, and interaction at Coffeehouse Lab is guided by four unwavering standards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar, i) => (
              <ScrollReveal
                key={i}
                delay={i * 0.1}
                className="p-7 rounded-2xl bg-[#F7F7F7] hover:bg-white border border-[#EDEEEE] hover:border-[#007042]/30 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white border border-[#EDEEEE] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-sm">
                    {pillar.icon}
                  </div>
                  <span className="text-[11px] font-700 uppercase tracking-wider text-[#666666] block mb-1">
                    {pillar.subtitle}
                  </span>
                  <h3 className="text-lg font-800 text-[#1A3C34] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#555555] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
                <div className="pt-5 mt-5 border-t border-[#EDEEEE]/80 flex items-center gap-1.5 text-xs font-700 text-[#007042]">
                  <CheckCircle2 size={14} /> Certified Standard
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Single Origin Terroir Showcase ── */}
      <section className="section-container py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-700 uppercase tracking-widest text-[#007042]">
              Indonesian Coffee Heritage
            </span>
            <h2 className="text-3xl sm:text-4xl font-900 text-[#1A3C34] tracking-tight mt-2">
              The Archipelago Terroirs
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#666666] font-light max-w-xl">
              Indonesia encompasses some of the planet’s richest volcanic microclimates.
              Here are the signature terroirs roasted at Coffeehouse Lab.
            </p>
          </div>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 text-xs font-700 uppercase tracking-wider text-[#007042] hover:text-[#016241] transition-colors"
          >
            Explore Digital Tasting Menu <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TERROIRS.map((terroir, i) => (
            <ScrollReveal
              key={i}
              delay={i * 0.1}
              className="bg-white rounded-3xl p-6 border border-[#EDEEEE] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-700 uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#1A3C34]/5 text-[#1A3C34]">
                    {terroir.region}
                  </span>
                  <Coffee size={18} className="text-[#007042]" />
                </div>
                <h3 className="text-xl font-900 text-[#1A3C34] mb-1">
                  {terroir.origin}
                </h3>
                <div className="space-y-1.5 text-xs text-[#666666] mb-5 font-medium">
                  <div className="flex items-center justify-between border-b border-[#F0F0F0] pb-1">
                    <span>Elevation:</span>
                    <span className="text-[#1A3C34] font-600">{terroir.altitude}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#F0F0F0] pb-1">
                    <span>Processing:</span>
                    <span className="text-[#1A3C34] font-600">{terroir.process}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-700 uppercase tracking-widest text-[#8A8885] block mb-2">
                    Sensory Tasting Notes
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {terroir.notes.map((note, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-600 px-2.5 py-1 rounded-lg bg-[#F7F7F7] text-[#3D3935] border border-[#EDEEEE]"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F0F0F0]">
                <Link
                  href="/book"
                  className="text-xs font-700 text-[#007042] hover:underline inline-flex items-center gap-1"
                >
                  Order Whole Bean or Brew <ArrowRight size={12} />
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── Roaster Manifesto & Editorial Quote ── */}
      <section className="section-container pb-16 md:pb-20">
        <div
          className="rounded-3xl p-8 sm:p-12 md:p-14 text-center relative overflow-hidden shadow-2xl text-white"
          style={{
            background: "linear-gradient(135deg, #1A3C34 0%, #1E3932 60%, #0F231E 100%)",
          }}
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#007042]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="text-4xl sm:text-5xl mb-6 block text-[#E6A513] font-serif">
              “
            </span>
            <blockquote className="text-xl sm:text-2xl md:text-3xl font-serif italic leading-relaxed text-white font-normal mb-8">
              True luxury is slowing down to notice what you taste. Every cup we pour
              is a testament to the farmer’s soil, the roaster’s flame, and the barista’s mindful hand.
            </blockquote>
            <div className="flex flex-col items-center">
              <span className="text-base font-800 text-white tracking-wide">
                Fajar Al Hadi
              </span>
              <span className="text-xs uppercase tracking-widest text-[#E6A513] font-600 mt-1">
                Head of Coffee & Co Founder, Coffeehouse Lab
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Sanctuary Invitation CTA ── */}
      <section className="bg-white py-14 md:py-16 border-t border-[#EDEEEE]">
        <div className="section-container text-center max-w-2xl mx-auto">
          <span className="text-xs font-700 uppercase tracking-widest text-[#007042]">
            Visit Us in Central Jakarta
          </span>
          <h2 className="text-3xl sm:text-4xl font-900 text-[#1A3C34] tracking-tight mt-2">
            Experience the Sanctuary
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#666666] font-light leading-relaxed">
            Whether you are looking for an exceptional morning pour over, a quiet afternoon desk with high speed fiber,
            or freshly roasted single origin beans for home brewing, our sanctuary doors are open daily.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/branches"
              className="btn-pill-primary inline-flex items-center gap-2 px-8 py-3.5 text-xs uppercase tracking-wider shadow-lg"
            >
              <MapPin size={15} /> Find Our Sanctuaries
            </Link>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#F7F7F7] hover:bg-[#EDEEEE] text-[#1A3C34] font-700 text-xs uppercase tracking-wider border border-[#EDEEEE] transition-colors"
            >
              <Coffee size={15} /> View Tasting Menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
