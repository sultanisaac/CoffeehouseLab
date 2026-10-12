import type { Metadata } from "next";
import Image from "next/image";
import FAQAccordion from "@/components/contact/FAQAccordion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "FAQ — Pertanyaan Umum FreeNow Bakery & Ice Cream Makassar",
  description:
    "Temukan jawaban seputar jam buka, daftar cabang Makassar, harga menu, pemesanan, topping berlimpah, dan layanan FreeNow Bakery & Ice Cream.",
  keywords: [
    "FAQ FreeNow",
    "Jam Buka FreeNow",
    "Lokasi Cabang FreeNow",
    "Harga FreeNow Bakery",
    "Topping FreeNow",
    "Pesan Kue Ulang Tahun Makassar",
    "Es Krim Makassar FAQ",
  ],
  alternates: { canonical: "https://www.freenow-bakery.com/faq" },
  openGraph: {
    title: "FAQ — Pertanyaan Umum FreeNow Bakery & Ice Cream Makassar",
    description: "Jawaban lengkap seputar FreeNow Bakery & Ice Cream Makassar — jam buka, cabang, harga, dan layanan.",
    url: "https://www.freenow-bakery.com/faq",
    type: "website",
    locale: "id_ID",
    images: [{ url: "/hero-section/Meta%20Data.png", width: 1200, height: 630, alt: "FreeNow Bakery & Ice Cream FAQ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ — Pertanyaan Umum FreeNow Bakery & Ice Cream Makassar",
    description: "Jawaban pertanyaan seputar jam buka, cabang, harga menu, dan topping berlimpah.",
    creator: "@official.freenow",
    site: "@official.freenow",
    images: ["/hero-section/Meta%20Data.png"],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Apa jam buka FreeNow Bakery & Ice Cream?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Seluruh outlet FreeNow Bakery & Ice Cream buka setiap hari mulai pukul 07.00 hingga 23.00 WITA, termasuk hari libur nasional dan akhir pekan.",
      },
    },
    {
      "@type": "Question",
      name: "Di mana saja lokasi cabang FreeNow di Makassar?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "FreeNow memiliki beberapa outlet di Makassar: Cabang Pusat Sunu (Jl. Poros Sunu), Cabang Kewargaan (Kec. Rappocini), Cabang Perintis Kemerdekaan (dekat Kampus UNHAS Tamalanrea), dan Cabang Hertasning. Detail alamat dan rute maps dapat dilihat di freenow-bakery.com/branches.",
      },
    },
    {
      "@type": "Question",
      name: "Berapa kisaran harga menu di FreeNow Bakery & Ice Cream?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Harga menu FreeNow sangat terjangkau, mulai dari Rp 10.000 hingga Rp 150.000 untuk aneka ice cream, roti manis, pizza, dessert box, dan cake custom.",
      },
    },
    {
      "@type": "Question",
      name: "Apa arti slogan #ToppingLebihBanyak?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "#ToppingLebihBanyak adalah filosofi utama FreeNow untuk selalu menyajikan porsi topping berlimpah (keju, meses, cokelat lumer, boba, dll.) tanpa kompromi agar setiap gigitan terasa lezat dan memuaskan.",
      },
    },
    {
      "@type": "Question",
      name: "Di mana saya bisa melihat daftar menu lengkap beserta fotonya?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Anda dapat melihat buku menu digital 3D lengkap kami secara interaktif di freenow-bakery.com/book.",
      },
    },
    {
      "@type": "Question",
      name: "Apakah FreeNow melayani pemesanan kue ulang tahun atau pesanan custom?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ya, FreeNow melayani pesanan kue ulang tahun, snack box acara, dan pesanan catering custom. Anda dapat langsung berkonsultasi via WhatsApp Customer Service resmi kami.",
      },
    },
    {
      "@type": "Question",
      name: "Metode pembayaran apa saja yang diterima?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Kami menerima pembayaran Tunai (Cash), QRIS (GoPay, OVO, Dana, LinkAja, BCA Mobile, dll.), dan Transfer Bank.",
      },
    },
  ],
};

const faqBreadcrumbJsonLd = {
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
      name: "Pertanyaan Umum (FAQ)",
      item: "https://www.freenow-bakery.com/faq",
    },
  ],
};

export default function FAQPage() {
  const waNumber = process.env.NEXT_PUBLIC_STORE_WHATSAPP || "628553215888";

  return (
    <div className="pt-[72px] min-h-screen pb-20 md:pb-32" style={{ background: "#F5F7FB" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqBreadcrumbJsonLd) }}
      />
      {/* Header */}
      <ScrollReveal
        className="py-20 md:py-24 text-center px-4 relative overflow-hidden bg-[#362321]"
      >
        <Image
          src="/FAQ/faq section.jpg"
          alt="FAQ FreeNow Bakery"
          fill
          priority
          sizes="100vw"
          className="object-cover z-0 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1211]/80 via-[#362321]/75 to-[#1A1211]/85 z-[1] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="text-sm font-600 uppercase tracking-widest" style={{ color: "#C8A36E" }}>
            Bantuan & Informasi
          </span>
          <h1 className="text-4xl md:text-5xl font-700 mt-3 !text-white" style={{ color: "white" }}>
            Pertanyaan Umum (FAQ) 🤔
          </h1>
          <p className="mt-4 text-base max-w-md mx-auto px-4" style={{ color: "rgba(255,255,255,0.75)" }}>
            Temukan jawaban untuk pertanyaan yang sering ditanyakan seputar FreeNow Bakery & Ice Cream.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal className="section-container py-14" delay={0.1}>
        <div className="max-w-3xl mx-auto">
          <FAQAccordion />
          
          <div className="mt-12 text-center p-8 rounded-2xl" style={{ background: "#FFFFFA", border: "1px solid rgba(200,163,110,0.15)" }}>
            <h3 className="text-xl font-700 mb-3" style={{ color: "#362321" }}>
              Masih Punya Pertanyaan?
            </h3>
            <p className="text-sm mb-6" style={{ color: "#5a3b38" }}>
              Jangan ragu untuk menghubungi tim customer service kami. Kami siap membantu kelancaran pesananmu!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`https://wa.me/${waNumber}?text=${encodeURIComponent("Halo FreeNow! Saya ingin bertanya mengenai...")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto px-6 py-3 justify-center"
              >
                <MessageCircle size={18} />
                Hubungi WhatsApp
              </a>
              <Link href="/contact" className="btn-outline w-full sm:w-auto px-6 py-3 justify-center">
                Lihat Halaman Kontak
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
