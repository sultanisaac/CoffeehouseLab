"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Building2, 
  MapPin, 
  Clock, 
  Phone, 
  Navigation, 
  MessageCircle, 
  Sparkles, 
  ArrowRight,
  UtensilsCrossed,
  CheckCircle2
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { BranchConfig } from "@/lib/branches";

interface Props {
  branches: BranchConfig[];
}

export default function BranchesClient({ branches }: Props) {
  const [selectedFilter, setSelectedFilter] = useState<"ALL" | "ACTIVE" | "COMING_SOON">("ALL");

  const filteredBranches = useMemo(() => {
    return branches.filter((branch) => {
      if (selectedFilter === "ACTIVE") return branch.status !== "COMING_SOON";
      if (selectedFilter === "COMING_SOON") return branch.status === "COMING_SOON";
      return true;
    });
  }, [branches, selectedFilter]);

  return (
    <div className="pt-[72px] min-h-screen pb-24 md:pb-36" style={{ background: "#F5F7FB" }}>
      {/* Hero */}
      <ScrollReveal
        className="py-20 md:py-24 text-center px-4 relative overflow-hidden bg-[#362321]"
      >
        <Image
          src="/Cabang/branches section.jpg"
          alt="Lokasi & Cabang FreeNow"
          fill
          priority
          sizes="100vw"
          className="object-cover z-0 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1211]/80 via-[#362321]/75 to-[#1A1211]/85 z-[1] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="text-sm font-600 uppercase tracking-widest" style={{ color: "#C8A36E" }}>
            Lokasi & Cabang Resmi
          </span>
          <h1 className="text-4xl md:text-5xl font-700 mt-3 !text-white" style={{ color: "white" }}>
            Temukan Outlet FreeNow Terdekatmu 🥐🍦
          </h1>
          <p className="mt-4 text-base max-w-2xl mx-auto px-4" style={{ color: "rgba(255,255,255,0.75)" }}>
            Nikmati aroma freshly baked bread setiap hari, gelato & soft ice cream dengan{" "}
            <span className="text-[#C8A36E] font-600">#ToppingLebihBanyak</span>, serta suasana nyaman di setiap cabang kami.
          </p>

          {/* Quick Stats Banner */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs font-600">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-white shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{branches.filter((b) => b.status !== "COMING_SOON").length} Outlet Aktif</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-white shadow-xs">
              <Sparkles size={14} className="text-[#C8A36E]" />
              <span>Buka Setiap Hari</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-white shadow-xs">
              <CheckCircle2 size={14} className="text-[#C8A36E]" />
              <span>100% Halal & Fresh</span>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Main Section */}
      <ScrollReveal className="section-container pt-14 md:pt-20" delay={0.1}>
        {/* Filter Toolbar */}
        <div className="bg-white p-5 md:p-6 rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 mb-10 md:mb-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Building2 size={20} className="text-[#C8A36E]" />
            <h2 className="text-base sm:text-lg font-700 text-[#362321]">
              Daftar Cabang Resmi
            </h2>
            <span className="text-xs font-600 px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-600">
              {filteredBranches.length} Outlet
            </span>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            <button
              onClick={() => setSelectedFilter("ALL")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-600 transition-all whitespace-nowrap ${
                selectedFilter === "ALL"
                  ? "bg-[#362321] text-white shadow-sm"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              Semua ({branches.length})
            </button>
            <button
              onClick={() => setSelectedFilter("ACTIVE")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-600 transition-all whitespace-nowrap ${
                selectedFilter === "ACTIVE"
                  ? "bg-emerald-700 text-white shadow-sm"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              🟢 Buka Sekarang ({branches.filter((b) => b.status !== "COMING_SOON").length})
            </button>
            <button
              onClick={() => setSelectedFilter("COMING_SOON")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-600 transition-all whitespace-nowrap ${
                selectedFilter === "COMING_SOON"
                  ? "bg-amber-600 text-white shadow-sm"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              ⏳ Segera Hadir ({branches.filter((b) => b.status === "COMING_SOON").length})
            </button>
          </div>
        </div>

        {/* Branch Cards Grid */}
        {filteredBranches.length === 0 ? (
          <div className="bg-white p-12 rounded-3xl border border-dashed border-gray-300 text-center max-w-lg mx-auto">
            <Building2 size={48} className="mx-auto text-gray-300 mb-3" />
            <h3 className="font-700 text-lg text-[#362321]">Tidak Ada Cabang</h3>
            <p className="text-sm text-gray-500 mt-1 mb-5">
              Belum ada cabang dengan status ini saat ini.
            </p>
            <button
              onClick={() => setSelectedFilter("ALL")}
              className="btn-secondary text-xs px-5 py-2"
            >
              Tampilkan Semua Cabang
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBranches.map((branch, index) => {
              const isComingSoon = branch.status === "COMING_SOON";
              const cleanPhone = (branch.phone || "628553215888").replace(/\D/g, "");
              const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                `Halo FreeNow Bakery & Ice Cream (${branch.name}), saya ingin menanyakan informasi seputar outlet...`
              )}`;

              return (
                <ScrollReveal
                  key={branch.id}
                  delay={index * 0.08}
                  className="bg-white rounded-3xl overflow-hidden border border-stone-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  {/* Storefront Image Showcase (Landscape 16:9) */}
                  <Link
                    href={`/branches/${branch.slug || branch.id}`}
                    className="relative aspect-video w-full bg-stone-100 overflow-hidden block"
                  >
                    {branch.imageUrl ? (
                      <Image
                        src={branch.imageUrl}
                        alt={`Outlet ${branch.name}`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 bg-stone-100">
                        <Building2 size={44} className="text-gray-300 mb-1" />
                        <span className="text-xs font-500">FreeNow Outlet</span>
                      </div>
                    )}

                    {/* Gradient Overlay for badges contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

                    {/* Status Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span
                        className={`px-3 py-1.5 rounded-full text-xs font-700 shadow-md backdrop-blur-md flex items-center gap-1.5 ${
                          isComingSoon
                            ? "bg-amber-500/95 text-white"
                            : "bg-emerald-600/95 text-white"
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                        {isComingSoon ? "Segera Hadir" : "Buka Setiap Hari"}
                      </span>
                    </div>

                    {/* City Tag */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-700 text-[#362321] shadow-sm z-10">
                      {branch.city || "Makassar"}
                    </div>

                    {/* Branch Title overlay at bottom of photo */}
                    <div className="absolute bottom-3 left-4 right-4 text-white z-10">
                      <div className="text-xs font-500 text-stone-200 uppercase tracking-wider flex items-center gap-1">
                        <span
                          className="w-2 h-2 rounded-full inline-block"
                          style={{ backgroundColor: branch.color || "#C8A36E" }}
                        />
                        FreeNow Outlet
                      </div>
                      <h2 className="text-xl font-800 tracking-tight drop-shadow-md text-white group-hover:text-[#C8A36E] transition-colors">
                        {branch.name}
                      </h2>
                    </div>
                  </Link>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div>
                      {/* Description */}
                      {branch.description && (
                        <p className="text-sm leading-relaxed text-stone-600 mb-4 line-clamp-2">
                          {branch.description}
                        </p>
                      )}

                      {/* Store Meta Details */}
                      <div className="space-y-2.5 text-sm text-stone-700">
                        <div className="flex items-start gap-2.5">
                          <MapPin size={17} className="text-[#A60A0C] flex-shrink-0 mt-0.5" />
                          <span className="leading-snug line-clamp-2">
                            {branch.address || "Jl. Poros Sunu, Makassar"}
                          </span>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <Clock size={16} className="text-[#C8A36E] flex-shrink-0" />
                          <span className="font-500">
                            {branch.openingHours || "07:00 - 23:00 WITA"}
                          </span>
                        </div>

                        {branch.phone && (
                          <div className="flex items-center gap-2.5">
                            <Phone size={16} className="text-emerald-600 flex-shrink-0" />
                            <span>+{cleanPhone}</span>
                          </div>
                        )}
                      </div>

                      {/* Facilities Chips */}
                      {branch.facilities && branch.facilities.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-stone-100">
                          <span className="text-[11px] font-700 text-stone-400 uppercase tracking-wider block mb-2">
                            Fasilitas Outlet:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {branch.facilities.slice(0, 4).map((facility, fIdx) => (
                              <span
                                key={fIdx}
                                className="px-2.5 py-1 rounded-lg text-xs font-500 bg-stone-100 text-stone-700 border border-stone-200/60"
                              >
                                {facility}
                              </span>
                            ))}
                            {branch.facilities.length > 4 && (
                              <span className="px-2 py-0.5 rounded-lg text-xs font-500 text-stone-500 bg-stone-50">
                                +{branch.facilities.length - 4} lainnya
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Action CTAs */}
                    <div className="pt-4 border-t border-stone-100 flex flex-col gap-2.5">
                      <Link
                        href={`/branches/${branch.slug || branch.id}`}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-white text-xs font-700 transition-all shadow-sm hover:shadow-md active:scale-95 text-center"
                        style={{ background: "#362321" }}
                      >
                        Lihat Informasi Lengkap <ArrowRight size={14} />
                      </Link>

                      <div className="flex items-center gap-2">
                        {branch.googleMapsUrl ? (
                          <a
                            href={branch.googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-stone-700 bg-stone-100 hover:bg-stone-200 text-xs font-600 transition-colors"
                          >
                            <Navigation size={13} className="text-[#A60A0C]" /> Rute Maps
                          </a>
                        ) : (
                          <a
                            href={`https://maps.google.com/?q=${encodeURIComponent(
                              `FreeNow Bakery ${branch.name} ${branch.address || "Makassar"}`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-stone-700 bg-stone-100 hover:bg-stone-200 text-xs font-600 transition-colors"
                          >
                            <Navigation size={13} className="text-[#A60A0C]" /> Rute Maps
                          </a>
                        )}

                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-600 border border-emerald-200 transition-colors"
                          title="Chat WhatsApp Cabang"
                        >
                          <MessageCircle size={14} className="text-emerald-600" /> WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        )}

        {/* Partnership / Franchise CTA Section */}
        <ScrollReveal
          className="mt-16 md:mt-24 p-8 md:p-14 rounded-3xl text-center relative overflow-hidden shadow-xl bg-[#362321]"
        >
          {/* Layer 0: Background Image */}
          <Image
            src="/Kemitraan/partnership section.jpg"
            alt="Kemitraan & Franchise FreeNow"
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="object-cover z-0 pointer-events-none"
          />
          {/* Layer 1: Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A1211]/85 via-[#362321]/80 to-[#1A1211]/90 z-[1] pointer-events-none" />

          {/* Layer 2: Content */}
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-sm font-600 uppercase tracking-widest" style={{ color: "#C8A36E" }}>
              Kemitraan & Franchise
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-700 mt-2.5 !text-white" style={{ color: "white" }}>
              Tertarik Membuka Cabang FreeNow di Kotamu? 🤝
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.75)" }}>
              Dapatkan peluang kemitraan bisnis bakery & ice cream menguntungkan dengan sistem operasional terintegrasi, supply chain terjamin, dan brand yang dicintai pelanggan.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/partnership"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-700 text-sm shadow-md hover:shadow-lg transition-all active:scale-95"
                style={{ background: "#A60A0C" }}
              >
                Pelajari Program Kemitraan <ArrowRight size={16} />
              </Link>
              <Link
                href="/book"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-600 text-sm border border-white/20 transition-colors backdrop-blur-sm"
              >
                <UtensilsCrossed size={16} /> Lihat Katalog Menu
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </ScrollReveal>
    </div>
  );
}
