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
    q: "Apakah FreeNow membuka lowongan pekerjaan?",
    a: (
      <>
        Ya! Untuk informasi lowongan kerja (loker) terbaru, silakan kunjungi halaman{" "}
        <Link href="/career" className="underline font-600" style={{ color: "#A60A0C" }}>
          Karir
        </Link>
        . Kamu bisa langsung melamar dengan mengirimkan CV dan Foto KTP melalui chat WhatsApp.
      </>
    ),
  },
  {
    q: "Apakah saya bisa menjadi mitra B2B atau supplier?",
    a: (
      <>
        Tentu. Kami terbuka untuk kerja sama corporate, catering, dan supplier bahan baku. Kunjungi halaman{" "}
        <Link href="/partnership" className="underline font-600" style={{ color: "#A60A0C" }}>
          Kemitraan
        </Link>{" "}
        untuk informasi lebih lanjut.
      </>
    ),
  },
  {
    q: "Apakah saya bisa makan di tempat (dine-in)?",
    a: "Tentu bisa! Kami menyediakan area untuk dine-in (makan di tempat) bagi pelanggan yang ingin langsung menikmati roti dan ice cream di toko kami.",
  },
  {
    q: "Apakah harga di website sama dengan harga di toko offline?",
    a: "Ya, harga yang tertera di website sama persis dengan harga jika kamu membeli langsung di toko, tanpa biaya tersembunyi.",
  },
  {
    q: "Apakah FreeNow melayani pesanan dalam jumlah besar (Bulk Order) untuk acara?",
    a: "Tentu! Kami melayani pesanan dalam jumlah besar untuk acara kantor, sekolah, arisan, dan lainnya. Silakan hubungi kami melalui WhatsApp minimal H-3 untuk mendiskusikan pesananmu.",
  },
  {
    q: "Bagaimana cara mengetahui promo terbaru dari FreeNow?",
    a: "Kamu bisa mengecek banner promo di website kami atau follow akun TikTok (@official.freenow) dan sosial media kami lainnya untuk info diskon terbaru!",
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
