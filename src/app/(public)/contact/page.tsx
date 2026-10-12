import type { Metadata } from "next";
import Image from "next/image";
import { MessageCircle, MapPin, Phone, Mail, Clock } from "lucide-react";

function TiktokIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
    </svg>
  );
}

import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Kontak & Lokasi FreeNow — Jl. Poros Sunu, Makassar",
  description:
    "Hubungi FreeNow Bakery & Ice Cream via WhatsApp, email, atau kunjungi kami di Jl. Sunu Komp. Unhas No. 154, Makassar. Buka setiap hari 07.00–23.00 WITA.",
  keywords: [
    "Kontak FreeNow",
    "Nomor WhatsApp FreeNow",
    "Alamat FreeNow Sunu",
    "Lokasi Toko Kue Makassar",
    "Customer Service FreeNow",
    "FreeNow Bakery Makassar",
  ],
  alternates: { canonical: "https://www.freenow-bakery.com/contact" },
  openGraph: {
    title: "Kontak FreeNow Bakery & Ice Cream — Makassar",
    description: "Hubungi kami via WhatsApp atau kunjungi toko di Jl. Sunu Komp. Unhas No. 154, Makassar.",
    url: "https://www.freenow-bakery.com/contact",
    type: "website",
    locale: "id_ID",
    images: [{ url: "/hero-section/Meta%20Data.png", width: 1200, height: 630, alt: "Kontak FreeNow Bakery & Ice Cream" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kontak FreeNow Bakery & Ice Cream — Makassar",
    description: "Hubungi kami via WhatsApp atau kunjungi toko kami di Makassar.",
    creator: "@official.freenow",
    site: "@official.freenow",
    images: ["/hero-section/Meta%20Data.png"],
  },
  other: {
    "geo.region": "ID-SN",
    "geo.placename": "Makassar",
    "geo.position": "-5.126273;119.429121",
    "ICBM": "-5.126273, 119.429121",
  },
};

const waNumber = process.env.NEXT_PUBLIC_STORE_WHATSAPP || "628553215888";

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Kontak & Lokasi FreeNow Bakery & Ice Cream",
  url: "https://www.freenow-bakery.com/contact",
  mainEntity: {
    "@type": "Bakery",
    name: "FreeNow Bakery & Ice Cream",
    telephone: `+${waNumber}`,
    email: "officialfreenow@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Sunu Komp. Unhas No. 154",
      addressLocality: "Makassar",
      addressRegion: "Sulawesi Selatan",
      postalCode: "90231",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -5.126273,
      longitude: 119.429121,
    },
    openingHours: "Mo-Su 07:00-23:00",
    hasMap: "https://www.google.com/maps/place/FreeNow+Bakery/@-5.126273,119.4265403,17z",
  },
};

const contactBreadcrumbJsonLd = {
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
      name: "Kontak",
      item: "https://www.freenow-bakery.com/contact",
    },
  ],
};

export default function ContactPage() {
  return (
    <div className="pt-[72px] min-h-screen pb-20 md:pb-32" style={{ background: "#F5F7FB" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactBreadcrumbJsonLd) }}
      />
      {/* Header */}
      <ScrollReveal
        className="py-20 md:py-24 text-center px-4 relative overflow-hidden bg-[#362321]"
      >
        <Image
          src="/Kontak/contact section.jpg"
          alt="Kontak FreeNow Bakery"
          fill
          priority
          sizes="100vw"
          className="object-cover z-0 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1211]/80 via-[#362321]/75 to-[#1A1211]/85 z-[1] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="text-sm font-600 uppercase tracking-widest" style={{ color: "#C8A36E" }}>
            Hubungi Kami
          </span>
          <h1 className="text-4xl md:text-5xl font-700 mt-3 !text-white" style={{ color: "white" }}>
            Kontak Kami 💬
          </h1>
          <p className="mt-4 text-base max-w-md mx-auto px-4" style={{ color: "rgba(255,255,255,0.75)" }}>
            Ada pertanyaan atau ingin berkonsultasi? Kami siap membantu kamu dengan senang hati.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal className="section-container py-14" delay={0.1}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Contact Info */}
          <div>
            <h2 className="text-2xl font-700 mb-8" style={{ color: "#362321" }}>Hubungi Kami</h2>
            <div className="flex flex-col gap-4 mb-8">
              {[
                { icon: <MessageCircle size={20} />, label: "WhatsApp", value: `+${waNumber}`, href: `https://wa.me/${waNumber}?text=${encodeURIComponent("Halo FreeNow! Saya ingin bertanya 😊")}` },
                { icon: <MapPin size={20} />, label: "Alamat", value: "Jl. Sunu Komp. Unhas No. 154, Makassar, Sulawesi Selatan, Indonesia", href: "https://www.google.com/maps/place/FreeNow+Bakery/@-5.126273,119.4265403,17z/data=!3m1!4b1!4m6!3m5!1s0x2dbefd0000bd8501:0xb3d219cdb807ac1e!8m2!3d-5.126273!4d119.4291206!16s%2Fg%2F11ms089gjs?entry=ttu&g_ep=EgoyMDI2MDkwMS4wIKXMDSoASAFQAw%3D%3D" },
                { icon: <Clock size={20} />, label: "Jam Buka", value: "Setiap hari: 07.00 sampai 23.00 WITA" },
                { icon: <Mail size={20} />, label: "Email", value: "officialfreenow@gmail.com", href: "mailto:officialfreenow@gmail.com" },
                { icon: <TiktokIcon size={20} />, label: "TikTok", value: "@official.freenow", href: "https://www.tiktok.com/@official.freenow" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 p-4 rounded-2xl" style={{ background: "#FFFFFA", border: "1px solid rgba(200,163,110,0.15)" }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(166,10,12,0.08)", color: "#A60A0C" }}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-600 uppercase tracking-wider mb-1" style={{ color: "#C8A36E" }}>{item.label}</p>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-sm font-500 hover:text-red-700 transition-colors" style={{ color: "#362321" }}>{item.value}</a>
                    ) : (
                      <p className="text-sm font-500" style={{ color: "#362321" }}>{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent("Halo FreeNow! Saya ingin memesan 😊")}`}
              target="_blank"
              rel="noopener noreferrer"
              id="contact-whatsapp-btn"
              className="btn-primary w-full justify-center py-4 text-base"
            >
              <MessageCircle size={18} />
              Chat via WhatsApp
            </a>
          </div>

          {/* Right: Google Maps */}
          <div>
            <h2 className="text-2xl font-700 mb-8" style={{ color: "#362321" }}>Lokasi Kami</h2>
            <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-full min-h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3973.356!2d119.4265403!3d-5.126273!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dbefd0000bd8501%3A0xb3d219cdb807ac1e!2sFreeNow%20Bakery!5e0!3m2!1sen!2sid!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(20%) contrast(1.1)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="FreeNow Location on Google Maps"
              />
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
