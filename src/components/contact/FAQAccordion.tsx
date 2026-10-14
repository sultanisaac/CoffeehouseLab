"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const FAQS = [
  {
    q: "Bagaimana cara memesan secara online?",
    a: "Fitur pemesanan secara online saat ini masih dalam pengembangan (Coming Soon).",
  },
  {
    q: "Metode pembayaran apa yang tersedia?",
    a: "Pembayaran online masih dalam tahap pengembangan (Coming Soon). Untuk saat ini, pembayaran dilakukan langsung di toko kami.",
  },
  {
    q: "Apakah semua produk halal?",
    a: "Ya, semua bahan yang kami gunakan 100% halal dan berkualitas premium, tanpa menggunakan bahan pengawet berbahaya.",
  },
  {
    q: "Apakah Coffeehouse Lab membuka lowongan pekerjaan?",
    a: (
      <>
        Ya! Untuk informasi lowongan kerja (loker) terbaru, silakan kunjungi halaman{" "}
        <Link href="/career" className="underline font-600 text-[#007042]">
          Karir
        </Link>
        . Kamu bisa langsung melamar dengan mengirimkan data diri melalui WhatsApp.
      </>
    ),
  },
  {
    q: "Apakah saya bisa menjadi mitra B2B atau supplier?",
    a: (
      <>
        Tentu. Kami terbuka untuk kerja sama corporate, catering kantor, wholesale beans, dan supplier bahan baku. Kunjungi halaman{" "}
        <Link href="/contact" className="underline font-600 text-[#007042]">
          Kontak
        </Link>{" "}
        untuk informasi dan kolaborasi lebih lanjut.
      </>
    ),
  },
  {
    q: "Apakah saya bisa minum kopi di tempat (dine-in)?",
    a: "Tentu bisa! Kami menyediakan area sanctuary yang nyaman, estetik, dan berfasilitas Wi-Fi cepat untuk menikmati racikan kopi dan suasana santai.",
  },
  {
    q: "Apakah harga di website sama dengan harga di cafe?",
    a: "Ya, harga yang tertera di website sama persis dengan harga jika kamu membeli langsung di cafe sanctuary kami, tanpa biaya tersembunyi.",
  },
  {
    q: "Apakah Coffeehouse Lab melayani pesanan dalam jumlah besar (Bulk Order) untuk acara?",
    a: "Tentu! Kami melayani pesanan coffee catering, cold brew bottles, dan pastry box dalam jumlah besar untuk acara kantor atau gathering. Silakan hubungi kami via WhatsApp minimal H-3.",
  },
  {
    q: "Bagaimana cara mengetahui promo terbaru dari Coffeehouse Lab?",
    a: "Kamu bisa mengecek promo di website kami atau follow akun Instagram (@coffeehouselab) dan TikTok (@coffeehouselab) kami untuk info promo serta single-origin seasonal terbaru!",
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: "#FFFFFA", border: "1px solid rgba(200,163,110,0.15)" }}>
      {FAQS.map((faq, i) => (
        <div key={i} className="faq-item" style={{ borderBottom: i < FAQS.length - 1 ? "1px solid rgba(200,163,110,0.15)" : "none" }}>
          <button
            id={`faq-${i}`}
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full flex items-center justify-between p-5 text-left transition-colors hover:bg-gray-50 focus:outline-none"
          >
            <span className="font-600 text-sm pr-4" style={{ color: "#362321" }}>{faq.q}</span>
            <ChevronDown
              size={18}
              style={{
                color: "#C8A36E",
                flexShrink: 0,
                transform: openIndex === i ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.3s ease",
              }}
            />
          </button>
          <AnimatePresence>
            {openIndex === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-5 pb-5 text-sm leading-relaxed" style={{ color: "#5a3b38" }}>
                  {faq.a}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
