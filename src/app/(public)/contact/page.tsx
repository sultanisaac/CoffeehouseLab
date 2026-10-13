import type { Metadata } from "next";
import Image from "next/image";
import { MessageCircle, MapPin, Mail, Clock } from "lucide-react";

function TiktokIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
    </svg>
  );
}

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Kontak & Lokasi Coffeehouse Lab — Menteng, Jakarta Pusat",
  description:
    "Hubungi Coffeehouse Lab via WhatsApp, email, atau kunjungi roastery & sanctuary kami di Jl. Cikini Raya No. 45, Menteng, Jakarta Pusat. Buka setiap hari 07.00–23.00 WIB.",
  keywords: [
    "Kontak Coffeehouse Lab",
    "Nomor WhatsApp Coffeehouse Lab",
    "Alamat Coffeehouse Lab Jakarta",
    "Lokasi Cafe Jakarta Pusat",
    "Customer Care Coffeehouse Lab",
    "Coffee Roastery Menteng",
  ],
  alternates: { canonical: "https://www.coffeehouselab.com/contact" },
  openGraph: {
    title: "Kontak Coffeehouse Lab — Roastery & Sanctuary Jakarta Pusat",
    description: "Hubungi kami via WhatsApp atau kunjungi sanctuary kami di Jl. Cikini Raya No. 45, Menteng, Jakarta Pusat.",
    url: "https://www.coffeehouselab.com/contact",
    type: "website",
    locale: "id_ID",
    images: [{ url: "/hero-section/Meta%20Data.png", width: 1200, height: 630, alt: "Kontak Coffeehouse Lab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kontak Coffeehouse Lab — Jakarta Pusat",
    description: "Hubungi kami via WhatsApp atau kunjungi sanctuary kami di Jakarta Pusat.",
    creator: "@coffeehouselab",
    site: "@coffeehouselab",
    images: ["/hero-section/Meta%20Data.png"],
  },
  other: {
    "geo.region": "ID-JK",
    "geo.placename": "Jakarta Pusat",
    "geo.position": "-6.1915;106.8335",
    "ICBM": "-6.1915, 106.8335",
  },
};

const waNumber = process.env.NEXT_PUBLIC_STORE_WHATSAPP || "6281234567890";

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Kontak & Lokasi Coffeehouse Lab",
  url: "https://www.coffeehouselab.com/contact",
  mainEntity: {
    "@type": "CafeOrCoffeeShop",
    name: "Coffeehouse Lab",
    telephone: `+${waNumber}`,
    email: "hello@coffeehouselab.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Cikini Raya No. 45",
      addressLocality: "Menteng",
      addressRegion: "Jakarta Pusat",
      postalCode: "10330",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -6.1915,
      longitude: 106.8335,
    },
    openingHours: "Mo-Su 07:00-23:00",
    hasMap: "https://maps.google.com/?q=Jl.+Cikini+Raya+No.+45+Menteng+Jakarta+Pusat",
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
      item: "https://www.coffeehouselab.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Kontak",
      item: "https://www.coffeehouselab.com/contact",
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
        className="py-20 md:py-24 text-center px-4 relative overflow-hidden bg-[#1E3932]"
      >
        <Image
          src="/Kontak/contact section.jpg"
          alt="Kontak Coffeehouse Lab"
          fill
          priority
          sizes="100vw"
          className="object-cover z-0 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E3932]/90 via-[#1A3C34]/80 to-[#1E3932]/90 z-[1] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="text-sm font-600 uppercase tracking-widest" style={{ color: "#D2A049" }}>
            Hubungi Kami
          </span>
          <h1 className="text-4xl md:text-5xl font-700 mt-3 !text-white" style={{ color: "white" }}>
            Kontak Kami 💬
          </h1>
          <p className="mt-4 text-base max-w-md mx-auto px-4" style={{ color: "rgba(255,255,255,0.75)" }}>
            Ada pertanyaan, konsultasi kopi, atau reservasi meja? Kami siap menyambut Anda dengan hangat.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal className="section-container py-14" delay={0.1}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Contact Info */}
          <div>
            <h2 className="text-2xl font-700 mb-8" style={{ color: "#1E3932" }}>Hubungi Kami</h2>
            <div className="flex flex-col gap-4 mb-8">
              {[
                { icon: <MessageCircle size={20} />, label: "WhatsApp", value: `+${waNumber}`, href: `https://wa.me/${waNumber}?text=${encodeURIComponent("Halo Coffeehouse Lab! Saya ingin bertanya seputar produk & reservasi meja 😊")}` },
                { icon: <MapPin size={20} />, label: "Alamat", value: "Jl. Cikini Raya No. 45, Menteng, Jakarta Pusat, DKI Jakarta 10330, Indonesia", href: "https://maps.google.com/?q=Jl.+Cikini+Raya+No.+45+Menteng+Jakarta+Pusat" },
                { icon: <Clock size={20} />, label: "Jam Buka", value: "Setiap hari: 07.00 sampai 23.00 WIB" },
                { icon: <Mail size={20} />, label: "Email", value: "hello@coffeehouselab.com", href: "mailto:hello@coffeehouselab.com" },
                { icon: <InstagramIcon size={20} />, label: "Instagram", value: "@coffeehouselab", href: "https://www.instagram.com/coffeehouselab" },
                { icon: <TiktokIcon size={20} />, label: "TikTok", value: "@coffeehouselab", href: "https://www.tiktok.com/@coffeehouselab" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 p-4 rounded-2xl" style={{ background: "#FFFFFA", border: "1px solid rgba(0,112,66,0.15)" }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(0,112,66,0.08)", color: "#007042" }}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-600 uppercase tracking-wider mb-1" style={{ color: "#007042" }}>{item.label}</p>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-sm font-500 hover:text-[#007042] transition-colors" style={{ color: "#3D3935" }}>{item.value}</a>
                    ) : (
                      <p className="text-sm font-500" style={{ color: "#3D3935" }}>{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent("Halo Coffeehouse Lab! Saya ingin memesan & konsultasi seputar menu 😊")}`}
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
            <h2 className="text-2xl font-700 mb-8" style={{ color: "#1E3932" }}>Lokasi Kami</h2>
            <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-full min-h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15865.86469443574!2d106.8335!3d-6.1915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f4370d0ef04f%3A0x6b3ffb9148d8bcf5!2sMenteng%2C%20Central%20Jakarta%20City%2C%20Jakarta!5e0!3m2!1sen!2sid!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(10%) contrast(1.05)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Coffeehouse Lab Central Jakarta on Google Maps"
              />
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
