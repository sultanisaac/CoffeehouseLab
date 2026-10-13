"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  Clock,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Sparkles,
  Ticket,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import type { EventPromoItem } from "@/lib/redis";

interface Props {
  events: EventPromoItem[];
}

export default function EventPromoCarousel({ events }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const total = events.length;
  const current = events[currentIndex] || events[0];
  const waNumber = process.env.NEXT_PUBLIC_STORE_WHATSAPP || "6281234567890";

  // Auto-play timer for multiple events
  useEffect(() => {
    if (total <= 1 || isPaused) return;

    timeoutRef.current = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 8000);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [currentIndex, isPaused, total]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  if (!current) return null;

  return (
    <section
      id="event-promo-section"
      className="py-20 md:py-28 overflow-hidden relative"
      style={{ backgroundColor: "#1A3C34" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      {/* Ambient Lighting & Glow Accents */}
      <div 
        className="absolute top-0 right-1/4 w-96 h-96 rounded-full opacity-20 pointer-events-none blur-3xl"
        style={{ background: "#D2A049" }}
      />
      <div 
        className="absolute bottom-0 left-10 w-80 h-80 rounded-full opacity-15 pointer-events-none blur-3xl"
        style={{ background: "#007042" }}
      />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs uppercase tracking-widest font-700 bg-white/10 border border-white/15 text-[#E7F1BF] mb-4 backdrop-blur-sm">
            <Sparkles size={14} className="text-[#D2A049]" />
            {current.subtitle || "Special Events & Tastings"}
          </div>
          <h2 className="text-3xl md:text-5xl font-900 text-white tracking-tight mb-4">
            The Lab Bulletin ☕
          </h2>
          <p className="text-base text-white/75 max-w-xl mx-auto font-light">
            Exclusive single-origin cuppings, flagship gatherings, and seasonal roaster releases at Coffeehouse Lab.
          </p>
        </div>

        {/* The Tasting Passport Ticket Card */}
        <div className="relative max-w-5xl mx-auto">
          <div
            key={current.id}
            className="rounded-[2.5rem] overflow-hidden border border-white/15 flex flex-col lg:flex-row items-stretch shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur-md transition-all duration-500"
            style={{ backgroundColor: "#20443C" }}
          >
            {/* Left: Atmospheric Visual Feature */}
            <div className="w-full lg:w-[42%] min-h-[300px] lg:min-h-full relative overflow-hidden bg-black/20 flex items-center justify-center group shrink-0">
              {current.imageUrl ? (
                <Image
                  src={current.imageUrl}
                  alt={current.heading || current.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                  priority
                  unoptimized
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white/40 font-700">
                  Coffeehouse Lab Experience
                </div>
              )}

              {/* Contrast Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#20443C]/80 pointer-events-none" />

              {/* Floating Passport Badge */}
              <div className="absolute top-5 left-5 z-20 flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-full text-xs font-800 tracking-wider uppercase bg-[#D2A049] text-[#1A3C34] shadow-lg flex items-center gap-1.5">
                  <Ticket size={14} />
                  {current.badgeText || "FLAGSHIP EVENT"}
                </span>
              </div>
            </div>

            {/* Right: The Tasting Ticket Passport Information */}
            <div className="w-full lg:w-[58%] p-8 sm:p-10 flex flex-col justify-between text-white">
              <div>
                {/* Ticket Stamp & Serial */}
                <div className="flex items-center justify-between gap-4 mb-4 pb-4 border-b border-white/10 text-xs uppercase tracking-widest text-[#D2A049] font-700">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#5CA61F] animate-pulse" />
                    Passport Edition No. 01
                  </span>
                  <span className="text-white/50 font-mono tracking-normal text-[11px]">
                    FLAGSHIP • CIKINI
                  </span>
                </div>

                {/* Main Heading */}
                <h3 className="text-2xl sm:text-3xl font-800 text-white leading-tight mb-4 tracking-tight">
                  {current.heading || current.title}
                </h3>

                {/* Description Text */}
                <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 font-light whitespace-pre-line">
                  {current.description}
                </p>

                {/* Operational Meta Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  {/* Location Info */}
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#007042] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <MapPin size={18} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs uppercase tracking-wider font-700 text-[#D2A049] mb-1">
                        {current.locationName || "Location"}
                      </h4>
                      {current.locationUrl ? (
                        <a
                          href={current.locationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-white/90 hover:text-white hover:underline transition-colors block line-clamp-2"
                        >
                          {current.locationText || "Jl. Cikini Raya No. 45, Central Jakarta"}
                          <ExternalLink size={11} className="inline ml-1 opacity-70" />
                        </a>
                      ) : (
                        <p className="text-xs text-white/90 line-clamp-2">
                          {current.locationText || "Jl. Cikini Raya No. 45, Central Jakarta"}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Time / Hours Info */}
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#007042] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Clock size={18} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs uppercase tracking-wider font-700 text-[#D2A049] mb-1">
                        {current.timeName || "Operating Hours"}
                      </h4>
                      <p className="text-xs text-white/90 whitespace-pre-line">
                        {current.timeText || "07:00 AM – 11:00 PM WIB\nDaily"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Reminder Note */}
                {current.reminderText && (
                  <p className="text-xs sm:text-sm text-[#E7F1BF] font-500 italic mb-6 flex items-center gap-2">
                    <Calendar size={15} className="shrink-0 text-[#D2A049]" />
                    <span>{current.reminderText}</span>
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                    `Hello Coffeehouse Lab! I would like to inquire & reserve for ${current.heading || "Special Tasting"} 😊`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="event-promo-reserve-btn"
                  className="btn-pill-primary text-xs uppercase tracking-wider py-3.5 px-7 flex items-center justify-center gap-2.5 shadow-lg"
                >
                  <MessageCircle size={16} />
                  Reserve Tasting Seat
                </a>

                {current.locationUrl && (
                  <a
                    href={current.locationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill-outline bg-white/5 text-white border-white/20 hover:bg-white hover:text-[#1A3C34] text-xs uppercase tracking-wider py-3.5 px-6 flex items-center justify-center gap-2"
                  >
                    <MapPin size={15} />
                    View on Maps
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Carousel Arrows (If multiple events) */}
          {total > 1 && (
            <div className="flex items-center justify-center gap-3 mt-8">
              <button
                id="event-promo-prev"
                onClick={handlePrev}
                aria-label="Previous event"
                className="w-11 h-11 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-[#D2A049] hover:text-[#1A3C34] transition-all"
              >
                <ChevronLeft size={20} />
              </button>
              
              <div className="flex items-center gap-2 px-3">
                {events.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === currentIndex ? "w-8 bg-[#D2A049]" : "w-2 bg-white/30"
                    }`}
                  />
                ))}
              </div>

              <button
                id="event-promo-next"
                onClick={handleNext}
                aria-label="Next event"
                className="w-11 h-11 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-[#D2A049] hover:text-[#1A3C34] transition-all"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
