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
  Coffee,
  CheckCircle2,
  Wifi,
  Wind
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { DEFAULT_SANCTUARIES, type BranchConfig } from "@/lib/branches";

interface Props {
  branches: BranchConfig[];
}

const C = {
  forest: "#1E3932",
  siren: "#007042",
  gold: "#D2A049",
  lightGold: "#E7F1BF",
  paper: "#FAF7F2",
  cream: "#F7F7F7",
  ink: "#1E3932",
  muted: "#5C6B66",
  line: "rgba(30,57,50,0.12)",
};

const COFFEEHOUSE_AMENITIES = [
  { icon: Coffee, label: "Slow Pour-Over Bar (V60, Chemex)" },
  { icon: Wind, label: "Nitro Cold Brew on Tap" },
  { icon: Wifi, label: "High-Speed Fiber Wi-Fi & Workspaces" },
  { icon: Sparkles, label: "Quiet Meeting & Reading Corners" },
  { icon: CheckCircle2, label: "Pet-Friendly Outdoor Garden" },
];

export default function BranchesClient({ branches }: Props) {
  const activeSanctuaries = branches && branches.length > 0 ? branches : DEFAULT_SANCTUARIES;
  const [selectedFilter, setSelectedFilter] = useState<"ALL" | "ACTIVE" | "COMING_SOON">("ALL");

  const filteredBranches = useMemo(() => {
    return activeSanctuaries.filter((branch) => {
      if (selectedFilter === "ACTIVE") return branch.status !== "COMING_SOON";
      if (selectedFilter === "COMING_SOON") return branch.status === "COMING_SOON";
      return true;
    });
  }, [activeSanctuaries, selectedFilter]);

  const activeCount = activeSanctuaries.filter((b) => b.status !== "COMING_SOON").length;
  const comingSoonCount = activeSanctuaries.filter((b) => b.status === "COMING_SOON").length;

  return (
    <div className="pt-[72px] min-h-screen pb-24 md:pb-36 bg-[#FBFBFA]">
      {/* Editorial Hero */}
      <ScrollReveal
        className="py-10 md:py-16 text-center px-4 relative overflow-hidden bg-[#1E3932]"
      >
        <Image
          src="/Cabang/branches section.jpg"
          alt="Coffeehouse Lab Sanctuaries"
          fill
          priority
          sizes="100vw"
          className="object-cover z-0 pointer-events-none opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#12251F]/90 via-[#1E3932]/85 to-[#0F1F1B]/95 z-[1] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-800 tracking-tight text-white leading-tight">
            Discover Our Coffee <span style={{ color: C.gold }}>Sanctuaries</span>
          </h1>
          <p className="mt-3 text-sm md:text-base max-w-xl mx-auto px-4 font-light leading-relaxed text-white/80">
            Immerse yourself in artisanal slow bar brews, micro-batch single origins, and quiet, serene spaces designed for deep focus and mindful pauses.
          </p>

          {/* Quick Stats Badges */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs font-600">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{activeCount} Active Sanctuaries</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white shadow-xs">
              <Clock size={13} className="text-[#D2A049]" />
              <span>Open Daily · 07:00 – 23:00 WIB</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white shadow-xs">
              <Sparkles size={13} className="text-[#E7F1BF]" />
              <span>100% Specialty Grade Beans</span>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Signature Amenities Ribbon */}
      <div className="border-b border-[#EDEEEE] bg-white py-4 px-4 overflow-x-auto">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-6 min-w-max text-xs font-600 text-[#5C6B66]">
          {COFFEEHOUSE_AMENITIES.map((amenity, idx) => {
            const IconComponent = amenity.icon;
            return (
              <div key={idx} className="flex items-center gap-2">
                <IconComponent size={15} className="text-[#007042]" />
                <span>{amenity.label}</span>
                {idx < COFFEEHOUSE_AMENITIES.length - 1 && (
                  <span className="text-gray-300 ml-4">·</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Section */}
      <ScrollReveal className="section-container pt-12 md:pt-16" delay={0.1}>
        {/* Filter Toolbar */}
        <div className="bg-white p-5 md:p-6 rounded-3xl shadow-sm border border-[#EDEEEE] mb-10 md:mb-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#E7F1BF] text-[#007042]">
              <Building2 size={18} />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-800 text-[#1E3932]">
                Our Roastery Locations
              </h2>
              <p className="text-xs text-[#5C6B66]">
                Showing {filteredBranches.length} {filteredBranches.length === 1 ? "sanctuary" : "sanctuaries"}
              </p>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            <button
              onClick={() => setSelectedFilter("ALL")}
              className={`px-4 py-2 rounded-full text-xs font-700 uppercase tracking-wider transition-all whitespace-nowrap ${
                selectedFilter === "ALL"
                  ? "bg-[#1E3932] text-white shadow-sm"
                  : "bg-gray-100 text-[#5C6B66] hover:bg-gray-200"
              }`}
            >
              All Sanctuaries ({branches.length})
            </button>
            <button
              onClick={() => setSelectedFilter("ACTIVE")}
              className={`px-4 py-2 rounded-full text-xs font-700 uppercase tracking-wider transition-all whitespace-nowrap ${
                selectedFilter === "ACTIVE"
                  ? "bg-[#007042] text-white shadow-sm"
                  : "bg-gray-100 text-[#5C6B66] hover:bg-gray-200"
              }`}
            >
              🟢 Open Now ({activeCount})
            </button>
            <button
              onClick={() => setSelectedFilter("COMING_SOON")}
              className={`px-4 py-2 rounded-full text-xs font-700 uppercase tracking-wider transition-all whitespace-nowrap ${
                selectedFilter === "COMING_SOON"
                  ? "bg-[#D2A049] text-white shadow-sm"
                  : "bg-gray-100 text-[#5C6B66] hover:bg-gray-200"
              }`}
            >
              ⏳ Coming Soon ({comingSoonCount})
            </button>
          </div>
        </div>

        {/* Branch Cards Grid */}
        {filteredBranches.length === 0 ? (
          <div className="bg-white p-12 rounded-3xl border border-dashed border-gray-300 text-center max-w-lg mx-auto">
            <Building2 size={48} className="mx-auto text-gray-300 mb-3" />
            <h3 className="font-800 text-lg text-[#1E3932]">No Sanctuaries Found</h3>
            <p className="text-sm text-[#5C6B66] mt-1 mb-5">
              There are currently no locations matching this status filter.
            </p>
            <button
              onClick={() => setSelectedFilter("ALL")}
              className="btn-pill-primary text-xs px-6 py-2.5"
            >
              Show All Sanctuaries
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBranches.map((branch, index) => {
              const isComingSoon = branch.status === "COMING_SOON";
              const cleanPhone = (branch.phone || process.env.NEXT_PUBLIC_STORE_WHATSAPP || "6281234567890").replace(/\D/g, "");
              const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                `Hello Coffeehouse Lab (${branch.name}), I would like to inquire about your sanctuary amenities and brews...`
              )}`;

              return (
                <ScrollReveal
                  key={branch.id}
                  delay={index * 0.08}
                  className="bg-white rounded-3xl overflow-hidden border border-[#EDEEEE] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  {/* Storefront Image Showcase */}
                  <Link
                    href={`/branches/${branch.slug || branch.id}`}
                    className="relative aspect-video w-full bg-stone-100 overflow-hidden block"
                  >
                    {branch.imageUrl ? (
                      <Image
                        src={branch.imageUrl}
                        alt={`Coffeehouse Lab ${branch.name}`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 bg-[#FAF7F2]">
                        <Coffee size={44} className="text-[#007042] mb-1" />
                        <span className="text-xs font-600 text-[#1E3932]">Coffeehouse Sanctuary</span>
                      </div>
                    )}

                    {/* Gradient Overlay for badges contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30 pointer-events-none" />

                    {/* Status Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span
                        className={`px-3 py-1.5 rounded-full text-xs font-700 shadow-md backdrop-blur-md flex items-center gap-1.5 ${
                          isComingSoon
                            ? "bg-[#D2A049] text-white"
                            : "bg-[#007042] text-white"
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                        {isComingSoon ? "Coming Soon" : "Open Daily"}
                      </span>
                    </div>

                    {/* City Tag */}
                    <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-700 text-[#1E3932] shadow-sm z-10">
                      {branch.city || "Central Jakarta"}
                    </div>

                    {/* Branch Title overlay at bottom of photo */}
                    <div className="absolute bottom-3 left-4 right-4 text-white z-10">
                      <div className="text-xs font-600 text-[#E7F1BF] uppercase tracking-wider flex items-center gap-1.5 mb-0.5">
                        <span
                          className="w-2 h-2 rounded-full inline-block"
                          style={{ backgroundColor: branch.color || "#007042" }}
                        />
                        Coffeehouse Sanctuary
                      </div>
                      <h2 className="text-xl font-800 tracking-tight drop-shadow-md text-white group-hover:text-[#D2A049] transition-colors">
                        {branch.name}
                      </h2>
                    </div>
                  </Link>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div>
                      {/* Description */}
                      {branch.description && (
                        <p className="text-sm leading-relaxed text-[#5C6B66] mb-4 line-clamp-2">
                          {branch.description}
                        </p>
                      )}

                      {/* Store Meta Details */}
                      <div className="space-y-2.5 text-sm text-[#1E3932]">
                        <div className="flex items-start gap-2.5">
                          <MapPin size={17} className="text-[#007042] flex-shrink-0 mt-0.5" />
                          <span className="leading-snug line-clamp-2 font-medium">
                            {branch.address || "Jl. Cikini Raya No. 45, Menteng, Jakarta Pusat"}
                          </span>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <Clock size={16} className="text-[#D2A049] flex-shrink-0" />
                          <span className="font-medium">
                            {branch.openingHours || "07:00 – 23:00 WIB"}
                          </span>
                        </div>

                        {branch.phone && (
                          <div className="flex items-center gap-2.5">
                            <Phone size={16} className="text-[#007042] flex-shrink-0" />
                            <span>+{cleanPhone}</span>
                          </div>
                        )}
                      </div>

                      {/* Facilities Chips */}
                      {branch.facilities && branch.facilities.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-[#EDEEEE]">
                          <span className="text-[11px] font-700 text-[#5C6B66] uppercase tracking-wider block mb-2">
                            Sanctuary Amenities:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {branch.facilities.slice(0, 4).map((facility, fIdx) => (
                              <span
                                key={fIdx}
                                className="px-2.5 py-1 rounded-lg text-xs font-500 bg-[#F5F7FB] text-[#1E3932] border border-[#EDEEEE]"
                              >
                                {facility}
                              </span>
                            ))}
                            {branch.facilities.length > 4 && (
                              <span className="px-2 py-0.5 rounded-lg text-xs font-500 text-[#5C6B66] bg-gray-50">
                                +{branch.facilities.length - 4} more
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Action CTAs */}
                    <div className="pt-4 border-t border-[#EDEEEE] flex flex-col gap-2.5">
                      <Link
                        href={`/branches/${branch.slug || branch.id}`}
                        className="btn-pill-primary w-full text-center flex items-center justify-center gap-2 py-2.5 text-xs uppercase tracking-wider"
                      >
                        View Sanctuary Details <ArrowRight size={14} />
                      </Link>

                      <div className="flex items-center gap-2">
                        {branch.googleMapsUrl ? (
                          <a
                            href={branch.googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-[#1E3932] bg-gray-100 hover:bg-gray-200 text-xs font-600 transition-colors"
                          >
                            <Navigation size={13} className="text-[#007042]" /> Directions
                          </a>
                        ) : (
                          <a
                            href={`https://maps.google.com/?q=${encodeURIComponent(
                              `Coffeehouse Lab ${branch.name} ${branch.address || "Jakarta Pusat"}`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-[#1E3932] bg-gray-100 hover:bg-gray-200 text-xs font-600 transition-colors"
                          >
                            <Navigation size={13} className="text-[#007042]" /> Directions
                          </a>
                        )}

                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-600 border border-emerald-200 transition-colors"
                          title="Chat with Sanctuary Barista"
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

        {/* Partnership / B2B Roastery Call-to-Action */}
        <ScrollReveal
          className="mt-16 md:mt-24 p-8 md:p-14 rounded-3xl text-center relative overflow-hidden shadow-xl bg-[#1E3932]"
        >
          {/* Layer 0: Background Image */}
          <Image
            src="/Kemitraan/partnership section.jpg"
            alt="Coffeehouse Lab Partnership"
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="object-cover z-0 pointer-events-none opacity-30"
          />
          {/* Layer 1: Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#12251F]/90 via-[#1E3932]/85 to-[#0F1F1B]/95 z-[1] pointer-events-none" />

          {/* Layer 2: Content */}
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-xs font-700 uppercase tracking-widest text-[#E7F1BF] bg-[#007042]/50 px-3 py-1 rounded-full inline-block mb-3">
              Partnership & Roastery Solutions
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-900 mt-2 text-white tracking-tight">
              Bring Coffeehouse Lab to Your Organization ☕🤝
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/80 font-light">
              Elevate your workspace with corporate specialty coffee bars, automated freshly roasted bean subscriptions, or wholesale partnerships for independent cafes.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/partnership"
                className="btn-pill-primary inline-flex items-center gap-2 px-7 py-3.5 text-xs uppercase tracking-wider shadow-lg"
              >
                Explore Roastery Partnership <ArrowRight size={15} />
              </Link>
              <Link
                href="/book"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-700 text-xs uppercase tracking-wider border border-white/20 transition-colors backdrop-blur-sm"
              >
                <Coffee size={15} /> View Tasting Menu
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </ScrollReveal>
    </div>
  );
}
