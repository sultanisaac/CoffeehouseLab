"use client";

import Link from "next/link";
import Image from "next/image";
import { Briefcase, Send, MapPin, Clock, CheckCircle } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Career } from "@/lib/redis";

const BENEFITS = [
  "Lingkungan kerja yang suportif dan kekeluargaan",
  "Gaji yang kompetitif dan insentif menarik",
  "Kesempatan pengembangan karir",
  "Diskon karyawan untuk semua produk",
  "Pelatihan profesional",
];

interface Props {
  careers: Career[];
}

export default function CareerClient({ careers }: Props) {
  return (
    <div className="pt-[72px] min-h-screen pb-20 md:pb-32" style={{ background: "#F5F7FB" }}>
      {/* Hero */}
      <ScrollReveal
        className="py-20 md:py-24 text-center px-4 relative overflow-hidden bg-[#362321]"
      >
        <Image
          src="/Karir/career section.jpg"
          alt="Karir FreeNow Bakery"
          fill
          priority
          sizes="100vw"
          className="object-cover z-0 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1211]/80 via-[#362321]/75 to-[#1A1211]/85 z-[1] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="text-sm font-600 uppercase tracking-widest" style={{ color: "#C8A36E" }}>Karir</span>
          <h1 className="text-4xl md:text-5xl font-700 mt-3 !text-white" style={{ color: "white" }}>Bergabung Bersama Kami 💼</h1>
          <p className="mt-4 text-base max-w-xl mx-auto px-4" style={{ color: "rgba(255,255,255,0.75)" }}>
            Jadilah bagian dari tim FreeNow Bakery & Ice Cream dan bantu kami menebarkan kebahagiaan lewat #ToppingLebihBanyak!
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal className="section-container py-16" delay={0.1}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Main Content - Openings */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-700 mb-8" style={{ color: "#362321" }}>Lowongan Tersedia</h2>
            
            {careers.length === 0 ? (
              <div className="bg-white p-8 rounded-2xl border border-dashed border-gray-300 text-center text-gray-500 font-500">
                Saat ini belum ada lowongan pekerjaan yang tersedia.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {careers.map((job) => (
                  <div key={job.id} className="p-6 rounded-2xl transition-shadow hover:shadow-md flex flex-col h-full" style={{ background: "#FFFFFA", border: "1px solid rgba(200,163,110,0.2)" }}>
                    <div className="flex flex-col mb-4">
                      <h3 className="text-xl font-700 mb-2" style={{ color: "#A60A0C" }}>{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-3 py-1 rounded-full text-xs font-600 flex items-center gap-1" style={{ background: "rgba(200,163,110,0.15)", color: "#C8A36E" }}>
                          <Clock size={12} /> {job.type}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-600 flex items-center gap-1" style={{ background: "rgba(54,35,33,0.1)", color: "#362321" }}>
                          <MapPin size={12} /> {job.location}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed mb-4 flex-grow" style={{ color: "#5a3b38" }}>
                      {job.description}
                    </p>
                    <div className="mb-6">
                      <h4 className="text-sm font-600 mb-2" style={{ color: "#362321" }}>Persyaratan Singkat:</h4>
                      <ul className="flex flex-col gap-1.5">
                        {job.requirements.slice(0, 3).map((req, j) => (
                          <li key={j} className="flex items-start gap-2 text-sm" style={{ color: "#5a3b38" }}>
                            <CheckCircle size={16} className="mt-0.5 flex-shrink-0" style={{ color: "#C8A36E" }} />
                            {req}
                          </li>
                        ))}
                        {job.requirements.length > 3 && (
                          <li className="text-xs italic text-gray-500 ml-6">...dan {job.requirements.length - 3} persyaratan lainnya</li>
                        )}
                      </ul>
                    </div>
                    <Link
                      href={`/career/${job.id}`}
                      className="btn-primary inline-flex items-center gap-2 px-6 py-2.5 text-sm"
                    >
                      Lihat Detail & Lamar <Send size={16} />
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar - Benefits */}
          <div className="flex flex-col gap-8">
            <div className="p-6 rounded-2xl" style={{ background: "#362321" }}>
              <h3 className="text-lg font-700 mb-4 text-white">Kenapa FreeNow?</h3>
              <ul className="flex flex-col gap-3">
                {BENEFITS.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm" style={{ color: "rgba(255,255,255,0.8)" }}>
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(200,163,110,0.2)" }}>
                      <CheckCircle size={12} style={{ color: "#C8A36E" }} />
                    </div>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
        </div>
      </ScrollReveal>
    </div>
  );
}
