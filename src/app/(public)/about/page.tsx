import type { Metadata } from "next";
import Image from "next/image";
import { Heart, Leaf, Users, Star } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Tentang Kami — Cerita FreeNow Bakery & Ice Cream Makassar",
  description:
    "Kenali cerita, nilai, dan filosofi di balik FreeNow Bakery & Ice Cream — bakery & ice cream lokal Makassar dengan komitmen #ToppingLebihBanyak di Jl. Poros Sunu dan outlet lainnya.",
  keywords: [
    "Tentang FreeNow",
    "Cerita FreeNow Bakery",
    "FreeNow Ice Cream",
    "Profil FreeNow Makassar",
    "Sejarah FreeNow Bakery",
    "#ToppingLebihBanyak",
    "Bakery Makassar",
  ],
  alternates: { canonical: "https://www.freenow-bakery.com/about" },
  openGraph: {
    title: "Tentang Kami — FreeNow Bakery & Ice Cream Makassar",
    description: "Cerita, nilai, dan filosofi di balik toko kue & es krim premium Makassar dengan #ToppingLebihBanyak.",
    url: "https://www.freenow-bakery.com/about",
    type: "website",
    locale: "id_ID",
    images: [{ url: "/hero-section/Meta%20Data.png", width: 1200, height: 630, alt: "Tentang FreeNow Bakery & Ice Cream" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tentang Kami — FreeNow Bakery & Ice Cream Makassar",
    description: "Cerita, nilai, dan semangat di balik FreeNow Bakery & Ice Cream Makassar.",
    creator: "@coffeehouselab",
    site: "@coffeehouselab",
    images: ["/hero-section/Meta%20Data.png"],
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "Tentang FreeNow Bakery & Ice Cream",
  url: "https://www.freenow-bakery.com/about",
  description: "Cerita, filosofi, dan nilai-nilai FreeNow Bakery & Ice Cream Makassar dengan konsep #ToppingLebihBanyak.",
  mainEntity: {
    "@type": "Organization",
    name: "FreeNow Bakery & Ice Cream",
    foundingDate: "2020",
    slogan: "#ToppingLebihBanyak",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Cikini Raya No. 45",
      addressLocality: "Menteng",
      addressRegion: "Jakarta Pusat",
      addressCountry: "ID",
    },
    areaServed: {
      "@type": "City",
      name: "Jakarta Pusat",
    },
    knowsAbout: [
      "Artisan Bakery",
      "Soft Ice Cream",
      "Pastry & Pizza",
      "Milkshake",
      "Custom Cakes",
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
      name: "Beranda",
      item: "https://www.freenow-bakery.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Tentang Kami",
      item: "https://www.freenow-bakery.com/about",
    },
  ],
};

const VALUES = [
  { icon: <Leaf size={24} />, title: "Bahan Segar", desc: "Kami menggunakan bahan-bahan segar berkualitas tinggi yang dipilih dengan cermat setiap harinya." },
  { icon: <Heart size={24} />, title: "Topping Berlimpah", desc: "Filosofi kami sederhana: #ToppingLebihBanyak = lebih banyak kebahagiaan untuk setiap pelanggan." },
  { icon: <Users size={24} />, title: "Cinta Komunitas", desc: "FreeNow hadir untuk menjadi bagian dari momen spesial keluarga dan komunitas Makassar." },
  { icon: <Star size={24} />, title: "Kualitas Premium", desc: "Setiap produk dibuat dengan standar tinggi, dari adonan hingga packaging, tanpa kompromi." },
];

export default function AboutPage() {
  const settings = {
    storyTitle: "Kenapa ",
    storyHighlight: "FreeNow",
    storyParagraph1: 'FreeNow Bakery & Ice Cream lahir dari keyakinan sederhana: makanan yang enak seharusnya bisa dinikmati siapa saja, kapan saja, dengan bebas. Nama "FreeNow" mencerminkan kebebasan itu bebas memilih topping, bebas menikmati setiap gigitan.',
    storyParagraph2: "Berlokasi di Jl. Cikini Raya, Menteng, Jakarta Pusat, sanctuary kami buka setiap hari dari pagi hingga malam. Kami menyajikan racikan kopi specialty, single origin pour over, espresso lab, dan pastry artisanal berkualitas tertinggi.",
    storyParagraph3: "Tagline #ToppingLebihBanyak bukan sekadar slogan ini adalah janji kami untuk selalu memberikan lebih dari yang kamu harapkan.",
    storyImage: "/tentang kami/761084920_17870795220630736_6881527873763140849_n.png"
  };

  return (
    <div className="pt-[72px] min-h-screen pb-20 md:pb-32" style={{ background: "#F5F7FB" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutBreadcrumbJsonLd) }}
      />
      {/* Hero */}
      <ScrollReveal
        className="py-20 md:py-24 text-center px-4 relative overflow-hidden bg-[#362321]"
      >
        <Image
          src="/tentang kami/about section.jpg"
          alt="Tentang FreeNow Bakery"
          fill
          priority
          sizes="100vw"
          className="object-cover z-0 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1211]/80 via-[#362321]/75 to-[#1A1211]/85 z-[1] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="text-sm font-600 uppercase tracking-widest" style={{ color: "#C8A36E" }}>Tentang Kami</span>
          <h1 className="text-4xl md:text-5xl font-700 mt-3 !text-white" style={{ color: "white" }}>Cerita FreeNow 🍦</h1>
          <p className="mt-4 text-base max-w-xl mx-auto px-4" style={{ color: "rgba(255,255,255,0.75)" }}>
            Dari passion untuk berbagi kebahagiaan, kami hadir dengan topping berlimpah dan produk-produk terbaik.
          </p>
        </div>
      </ScrollReveal>

      {/* Brand Story */}
      <ScrollReveal className="section-container py-16" delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-700 mb-5" style={{ color: "#362321" }}>
              {settings.storyTitle}<span style={{ color: "#A60A0C" }}>{settings.storyHighlight}</span>?
            </h2>
            <p className="text-base leading-relaxed mb-4 whitespace-pre-wrap" style={{ color: "#5a3b38" }}>
              {settings.storyParagraph1}
            </p>
            <p className="text-base leading-relaxed mb-4 whitespace-pre-wrap" style={{ color: "#5a3b38" }}>
              {settings.storyParagraph2}
            </p>
            <p className="text-base leading-relaxed whitespace-pre-wrap" style={{ color: "#5a3b38" }}>
              {settings.storyParagraph3}
            </p>
          </div>
          <div className="flex justify-center items-center h-full">
            <img 
              src={settings.storyImage}
              alt="Tentang FreeNow Bakery"
              className="max-h-[500px] w-auto h-auto object-contain rounded-3xl shadow-card"
            />
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h2 className="text-3xl font-700 text-center mb-10" style={{ color: "#362321" }}>Nilai-Nilai Kami</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <div key={i} className="p-6 rounded-2xl text-center" style={{ background: "#FFFFFA", border: "1px solid rgba(200,163,110,0.15)" }}>
                <div className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center" style={{ background: "rgba(166,10,12,0.08)", color: "#A60A0C" }}>
                  {v.icon}
                </div>
                <h3 className="font-700 text-base mb-2" style={{ color: "#362321" }}>{v.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#5a3b38" }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission Quote */}
        <div
          className="rounded-3xl p-10 text-center"
          style={{ background: "linear-gradient(135deg, #362321 0%, #5a2020 100%)" }}
        >
          <span className="text-5xl mb-6 block">💬</span>
          <blockquote className="text-xl md:text-2xl font-600 leading-relaxed mb-4 text-white italic">
            "Kami tidak hanya menjual makanan. Kami menjual momen momen bahagia bersama orang-orang yang kamu sayangi."
          </blockquote>
          <cite className="text-sm font-500 not-italic" style={{ color: "#C8A36E" }}>
            Pendiri FreeNow Bakery & Ice Cream
          </cite>
        </div>
      </ScrollReveal>
    </div>
  );
}
