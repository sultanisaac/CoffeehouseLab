"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  Phone, 
  Navigation, 
  MessageCircle, 
  Sparkles, 
  Check, 
  Copy, 
  Building2, 
  UtensilsCrossed, 
  Wifi, 
  Wind, 
  Coffee, 
  Car, 
  ShieldCheck, 
  CheckCircle2,
  Calendar,
  ExternalLink
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { BranchConfig } from "@/lib/branches";
import toast from "react-hot-toast";

interface Props {
  branch: BranchConfig;
}

export default function BranchDetailClient({ branch }: Props) {
  const [copied, setCopied] = useState(false);
  const [activePhoto, setActivePhoto] = useState<string>(branch.imageUrl || "");

  const cleanPhone = (branch.phone || "628553215888").replace(/\D/g, "");
  const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    `Halo FreeNow Bakery & Ice Cream (${branch.name}), saya ingin menanyakan informasi seputar outlet...`
  )}`;

  const handleCopyAddress = () => {
    if (branch.address) {
      navigator.clipboard.writeText(branch.address);
      setCopied(true);
      toast.success("Alamat berhasil disalin!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const isComingSoon = branch.status === "COMING_SOON";

  // Map facility name to appropriate icon
  const getFacilityIcon = (facility: string) => {
    const lower = facility.toLowerCase();
    if (lower.includes("wifi") || lower.includes("wi-fi") || lower.includes("internet")) return <Wifi size={16} className="text-[#C8A36E]" />;
    if (lower.includes("ac") || lower.includes("dingin") || lower.includes("sejuk")) return <Wind size={16} className="text-[#C8A36E]" />;
    if (lower.includes("parkir") || lower.includes("mobil") || lower.includes("motor")) return <Car size={16} className="text-[#C8A36E]" />;
    if (lower.includes("kopi") || lower.includes("nugas") || lower.includes("dine")) return <Coffee size={16} className="text-[#C8A36E]" />;
    return <CheckCircle2 size={16} className="text-[#C8A36E]" />;
  };

  const galleryPhotos = branch.galleryImages || [];
  const galleryList = [
    ...(branch.imageUrl ? [branch.imageUrl] : []),
    ...galleryPhotos,
  ].filter((url, index, self) => self.indexOf(url) === index);

  return (
    <div className="pt-[72px] min-h-screen pb-24 md:pb-36" style={{ background: "#F5F7FB" }}>
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-gray-100 py-3.5 px-4 sticky top-[72px] z-30 shadow-xs">
        <div className="section-container flex items-center justify-between">
          <Link
            href="/branches"
            className="inline-flex items-center gap-2 text-stone-600 hover:text-[#A60A0C] text-xs sm:text-sm font-600 transition-colors"
          >
            <ArrowLeft size={16} /> Kembali ke Semua Cabang
          </Link>
        </div>
      </div>

      <div className="section-container mt-6 md:mt-10">
        {/* Main Showcase Hero */}
        <ScrollReveal className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Main Landscape Photo Container (7 cols on lg) */}
            <div className="lg:col-span-7 relative aspect-video lg:aspect-auto lg:min-h-[460px] bg-stone-100 overflow-hidden">
              {activePhoto ? (
                <Image
                  src={activePhoto}
                  alt={branch.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-stone-400 bg-stone-50">
                  <Building2 size={64} className="text-stone-300 mb-2" />
                  <span className="text-sm font-500">FreeNow Bakery & Ice Cream</span>
                </div>
              )}

              {/* Status Badge */}
              <div className="absolute top-4 left-4">
                <span
                  className={`px-3.5 py-1.5 rounded-full text-xs font-700 shadow-md backdrop-blur-md flex items-center gap-2 ${
                    isComingSoon ? "bg-amber-500/95 text-white" : "bg-emerald-600/95 text-white"
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  {isComingSoon ? "Segera Hadir" : "Buka Sekarang"}
                </span>
              </div>

              {/* City Tag */}
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-700 text-[#362321] shadow-sm">
                📍 {branch.city || "Makassar"}
              </div>

              {/* Photo selector thumbnails overlay at bottom */}
              {galleryList.length > 1 && (
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 overflow-x-auto pb-1">
                  {galleryList.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActivePhoto(img)}
                      className={`relative w-16 h-12 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${
                        activePhoto === img ? "border-[#C8A36E] scale-105 shadow-md" : "border-white/80 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <Image src={img} alt={`Foto ${i + 1}`} fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Overview Sidebar (5 cols on lg) */}
            <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-700 uppercase tracking-widest text-[#C8A36E] mb-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block"
                    style={{ backgroundColor: branch.color || "#C8A36E" }}
                  />
                  Outlet Resmi FreeNow
                </div>
                <h1 className="text-2xl sm:text-3xl font-800 text-[#362321] tracking-tight leading-snug">
                  {branch.name}
                </h1>
                <p className="mt-3 text-sm text-stone-600 leading-relaxed">
                  {branch.description ||
                    "Outlet FreeNow Bakery & Ice Cream menyajikan kelezatan roti freshly baked, soft ice cream berlimpah topping, dan tempat yang nyaman untuk dinikmati bersama teman atau keluarga."}
                </p>

                {/* Info List */}
                <div className="mt-6 space-y-3.5 text-xs sm:text-sm text-stone-700">
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-[#A60A0C] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-600 text-[#362321]">Alamat Toko:</div>
                      <div className="text-stone-600 leading-snug">{branch.address || "Jl. Poros Sunu, Makassar"}</div>
                      <button
                        onClick={handleCopyAddress}
                        className="mt-1 inline-flex items-center gap-1 text-xs text-[#C8A36E] hover:text-[#A60A0C] font-600 transition-colors"
                      >
                        {copied ? <Check size={12} /> : <Copy size={12} />}
                        <span>{copied ? "Alamat Tersalin" : "Salin Alamat Lengkap"}</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock size={18} className="text-[#C8A36E] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-600 text-[#362321]">Jam Operasional:</div>
                      <div className="text-stone-600">{branch.openingHours || "07:00 - 23:00 WITA"}</div>
                      <div className="text-[11px] text-emerald-700 font-500 mt-0.5">Buka Setiap Hari (Senin - Minggu)</div>
                    </div>
                  </div>

                  {branch.phone && (
                    <div className="flex items-start gap-3">
                      <Phone size={18} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-600 text-[#362321]">Kontak WhatsApp:</div>
                        <div className="text-stone-600">+{cleanPhone}</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 border-t border-stone-100 flex flex-col sm:flex-row items-center gap-3">
                {branch.googleMapsUrl ? (
                  <a
                    href={branch.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-white text-xs sm:text-sm font-700 shadow-md hover:shadow-lg transition-all text-center active:scale-95"
                    style={{ background: "#A60A0C" }}
                  >
                    <Navigation size={16} /> Petunjuk Arah Maps
                  </a>
                ) : (
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(`FreeNow Bakery ${branch.name} ${branch.address || ""}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-white text-xs sm:text-sm font-700 shadow-md hover:shadow-lg transition-all text-center active:scale-95"
                    style={{ background: "#A60A0C" }}
                  >
                    <Navigation size={16} /> Buka di Maps
                  </a>
                )}

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs sm:text-sm font-700 border border-emerald-200 transition-colors"
                >
                  <MessageCircle size={16} className="text-emerald-600" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* 2-Column Detailed Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Column (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Something Special for this Branch */}
            {branch.specialHighlight && (
              <ScrollReveal className="bg-gradient-to-br from-[#362321] to-[#5a2020] text-white p-6 sm:p-8 rounded-3xl shadow-md overflow-hidden relative">
                <div className="absolute -right-8 -bottom-8 opacity-10 text-white pointer-events-none">
                  <Sparkles size={160} />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-700 bg-[#C8A36E] text-[#362321]">
                      {branch.specialHighlight.badge || "Keistimewaan Outlet"}
                    </span>
                    <span className="text-xs text-stone-200 font-500">Spesial di {branch.name}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
                    <div className="sm:col-span-2">
                      <h2 
                        className="text-xl sm:text-2xl font-800 !text-white tracking-tight" 
                        style={{ color: "#ffffff" }}
                      >
                        {branch.specialHighlight.title}
                      </h2>
                      <p className="mt-2.5 text-xs sm:text-sm text-stone-100 leading-relaxed">
                        {branch.specialHighlight.description}
                      </p>
                    </div>

                    {branch.specialHighlight.imageUrl && (
                      <div className="relative aspect-video sm:aspect-square w-full rounded-2xl overflow-hidden shadow-md border border-white/20">
                        <Image
                          src={branch.specialHighlight.imageUrl}
                          alt={branch.specialHighlight.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            )}

            {/* Facilities & Amenities */}
            <ScrollReveal className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm">
              <h2 className="text-xl font-800 text-[#362321] tracking-tight mb-2">
                Fasilitas & Layanan Outlet
              </h2>
              <p className="text-xs text-stone-500 mb-6">
                Kenyamanan Anda adalah prioritas kami saat berkunjung ke {branch.name}.
              </p>

              {branch.facilities && branch.facilities.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {branch.facilities.map((facility, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-stone-50 border border-stone-100 flex items-center gap-3 hover:bg-stone-100/80 transition-colors"
                    >
                      <div className="w-9 h-9 rounded-xl bg-white shadow-xs flex items-center justify-center flex-shrink-0">
                        {getFacilityIcon(facility)}
                      </div>
                      <span className="text-xs sm:text-sm font-600 text-stone-800">{facility}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-xs text-stone-500 italic">Belum ada fasilitas spesifik yang didaftarkan.</div>
              )}
            </ScrollReveal>

            {/* Full Photo Gallery */}
            {galleryList.length > 0 && (
              <ScrollReveal className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-800 text-[#362321] tracking-tight">
                    Galeri Foto Suasana Toko
                  </h2>
                  <span className="text-xs font-600 px-3 py-1 rounded-full bg-stone-100 text-stone-600">
                    {(galleryPhotos.length > 0 ? galleryPhotos : galleryList).length} Foto
                  </span>
                </div>
                <p className="text-xs text-stone-500 mb-6">
                  Sudut-sudut estetik dan kehangatan ruang di {branch.name}.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(galleryPhotos.length > 0 ? galleryPhotos : galleryList).map((img, i) => (
                    <div
                      key={i}
                      className="relative aspect-video rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 shadow-xs"
                    >
                      <Image
                        src={img}
                        alt={`Galeri ${branch.name} - ${i + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            )}
          </div>

          {/* Sidebar Column (1 col on lg) */}
          <div className="space-y-6">
            {/* Jam Operasional Schedule Card */}
            <ScrollReveal className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl bg-[#C8A36E]/20 text-[#C8A36E] flex items-center justify-center">
                  <Calendar size={18} />
                </div>
                <div>
                  <h3 className="text-base font-700 text-[#362321]">Jadwal Buka Toko</h3>
                  <span className="text-[11px] text-stone-500">Waktu Indonesia Tengah (WITA)</span>
                </div>
              </div>

              <div className="space-y-2 text-xs border-t border-stone-100 pt-3">
                <div className="flex items-center justify-between py-1.5 border-b border-stone-50">
                  <span className="text-stone-600 font-500">Senin - Kamis</span>
                  <span className="font-600 text-stone-900">{branch.openingHours || "07:00 - 23:00 WITA"}</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-stone-50">
                  <span className="text-stone-600 font-500">Jumat</span>
                  <span className="font-600 text-stone-900">{branch.openingHours || "07:00 - 23:00 WITA"}</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-stone-50">
                  <span className="text-stone-600 font-500">Sabtu - Minggu</span>
                  <span className="font-600 text-stone-900">{branch.openingHours || "07:00 - 23:00 WITA"}</span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-stone-600 font-500">Hari Libur Nasional</span>
                  <span className="font-600 text-emerald-700">Tetap Buka Normal</span>
                </div>
              </div>

              <div className="mt-4 p-3 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-500 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Pelayanan Dine-In & Takeaway Buka Setiap Hari</span>
              </div>
            </ScrollReveal>

            {/* Menu Book Catalog CTA */}
            <ScrollReveal className="bg-[#362321] text-white p-6 rounded-3xl shadow-sm">
              <div className="w-10 h-10 rounded-2xl bg-[#C8A36E]/20 text-[#C8A36E] flex items-center justify-center mb-3">
                <UtensilsCrossed size={20} />
              </div>
              <h3 className="text-lg font-700 !text-white" style={{ color: "#ffffff" }}>
                Lihat Katalog Menu
              </h3>
              <p className="mt-1.5 text-xs text-stone-200 leading-relaxed">
                Jelajahi roti manis, roti sobek, pastry, dan aneka soft ice cream segar yang tersedia di outlet kami.
              </p>
              <Link
                href="/book"
                className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-white text-xs font-700 shadow-md transition-all"
                style={{ background: "#A60A0C" }}
              >
                Buka Menu Book Online
              </Link>
            </ScrollReveal>

            {/* Google Maps Directions Card */}
            <ScrollReveal className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-xl bg-[#A60A0C]/10 text-[#A60A0C] flex items-center justify-center">
                  <Navigation size={18} />
                </div>
                <h3 className="text-base font-700 text-[#362321]">Petunjuk Lokasi</h3>
              </div>
              <p className="text-xs text-stone-500 leading-relaxed mb-4">
                Gunakan navigasi Google Maps untuk rute tercepat menuju outlet {branch.name}.
              </p>

              <a
                href={
                  branch.googleMapsUrl ||
                  `https://maps.google.com/?q=${encodeURIComponent(`FreeNow Bakery ${branch.name} ${branch.address || ""}`)}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-stone-200 text-stone-700 hover:bg-stone-50 text-xs font-700 transition-colors"
              >
                <ExternalLink size={14} /> Buka Rute di Google Maps
              </a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
