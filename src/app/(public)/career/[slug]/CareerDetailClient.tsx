"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MapPin, Clock, CheckCircle, Send, MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Career } from "@/lib/redis";
import toast from "react-hot-toast";

interface Props {
  career: Career;
}

export default function CareerDetailClient({ career }: Props) {
  const [formData, setFormData] = useState({
    name: "",
    position: career.title,
    coverLetter: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Construct WhatsApp Message
    const message = `Halo, saya tertarik melamar untuk posisi: *${formData.position}*
    
Berikut adalah data diri saya:
- Nama Lengkap: ${formData.name}

Surat Lamaran Singkat:
${formData.coverLetter}

_Saya akan mengirimkan file CV dan foto KTP saya setelah pesan ini._`;

    const encodedMessage = encodeURIComponent(message);
    const storePhone = process.env.NEXT_PUBLIC_STORE_WHATSAPP || "6281234567890";
    const whatsappUrl = `https://wa.me/${storePhone}?text=${encodedMessage}`;
    
    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank');
    
    toast.success("Mengarahkan ke WhatsApp...");
    setIsSubmitting(false);
  };

  return (
    <div className="pt-[72px] min-h-screen pb-20 md:pb-32" style={{ background: "#F5F7FB" }}>
      {/* Header */}
      <ScrollReveal className="py-12 md:py-16" style={{ background: "linear-gradient(135deg, #362321 0%, #5a2020 100%)" }}>
        <div className="max-w-[800px] mx-auto px-4 md:px-6">
          <Link href="/career" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 text-sm font-600 transition-colors">
            <ArrowLeft size={16} /> Kembali ke Daftar Karir
          </Link>
          <h1 className="text-4xl md:text-5xl font-800 mb-6" style={{ color: "white" }}>{career.title}</h1>
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-4 py-1.5 rounded-full text-sm font-600 flex items-center gap-1.5" style={{ background: "rgba(200,163,110,0.2)", color: "#C8A36E" }}>
              <Clock size={14} /> {career.type}
            </span>
            <span className="px-4 py-1.5 rounded-full text-sm font-600 flex items-center gap-1.5" style={{ background: "rgba(255,255,255,0.1)", color: "white" }}>
              <MapPin size={14} /> {career.location}
            </span>
          </div>
        </div>
      </ScrollReveal>

      {/* Spacing wrapper to avoid margin collapsing */}
      <div className="pt-12 md:pt-16">
        <ScrollReveal className="section-container relative z-10">
          <div className="max-w-[800px] mx-auto flex flex-col gap-8">
          
          {/* Main Content - Job Details */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100">
            <div className={`grid grid-cols-1 ${career.imageUrl ? 'md:grid-cols-5 gap-8 md:gap-12' : 'gap-0'}`}>
              
              {/* Left side: Text Content */}
              <div className={career.imageUrl ? 'md:col-span-3' : ''}>
                <h2 className="text-2xl font-800 text-[#362321] mb-6">Deskripsi Pekerjaan</h2>
                <p className="text-gray-600 leading-relaxed mb-8 whitespace-pre-wrap">
                  {career.description}
                </p>

                <h2 className="text-2xl font-800 text-[#362321] mb-6">Persyaratan & Kualifikasi</h2>
                <ul className="flex flex-col gap-4">
                  {career.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-600 leading-relaxed">
                      <CheckCircle size={20} className="mt-0.5 flex-shrink-0 text-[#C8A36E]" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right side: Image (if any) */}
              {career.imageUrl && (
                <div className="md:col-span-2">
                  <div className="relative w-full h-[300px] md:h-full md:min-h-[400px] rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                    <Image 
                      src={career.imageUrl} 
                      alt={career.title} 
                      fill 
                      className="object-cover" 
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Application Form */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-2xl font-800 text-[#362321] mb-2">Formulir Lamaran</h3>
            <p className="text-sm text-gray-500 mb-8">Isi data diri Anda untuk melamar posisi {career.title}.</p>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label className="block text-sm font-600 text-gray-700 mb-2">Posisi yang Dilamar</label>
                <input
                  type="text"
                  value={career.title}
                  disabled
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-500 font-500 text-sm outline-none cursor-not-allowed"
                />
              </div>
              
              <div>
                <label className="block text-sm font-600 text-gray-700 mb-2">Nama Lengkap</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Contoh: Budi Santoso"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#C8A36E] focus:ring-1 focus:ring-[#C8A36E] transition-all text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-600 text-gray-700 mb-2">Surat Lamaran Singkat</label>
                <textarea
                  name="coverLetter"
                  value={formData.coverLetter}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Ceritakan sedikit tentang diri Anda dan mengapa Anda cocok..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#C8A36E] focus:ring-1 focus:ring-[#C8A36E] transition-all text-sm resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-600 text-gray-700 mb-2">Instruksi Pengiriman Dokumen</label>
                <div className="w-full flex items-start gap-3 p-4 border border-[#C8A36E]/30 rounded-xl bg-[#C8A36E]/5 text-sm text-[#362321]">
                  <MessageCircle className="flex-shrink-0 text-[#C8A36E] mt-0.5" size={20} />
                  <div>
                    <span className="font-600 block mb-1">Kirim CV & Foto KTP via WhatsApp Chat</span>
                    <p className="text-gray-600">
                      Setelah menekan tombol di bawah, Anda akan diarahkan ke WhatsApp. <b>Mohon lampirkan dan kirim dokumen CV serta Foto KTP Anda langsung di dalam chat tersebut.</b>
                    </p>
                  </div>
                </div>
              </div>

              <button type="submit" disabled={isSubmitting} className="w-full py-4 mt-4 flex items-center justify-center gap-2 font-700 text-base rounded-xl transition-colors shadow-sm disabled:opacity-70 disabled:cursor-not-allowed" style={{ background: "#25D366", color: "white" }}>
                {isSubmitting ? "Memproses..." : "Lanjut ke WhatsApp"} {!isSubmitting && <Send size={18} />}
              </button>
            </form>
          </div>

        </div>
      </ScrollReveal>
      </div>
    </div>
  );
}
