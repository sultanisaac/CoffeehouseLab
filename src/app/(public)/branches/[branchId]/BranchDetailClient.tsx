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
  Wifi, 
  Wind, 
  Coffee, 
  Car, 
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

export default function BranchDetailClient({ branch }: Props) {
  const [copied, setCopied] = useState(false);
  const [activePhoto, setActivePhoto] = useState<string>(branch.imageUrl || "");

  const cleanPhone = (branch.phone || process.env.NEXT_PUBLIC_STORE_WHATSAPP || "6281234567890").replace(/\D/g, "");
  const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    `Hello Coffeehouse Lab (${branch.name}), I would like to inquire about your sanctuary amenities and brews...`
  )}`;

  const handleCopyAddress = () => {
    if (branch.address) {
      navigator.clipboard.writeText(branch.address);
      setCopied(true);
      toast.success("Address copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const isComingSoon = branch.status === "COMING_SOON";

  // Map facility name to appropriate icon
  const getFacilityIcon = (facility: string) => {
    const lower = facility.toLowerCase();
    if (lower.includes("wifi") || lower.includes("wi-fi") || lower.includes("internet") || lower.includes("fiber")) {
      return <Wifi size={16} className="text-[#007042]" />;
    }
    if (lower.includes("ac") || lower.includes("cool") || lower.includes("air")) {
      return <Wind size={16} className="text-[#007042]" />;
    }
    if (lower.includes("park") || lower.includes("car") || lower.includes("drive")) {
      return <Car size={16} className="text-[#007042]" />;
    }
    if (lower.includes("coffee") || lower.includes("brew") || lower.includes("pour") || lower.includes("bar")) {
      return <Coffee size={16} className="text-[#007042]" />;
    }
    return <CheckCircle2 size={16} className="text-[#007042]" />;
  };

  const galleryPhotos = branch.galleryImages || [];
  const galleryList = [
    ...(branch.imageUrl ? [branch.imageUrl] : []),
    ...galleryPhotos,
  ].filter((url, index, self) => self.indexOf(url) === index);

  return (
    <div className="pt-[72px] min-h-screen pb-24 md:pb-36 bg-[#FBFBFA]">
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-[#EDEEEE] py-3.5 px-4 sticky top-[72px] z-30 shadow-xs">
        <div className="section-container flex items-center justify-between">
          <Link
            href="/branches"
            className="inline-flex items-center gap-2 text-[#5C6B66] hover:text-[#007042] text-xs sm:text-sm font-600 transition-colors"
          >
            <ArrowLeft size={16} /> Back to All Sanctuaries
          </Link>
          <div className="text-xs text-[#5C6B66] hidden sm:block">
            Sanctuaries <span className="mx-1">/</span> <strong className="text-[#1E3932] font-700">{branch.name}</strong>
          </div>
        </div>
      </div>

      <div className="section-container mt-6 md:mt-10">
        {/* Main Showcase Hero */}
        <ScrollReveal className="bg-white rounded-3xl overflow-hidden border border-[#EDEEEE] shadow-sm mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Main Landscape Photo Container */}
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
                <div className="w-full h-full flex flex-col items-center justify-center text-stone-400 bg-[#FAF7F2]">
                  <Coffee size={64} className="text-[#007042] mb-2" />
                  <span className="text-sm font-600 text-[#1E3932]">Coffeehouse Lab Sanctuary</span>
                </div>
              )}

              {/* Status Badge */}
              <div className="absolute top-4 left-4">
                <span
                  className={`px-3.5 py-1.5 rounded-full text-xs font-700 shadow-md backdrop-blur-md flex items-center gap-2 ${
                    isComingSoon ? "bg-[#D2A049] text-white" : "bg-[#007042] text-white"
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  {isComingSoon ? "Coming Soon" : "Open Daily"}
                </span>
              </div>

              {/* City Tag */}
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-700 text-[#1E3932] shadow-sm">
                📍 {branch.city || "Central Jakarta"}
              </div>

              {/* Photo selector thumbnails overlay at bottom */}
              {galleryList.length > 1 && (
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 overflow-x-auto pb-1">
                  {galleryList.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActivePhoto(img)}
                      className={`relative w-16 h-12 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${
                        activePhoto === img ? "border-[#D2A049] scale-105 shadow-md" : "border-white/80 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <Image src={img} alt={`Photo ${i + 1}`} fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Overview Sidebar */}
            <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-700 uppercase tracking-widest text-[#007042] mb-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block"
                    style={{ backgroundColor: branch.color || "#007042" }}
                  />
                  Official Roastery Sanctuary
                </div>
                <h1 className="text-2xl sm:text-3xl font-900 text-[#1E3932] tracking-tight leading-snug">
                  {branch.name}
                </h1>
                <p className="mt-3 text-sm text-[#5C6B66] leading-relaxed">
                  {branch.description ||
                    "An artisanal sanctuary crafted for mindful coffee rituals, featuring single-origin manual extractions, espresso reserve profiles, and serene spaces for contemplation and connection."}
                </p>

                {/* Info List */}
                <div className="mt-6 space-y-3.5 text-xs sm:text-sm text-[#1E3932]">
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-[#007042] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-700 text-[#1E3932]">Sanctuary Address:</div>
                      <div className="text-[#5C6B66] leading-snug">{branch.address || "Jl. Cikini Raya No. 45, Menteng, Jakarta Pusat"}</div>
                      <button
                        onClick={handleCopyAddress}
                        className="mt-1 inline-flex items-center gap-1 text-xs text-[#007042] hover:text-[#1E3932] font-600 transition-colors"
                      >
                        {copied ? <Check size={12} /> : <Copy size={12} />}
                        <span>{copied ? "Address Copied" : "Copy Full Address"}</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock size={18} className="text-[#D2A049] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-700 text-[#1E3932]">Operating Hours:</div>
                      <div className="text-[#5C6B66]">{branch.openingHours || "07:00 – 23:00 WIB"}</div>
                      <div className="text-[11px] text-[#007042] font-600 mt-0.5">Open Daily (Monday – Sunday)</div>
                    </div>
                  </div>

                  {branch.phone && (
                    <div className="flex items-start gap-3">
                      <Phone size={18} className="text-[#007042] flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-700 text-[#1E3932]">Barista Concierge:</div>
                        <div className="text-[#5C6B66]">+{cleanPhone}</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 border-t border-[#EDEEEE] flex flex-col sm:flex-row items-center gap-3">
                {branch.googleMapsUrl ? (
                  <a
                    href={branch.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill-primary w-full sm:flex-1 text-center inline-flex items-center justify-center gap-2 py-3 text-xs uppercase tracking-wider"
                  >
                    <Navigation size={16} /> Get Directions
                  </a>
                ) : (
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(`Coffeehouse Lab ${branch.name} ${branch.address || ""}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill-primary w-full sm:flex-1 text-center inline-flex items-center justify-center gap-2 py-3 text-xs uppercase tracking-wider"
                  >
                    <Navigation size={16} /> Open in Maps
                  </a>
                )}

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs sm:text-sm font-700 border border-emerald-200 transition-colors"
                >
                  <MessageCircle size={16} className="text-emerald-600" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* 2-Column Detailed Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Sanctuary Specialty Highlight */}
            {branch.specialHighlight && (
              <ScrollReveal className="bg-gradient-to-br from-[#1E3932] to-[#12251F] text-white p-6 sm:p-8 rounded-3xl shadow-md overflow-hidden relative">
                <div className="absolute -right-8 -bottom-8 opacity-10 text-white pointer-events-none">
                  <Sparkles size={160} />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-700 bg-[#E7F1BF] text-[#007042]">
                      {branch.specialHighlight.badge || "Sanctuary Specialty"}
                    </span>
                    <span className="text-xs text-stone-200 font-500">Exclusive at {branch.name}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
                    <div className="sm:col-span-2">
                      <h2 
                        className="text-xl sm:text-2xl font-900 !text-white tracking-tight" 
                        style={{ color: "#ffffff" }}
                      >
                        {branch.specialHighlight.title}
                      </h2>
                      <p className="mt-2.5 text-xs sm:text-sm text-stone-200 leading-relaxed font-light">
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
            <ScrollReveal className="bg-white p-6 sm:p-8 rounded-3xl border border-[#EDEEEE] shadow-sm">
              <h2 className="text-xl font-900 text-[#1E3932] tracking-tight mb-2">
                Sanctuary Amenities & Workspaces
              </h2>
              <p className="text-xs text-[#5C6B66] mb-6">
                Thoughtfully curated for your comfort and focus at {branch.name}.
              </p>

              {branch.facilities && branch.facilities.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {branch.facilities.map((facility, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-[#FBFBFA] border border-[#EDEEEE] flex items-center gap-3 hover:bg-stone-50 transition-colors"
                    >
                      <div className="w-9 h-9 rounded-xl bg-white shadow-xs flex items-center justify-center flex-shrink-0 border border-[#EDEEEE]">
                        {getFacilityIcon(facility)}
                      </div>
                      <span className="text-xs sm:text-sm font-600 text-[#1E3932]">{facility}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-xs text-[#5C6B66] italic">Full amenities available in store.</div>
              )}
            </ScrollReveal>

            {/* Atmosphere Photo Gallery */}
            {galleryList.length > 0 && (
              <ScrollReveal className="bg-white p-6 sm:p-8 rounded-3xl border border-[#EDEEEE] shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-900 text-[#1E3932] tracking-tight">
                    Atmosphere & Visual Gallery
                  </h2>
                  <span className="text-xs font-700 px-3 py-1 rounded-full bg-[#E7F1BF] text-[#007042]">
                    {(galleryPhotos.length > 0 ? galleryPhotos : galleryList).length} Photos
                  </span>
                </div>
                <p className="text-xs text-[#5C6B66] mb-6">
                  Serene angles, natural light, and slow coffee bar craft at {branch.name}.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(galleryPhotos.length > 0 ? galleryPhotos : galleryList).map((img, i) => (
                    <div
                      key={i}
                      className="relative aspect-video rounded-2xl overflow-hidden bg-stone-100 border border-[#EDEEEE] shadow-xs"
                    >
                      <Image
                        src={img}
                        alt={`Gallery ${branch.name} - ${i + 1}`}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            )}
          </div>

          {/* Sidebar Column */}
          <div className="space-y-6">
            {/* Operating Schedule Card */}
            <ScrollReveal className="bg-white p-6 rounded-3xl border border-[#EDEEEE] shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-[#E7F1BF] text-[#007042] flex items-center justify-center">
                  <Calendar size={18} />
                </div>
                <div>
                  <h3 className="text-base font-800 text-[#1E3932]">Sanctuary Schedule</h3>
                  <span className="text-[11px] text-[#5C6B66]">Western Indonesia Time (WIB)</span>
                </div>
              </div>

              <div className="space-y-2 text-xs border-t border-[#EDEEEE] pt-3">
                <div className="flex items-center justify-between py-1.5 border-b border-stone-100">
                  <span className="text-[#5C6B66] font-medium">Monday – Thursday</span>
                  <span className="font-700 text-[#1E3932]">{branch.openingHours || "07:00 – 23:00 WIB"}</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-stone-100">
                  <span className="text-[#5C6B66] font-medium">Friday</span>
                  <span className="font-700 text-[#1E3932]">{branch.openingHours || "07:00 – 23:00 WIB"}</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-stone-100">
                  <span className="text-[#5C6B66] font-medium">Saturday – Sunday</span>
                  <span className="font-700 text-[#1E3932]">{branch.openingHours || "07:00 – 23:00 WIB"}</span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-[#5C6B66] font-medium">National Holidays</span>
                  <span className="font-700 text-[#007042]">Open as Normal</span>
                </div>
              </div>

              <div className="mt-4 p-3 rounded-2xl bg-[#E7F1BF]/60 text-[#007042] text-xs font-600 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#007042] animate-pulse" />
                <span>Dine-In, Slow Bar & Takeaway Daily</span>
              </div>
            </ScrollReveal>

            {/* Menu Book Catalog CTA */}
            <ScrollReveal className="bg-[#1E3932] text-white p-6 rounded-3xl shadow-sm relative overflow-hidden">
              <div className="w-10 h-10 rounded-2xl bg-white/10 text-[#E7F1BF] flex items-center justify-center mb-3">
                <Coffee size={20} />
              </div>
              <h3 className="text-lg font-800 text-white">
                Explore The Tasting Book
              </h3>
              <p className="mt-1.5 text-xs text-white/80 leading-relaxed font-light">
                Discover our espresso reserve profiles, single-origin manual pour-overs, and fresh brioche pairings.
              </p>
              <Link
                href="/book"
                className="mt-4 w-full btn-pill-primary inline-flex items-center justify-center gap-2 py-2.5 text-xs uppercase tracking-wider"
              >
                Open Digital Tasting Book
              </Link>
            </ScrollReveal>

            {/* Google Maps Directions Card */}
            <ScrollReveal className="bg-white p-6 rounded-3xl border border-[#EDEEEE] shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#007042] flex items-center justify-center">
                  <Navigation size={18} />
                </div>
                <h3 className="text-base font-800 text-[#1E3932]">Location Navigation</h3>
              </div>
              <p className="text-xs text-[#5C6B66] leading-relaxed mb-4">
                Use Google Maps GPS navigation for direct routes to {branch.name}.
              </p>

              <a
                href={
                  branch.googleMapsUrl ||
                  `https://maps.google.com/?q=${encodeURIComponent(`Coffeehouse Lab ${branch.name} ${branch.address || ""}`)}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-[#EDEEEE] text-[#1E3932] hover:bg-gray-50 text-xs font-700 transition-colors"
              >
                <ExternalLink size={14} /> Open in Google Maps
              </a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
