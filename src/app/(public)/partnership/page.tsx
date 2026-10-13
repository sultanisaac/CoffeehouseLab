import type { Metadata } from "next";
import Image from "next/image";
import { Handshake, TrendingUp, Package, MessageCircle, ArrowRight, Mail } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Kemitraan B2B & Corporate Order — FreeNow Bakery & Ice Cream Makassar",
  description:
    "Peluang kerja sama dan kemitraan B2B dengan FreeNow Bakery & Ice Cream Makassar: Supplier bahan baku, Corporate Order & Catering Snack Box, dan Reseller resmi.",
  keywords: [
    "Kemitraan FreeNow",
    "Kerjasama B2B Makassar",
    "Snack Box Makassar",
    "Supplier Bakery Makassar",
    "Catering Ice Cream Makassar",
    "Reseller Kue Makassar",
    "Corporate Order Makassar",
  ],
  alternates: { canonical: "https://www.freenow-bakery.com/partnership" },
  openGraph: {
    title: "Kemitraan B2B — FreeNow Bakery & Ice Cream Makassar",
    description: "Peluang kerja sama B2B dengan FreeNow Bakery Makassar. Supplier, corporate order, dan reseller.",
    url: "https://www.freenow-bakery.com/partnership",
    type: "website",
    locale: "id_ID",
    images: [{ url: "/hero-section/Meta%20Data.png", width: 1200, height: 630, alt: "Kemitraan FreeNow Bakery" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kemitraan B2B — FreeNow Bakery & Ice Cream Makassar",
    description: "Peluang kerja sama B2B dan Corporate Order dengan FreeNow Bakery Makassar.",
    creator: "@coffeehouselab",
    site: "@coffeehouselab",
    images: ["/hero-section/Meta%20Data.png"],
  },
};

const partnershipJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Program Kemitraan & B2B FreeNow Bakery & Ice Cream",
  provider: {
    "@type": "Bakery",
    name: "FreeNow Bakery & Ice Cream",
    url: "https://www.freenow-bakery.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Cikini Raya No. 45",
      addressLocality: "Menteng",
      addressRegion: "Jakarta Pusat",
      addressCountry: "ID",
    },
  },
  areaServed: {
    "@type": "City",
    name: "Jakarta Pusat",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Layanan Kemitraan B2B",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Supplier & Vendor Bahan Baku Bakery & Ice Cream",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Corporate Order, Catering & Snack Box Acara Kantor",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Program Reseller & Distributor Roti FreeNow",
        },
      },
    ],
  },
};

const partnershipBreadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Beranda",
      item: "https://www.freenow-bakery.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Kemitraan B2B",
      item: "https://www.freenow-bakery.com/partnership",
    },
  ],
};

const PARTNERSHIP_TYPES = [
  {
    icon: <Package size={32} />,
    title: "Supplier & Vendor",
    desc: "Kami selalu mencari supplier bahan baku berkualitas (tepung, susu, buah-buahan segar, packaging) untuk menunjang produksi kami.",
  },
  {
    icon: <TrendingUp size={32} />,
    title: "Corporate Order / Catering",
    desc: "Penyediaan snack box, paket kue, atau ice cream cart untuk berbagai acara kantor, gathering, atau meeting skala besar.",
  },
  {
    icon: <Handshake size={32} />,
    title: "Reseller & Distributor",
    desc: "Ingin menjual produk unggulan FreeNow Bakery di toko atau cafe Anda? Kami menyediakan penawaran khusus untuk mitra reseller.",
  },
];

export default function PartnershipPage() {
  const waNumber = process.env.NEXT_PUBLIC_STORE_WHATSAPP || "6281234567890";
  
  return (
    <div className="pt-[72px] min-h-screen pb-20 md:pb-32" style={{ background: "#F5F7FB" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(partnershipJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(partnershipBreadcrumbJsonLd) }}
      />
      {/* Hero */}
      <ScrollReveal
        className="py-20 md:py-24 text-center px-4 relative overflow-hidden bg-[#362321]"
      >
        <Image
          src="/Kemitraan/partnership section.jpg"
          alt="Kemitraan FreeNow Bakery"
          fill
          priority
          sizes="100vw"
          className="object-cover z-0 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1211]/80 via-[#362321]/75 to-[#1A1211]/85 z-[1] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="text-sm font-600 uppercase tracking-widest" style={{ color: "#C8A36E" }}>Kemitraan (B2B)</span>
          <h1 className="text-4xl md:text-5xl font-700 mt-3 !text-white" style={{ color: "white" }}>Tumbuh Bersama FreeNow 🤝</h1>
          <p className="mt-4 text-base max-w-2xl mx-auto px-4" style={{ color: "rgba(255,255,255,0.75)" }}>
            Kami membuka peluang kolaborasi bisnis yang saling menguntungkan. Mari bersinergi dan ciptakan peluang baru bersama FreeNow Bakery & Ice Cream.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal className="section-container py-16" delay={0.1}>
        <div className="text-center mb-16">
          <h2 className="text-3xl font-700 mb-4" style={{ color: "#362321" }}>Peluang Kolaborasi</h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: "#5a3b38" }}>
            Kami percaya pada kekuatan kolaborasi. Berikut adalah beberapa bentuk kemitraan yang dapat kita jalin.
          </p>
        </div>

        {/* Partnership Types */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {PARTNERSHIP_TYPES.map((type, i) => (
            <div key={i} className="p-8 rounded-3xl text-center transition-all hover:-translate-y-2" style={{ background: "#FFFFFA", border: "1px solid rgba(200,163,110,0.15)", boxShadow: "0 10px 30px rgba(54,35,33,0.05)" }}>
              <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-6" style={{ background: "rgba(200,163,110,0.1)", color: "#C8A36E" }}>
                {type.icon}
              </div>
              <h3 className="text-xl font-700 mb-3" style={{ color: "#362321" }}>{type.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "#5a3b38" }}>{type.desc}</p>
            </div>
          ))}
        </div>

        {/* Contact Banner */}
        <div className="rounded-3xl p-8 md:p-14 relative overflow-hidden shadow-xl bg-[#362321] flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Layer 0: Background Image */}
          <Image
            src="/Kemitraan/partnership section.jpg"
            alt="Kolaborasi Kemitraan FreeNow"
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="object-cover z-0 pointer-events-none"
          />
          {/* Layer 1: Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A1211]/85 via-[#362321]/80 to-[#1A1211]/90 z-[1] pointer-events-none" />

          {/* Layer 2: Content */}
          <div className="text-center md:text-left flex-1 relative z-10">
            <span className="text-sm font-600 uppercase tracking-widest" style={{ color: "#C8A36E" }}>
              Kolaborasi Bisnis
            </span>
            <h2 className="text-2xl md:text-3xl font-700 mt-2 mb-3 !text-white" style={{ color: "white" }}>
              Tertarik Untuk Bekerjasama? 🤝
            </h2>
            <p className="text-sm md:text-base max-w-xl leading-relaxed" style={{ color: "rgba(255,255,255,0.75)" }}>
              Hubungi tim kami untuk mendiskusikan peluang kerja sama lebih lanjut. Kami siap mendengarkan proposal dan kebutuhan bisnis Anda.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto relative z-10">
            <a 
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent("Halo Coffeehouse Lab! Saya ingin berdiskusi mengenai peluang kemitraan B2B.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center justify-center gap-2 px-8 py-3.5 shadow-md hover:shadow-lg transition-all"
            >
              <MessageCircle size={18} /> Chat WhatsApp
            </a>
            <a 
              href="mailto:partner@coffeehouselab.com"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-600 text-sm border border-white/20 transition-colors backdrop-blur-sm shadow-xs"
            >
              <Mail size={18} /> Kirim Proposal
            </a>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
