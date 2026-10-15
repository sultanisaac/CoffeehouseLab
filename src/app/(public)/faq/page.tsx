import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, HelpCircle, Mail, MapPin } from "lucide-react";
import FAQClient from "@/components/faq/FAQClient";
import { FAQ_DATA } from "@/lib/faqData";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Coffeehouse Lab",
  description:
    "Explore answers regarding our single origin roasts, grind sizes, plant milk options, whole bean ordering, and sanctuary amenities in Cikini, Central Jakarta.",
  keywords: [
    "FAQ Coffeehouse Lab",
    "Specialty Coffee FAQ",
    "Coffeehouse Lab Hours",
    "Coffeehouse Lab Cikini",
    "Single Origin Grind Size",
    "Coffee Sanctuary Amenities",
    "Barista Oat Milk Jakarta",
  ],
  alternates: { canonical: "https://coffeehouselab.vercel.app/faq" },
  openGraph: {
    title: "Frequently Asked Questions | Coffeehouse Lab",
    description: "Answers regarding our single origin roasts, brewing craft, sanctuary amenities, and whole beans in Central Jakarta.",
    url: "https://coffeehouselab.vercel.app/faq",
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    images: [{ url: "https://coffeehouselab.vercel.app/og-image.png", width: 1200, height: 630, alt: "Coffeehouse Lab FAQ", type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Frequently Asked Questions | Coffeehouse Lab",
    description: "Answers regarding our single origin roasts, brewing craft, and sanctuary amenities.",
    creator: "@coffeehouselab",
    site: "@coffeehouselab",
    images: ["https://coffeehouselab.vercel.app/og-image.png"],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_DATA.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: typeof item.a === "string" ? item.a : item.q,
    },
  })),
};

const faqBreadcrumbJsonLd = {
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
      name: "FAQ",
      item: "https://coffeehouselab.com/faq",
    },
  ],
};

export default function FAQPage() {
  const waNumber = process.env.NEXT_PUBLIC_STORE_WHATSAPP || "6281234567890";

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F7F7F7" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqBreadcrumbJsonLd) }}
      />

      {/* ── Compact Editorial Hero Banner with Cafe Backdrop ── */}
      <section className="relative pt-24 pb-14 md:pt-28 md:pb-16 overflow-hidden bg-[#1A3C34] text-white">
        {/* Cafe Backdrop Image */}
        <Image
          src="/FAQ/faq section.jpg"
          alt="Coffeehouse Lab Sanctuary Interior"
          fill
          priority
          sizes="100vw"
          className="object-cover z-0 pointer-events-none opacity-30 brightness-90"
        />
        {/* Dark Spruce Gradient Overlay for high text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A3C34]/85 via-[#1A3C34]/80 to-[#1A3C34]/95 z-[1] pointer-events-none" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#E6A513_1px,transparent_1px)] [background-size:24px_24px] z-[2] pointer-events-none" />

        <div className="section-container relative z-10 text-center max-w-3xl mx-auto px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-900 tracking-tight text-white leading-tight">
            Frequently Asked <br className="hidden sm:inline" />
            <span className="text-[#E6A513] font-serif italic font-normal">
              Questions & Guide.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-xl mx-auto font-light leading-relaxed">
            Everything you need to know about our single origin roasts, grind sizes, plant milk options, and sanctuary amenities.
          </p>
        </div>
      </section>

      {/* ── Main FAQ Interactive Content ── */}
      <section className="section-container py-14 md:py-20">
        <ScrollReveal>
          <FAQClient />

          {/* Barista Concierge Assistance Card */}
          <div className="max-w-3xl mx-auto mt-16 p-8 sm:p-10 rounded-3xl bg-white border border-[#EDEEEE] shadow-sm text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#007042]/10 text-[#007042] flex items-center justify-center mx-auto mb-4">
              <MessageCircle size={22} />
            </div>
            <h3 className="text-xl sm:text-2xl font-800 text-[#1A3C34]">
              Still Have Questions?
            </h3>
            <p className="text-sm text-[#666666] mt-2 max-w-md mx-auto leading-relaxed">
              Our Barista Concierge is always happy to assist with roast recommendations, bean grinding advice, or sanctuary reservations.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`https://wa.me/${waNumber}?text=${encodeURIComponent("Halo Coffeehouse Lab Barista Concierge! Saya ingin bertanya mengenai...")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-primary inline-flex items-center gap-2 px-7 py-3 text-xs uppercase tracking-wider shadow-md"
              >
                <MessageCircle size={15} /> Chat via WhatsApp
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#F7F7F7] hover:bg-[#EDEEEE] text-[#1A3C34] font-700 text-xs uppercase tracking-wider border border-[#EDEEEE] transition-colors"
              >
                <Mail size={15} /> Visit Contact Page
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
