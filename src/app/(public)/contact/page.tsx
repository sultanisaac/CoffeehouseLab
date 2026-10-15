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
  title: "Contact & Concierge | Coffeehouse Lab — Menteng, Central Jakarta",
  description:
    "Connect with Coffeehouse Lab via WhatsApp concierge, email, or visit our flagship coffee roastery & sanctuary in Menteng, Central Jakarta. Open daily 07:00–23:00 WIB.",
  keywords: [
    "Contact Coffeehouse Lab",
    "Coffeehouse Lab WhatsApp",
    "Coffeehouse Lab Jakarta Address",
    "Central Jakarta Coffee Roastery",
    "Coffeehouse Lab Concierge",
    "Menteng Specialty Coffee",
  ],
  alternates: { canonical: "https://coffeehouselab.vercel.app/contact" },
  openGraph: {
    title: "Contact Coffeehouse Lab — Flagship Roastery & Sanctuary Jakarta",
    description: "Reach our coffee concierge via WhatsApp or visit our sanctuary at Jl. Cikini Raya No. 45, Menteng, Central Jakarta.",
    url: "https://coffeehouselab.vercel.app/contact",
    type: "website",
    locale: "en_US",
    images: [{ url: "https://coffeehouselab.vercel.app/og-image.png", width: 1200, height: 630, alt: "Contact Coffeehouse Lab", type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Coffeehouse Lab — Central Jakarta",
    description: "Reach our coffee concierge via WhatsApp or visit our sanctuary in Central Jakarta.",
    creator: "@coffeehouselab",
    site: "@coffeehouselab",
    images: ["https://coffeehouselab.vercel.app/og-image.png"],
  },
  other: {
    "geo.region": "ID-JK",
    "geo.placename": "Central Jakarta",
    "geo.position": "-6.1915;106.8335",
    "ICBM": "-6.1915, 106.8335",
  },
};

const waNumber = process.env.NEXT_PUBLIC_STORE_WHATSAPP || "6281234567890";

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact & Concierge | Coffeehouse Lab",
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
      addressRegion: "Central Jakarta",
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
      name: "Home",
      item: "https://www.coffeehouselab.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Contact",
      item: "https://www.coffeehouselab.com/contact",
    },
  ],
};

export default function ContactPage() {
  return (
    <div className="min-h-screen pb-20 md:pb-28" style={{ backgroundColor: "#F7F7F7" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactBreadcrumbJsonLd) }}
      />

      {/* ── Compact Editorial Hero Banner ── */}
      <section className="relative pt-24 pb-12 md:pt-28 md:pb-14 overflow-hidden bg-[#1A3C34] text-white">
        {/* Background Image */}
        <Image
          src="/Kontak/contact section.jpg"
          alt="Coffeehouse Lab Sanctuary Concierge"
          fill
          priority
          sizes="100vw"
          className="object-cover z-0 pointer-events-none opacity-30 brightness-90"
        />
        {/* Dark Spruce Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A3C34]/85 via-[#1A3C34]/80 to-[#1A3C34]/95 z-[1] pointer-events-none" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#E6A513_1px,transparent_1px)] [background-size:24px_24px] z-[2] pointer-events-none" />

        <div className="section-container relative z-10 text-center max-w-3xl mx-auto px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-900 tracking-tight text-white leading-tight">
            Coffeehouse Concierge & <br className="hidden sm:inline" />
            <span className="text-[#E6A513] font-serif italic font-normal">
              Sanctuary Contact.
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base max-w-lg mx-auto text-white/80 font-light leading-relaxed">
            Have questions regarding our single-origin roasts, table reservations, private cupping sessions, or wholesale partnerships? Our coffee concierge is ready to assist you.
          </p>
        </div>
      </section>

      {/* ── Direct Channels & Sanctuary Location Grid ── */}
      <ScrollReveal className="section-container py-10 md:py-14" delay={0.1}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Channels (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#007042] bg-[#007042]/10 px-3 py-1 rounded-full inline-block mb-2">
                Concierge Support
              </span>
              <h2 className="text-2xl sm:text-3xl font-800 tracking-tight text-[#1E3932]">
                Direct Contact Channels
              </h2>
              <p className="text-sm text-[#666666] mt-1">
                Connect directly with our roastery team and coffeehouse concierges.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                {
                  icon: <MessageCircle size={20} />,
                  label: "WhatsApp Concierge",
                  value: `+${waNumber}`,
                  desc: "Instant responses for reservations & menu inquiries",
                  href: `https://wa.me/${waNumber}?text=${encodeURIComponent("Hello Coffeehouse Lab! I would like to inquire about coffee beans & table reservations 😊")}`,
                  highlight: true,
                },
                {
                  icon: <Mail size={20} />,
                  label: "Customer Care",
                  value: "hello@coffeehouselab.com",
                  desc: "General inquiries, guest support, & feedback",
                  href: "mailto:hello@coffeehouselab.com",
                },
                {
                  icon: <Clock size={20} />,
                  label: "Opening Hours",
                  value: "07:00 – 23:00 WIB",
                  desc: "Open daily (Monday through Sunday)",
                },
                {
                  icon: <Mail size={20} />,
                  label: "Wholesale & Partnerships",
                  value: "partner@coffeehouselab.com",
                  desc: "Roastery bean supply, corporate accounts, & events",
                  href: "mailto:partner@coffeehouselab.com",
                },
                {
                  icon: <InstagramIcon size={20} />,
                  label: "Official Instagram",
                  value: "@coffeehouselab",
                  desc: "Stories, cupping schedules, & new roasts",
                  href: "https://www.instagram.com/coffeehouselab",
                },
                {
                  icon: <TiktokIcon size={20} />,
                  label: "TikTok Channel",
                  value: "@coffeehouselab",
                  desc: "Behind the bar craft & brewing guides",
                  href: "https://www.tiktok.com/@coffeehouselab",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[#EDEEEE] transition-all duration-200 hover:shadow-md hover:border-[#007042]/30"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: item.highlight ? "rgba(0,112,66,0.12)" : "rgba(30,57,50,0.06)",
                      color: item.highlight ? "#007042" : "#1E3932",
                    }}
                  >
                    {item.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#007042] mb-0.5">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-[#1E3932] hover:text-[#007042] transition-colors block truncate"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-[#1E3932] truncate">{item.value}</p>
                    )}
                    <p className="text-xs text-[#8A8885] mt-0.5 leading-snug">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent("Hello Coffeehouse Lab! I would like to inquire about coffee beans & table reservations 😊")}`}
              target="_blank"
              rel="noopener noreferrer"
              id="contact-whatsapp-btn"
              className="btn-primary w-full justify-center py-3.5 text-sm font-semibold rounded-full shadow-sm hover:shadow-md transition-all flex items-center gap-2"
            >
              <MessageCircle size={18} />
              Chat via WhatsApp Concierge
            </a>
          </div>

          {/* Right Column: Roastery Sanctuary & Map (6 cols) */}
          <div className="lg:col-span-6 bg-white p-6 sm:p-7 rounded-2xl border border-[#EDEEEE] shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EDEEEE]">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#5CA61F] animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#007042]">
                    Sanctuary Flagship Lab • Open Daily
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-800 tracking-tight text-[#1E3932] mt-1">
                  Visit Roastery Sanctuary
                </h3>
                <p className="text-xs text-[#666666] mt-1 flex items-center gap-1.5">
                  <MapPin size={14} className="text-[#007042] flex-shrink-0" />
                  Jl. Cikini Raya No. 45, Menteng, Central Jakarta, DKI Jakarta 10330
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Jl.+Cikini+Raya+No.+45+Menteng+Jakarta+Pusat"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-[#1E3932] border border-[#1E3932]/20 hover:bg-[#1E3932] hover:text-white transition-all self-start sm:self-auto flex-shrink-0"
              >
                <MapPin size={13} />
                Open in Maps
              </a>
            </div>

            {/* Google Maps Embed */}
            <div className="rounded-xl overflow-hidden shadow-inner border border-[#EDEEEE] h-[280px] sm:h-[300px] relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15865.86469443574!2d106.8335!3d-6.1915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f4370d0ef04f%3A0x6b3ffb9148d8bcf5!2sMenteng%2C%20Central%20Jakarta%20City%2C%20Jakarta!5e0!3m2!1sen!2sid!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(10%) contrast(1.05)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Coffeehouse Lab Flagship Roastery Menteng on Google Maps"
              />
            </div>

            {/* Amenities & Cupping Note */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="bg-[#F7F7F7] p-4 rounded-xl border border-[#EDEEEE]">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#1E3932] mb-2">
                  Sanctuary Amenities
                </h4>
                <ul className="space-y-1.5 text-xs text-[#3D3935]">
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#007042]" />
                    Slow Pour-Over & Single Origin Tasting Bar
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#007042]" />
                    18-Hour Nitro Cold Brew on Tap
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#007042]" />
                    High-Speed Fiber Wi-Fi & Workspaces
                  </li>
                </ul>
              </div>

              <div className="bg-[#1E3932] text-white p-4 rounded-xl relative overflow-hidden flex flex-col justify-center">
                <p className="text-[11px] font-bold text-[#E6A513] uppercase tracking-wider">
                  Private Cupping Sessions
                </p>
                <p className="text-xs text-white/85 mt-1 leading-relaxed">
                  Interested in a private sensory tasting session with our Coffee Masters? Message us on WhatsApp to schedule your group reservation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
