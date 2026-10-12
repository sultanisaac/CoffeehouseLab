"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Calendar,
  MapPin,
  Clock,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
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

  // Auto-play timer for multiple events
  useEffect(() => {
    if (total <= 1 || isPaused) return;

    timeoutRef.current = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 7000);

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
      className="py-12 md:py-16 overflow-hidden relative"
      style={{ background: "#FDFBF7" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      {/* Decorative background elements */}
      <div
        className="absolute top-0 right-0 w-64 h-64 rounded-bl-full opacity-10 pointer-events-none"
        style={{ background: "#A60A0C" }}
      />
      <div
        className="absolute bottom-0 left-0 w-48 h-48 rounded-tr-full opacity-10 pointer-events-none"
        style={{ background: "#C8A36E" }}
      />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-8 animate-fade-in-up">
          <p
            className="text-sm font-800 tracking-widest uppercase mb-3"
            style={{ color: "#C8A36E" }}
          >
            {current.subtitle || "Event & Promo Spesial"}
          </p>
          <h2
            className="text-3xl md:text-4xl font-900 mb-4"
            style={{ color: "#362321" }}
          >
            {current.title || "FREEN, KABAR BAIK! ❤️🍞"}
          </h2>
        </div>

        {/* Carousel / Card Container */}
        <div className="relative max-w-5xl mx-auto">
          <div
            key={current.id}
            className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-gray-100 flex flex-col md:flex-row items-stretch gap-6 md:gap-8 p-6 md:p-8 animate-fade-in transition-all duration-500"
          >
            {/* Left: 9:16 Poster Image */}
            <div className="w-full max-w-[340px] md:max-w-none md:w-[320px] lg:w-[360px] shrink-0 mx-auto md:mx-0 aspect-[9/16] relative rounded-2xl overflow-hidden shadow-lg group bg-gray-100 flex items-center justify-center">
              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />

              {current.imageUrl ? (
                <Image
                  src={current.imageUrl}
                  alt={current.heading || current.title}
                  fill
                  sizes="(max-width: 768px) 340px, 360px"
                  className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                  priority
                  unoptimized
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 font-700">
                  9:16 Poster
                </div>
              )}

              {/* Floating Badge */}
              {current.badgeText && (
                <div className="absolute top-4 right-4 z-20 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 animate-bounce-slow">
                  {current.badgeIcon && (
                    <span className="text-xl">{current.badgeIcon}</span>
                  )}
                  <span
                    className="font-800 text-sm tracking-wide"
                    style={{ color: "#A60A0C" }}
                  >
                    {current.badgeText}
                  </span>
                </div>
              )}
            </div>

            {/* Right: Content Information */}
            <div className="w-full flex-1 min-w-0 space-y-5 flex flex-col justify-center">
              {current.heading && (
                <h3
                  className="text-xl md:text-2xl font-800 leading-tight"
                  style={{ color: "#362321" }}
                >
                  {current.heading}
                </h3>
              )}

              {/* Freeform Description */}
              {current.description && (
                <div className="text-gray-600 text-base leading-relaxed whitespace-pre-line">
                  {current.description}
                </div>
              )}

              {/* Location & Time Operational Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                {/* Location Box */}
                {(current.locationText || current.locationName) && (
                  <div className="flex items-start gap-3 bg-gray-50/80 p-4 rounded-2xl border border-gray-100">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: "#A60A0C15", color: "#A60A0C" }}
                    >
                      <MapPin size={20} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-700 text-[#362321] mb-1 text-sm">
                        {current.locationName || "Lokasi"}
                      </h4>
                      {current.locationUrl ? (
                        <a
                          href={current.locationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-gray-500 font-500 hover:text-[#A60A0C] hover:underline transition-colors block line-clamp-3"
                          title="Buka di Google Maps"
                        >
                          {current.locationText || "Lihat di Google Maps"}
                          <ExternalLink size={12} className="inline ml-1 opacity-70" />
                        </a>
                      ) : (
                        <p className="text-xs text-gray-500 font-500 line-clamp-3">
                          {current.locationText}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Time Operational Box */}
                {(current.timeText || current.timeName) && (
                  <div className="flex items-start gap-3 bg-gray-50/80 p-4 rounded-2xl border border-gray-100">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: "#C8A36E15", color: "#C8A36E" }}
                    >
                      <Clock size={20} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-700 text-[#362321] mb-1 text-sm">
                        {current.timeName || "Jam Operasional"}
                      </h4>
                      <p className="text-xs text-gray-500 font-500 whitespace-pre-line">
                        {current.timeText}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Reminder Text & Hashtags */}
              {(current.reminderText || current.hashtags) && (
                <div className="pt-2 flex flex-col gap-1.5 border-t border-gray-100/80">
                  {current.reminderText && (
                    <p className="text-[#A60A0C] font-700 italic flex items-center gap-2 text-sm">
                      <Calendar size={16} className="shrink-0" />
                      <span>{current.reminderText}</span>
                    </p>
                  )}
                  {current.hashtags && (
                    <p className="text-gray-500 text-xs font-600 mt-1">
                      {current.hashtags}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Navigation Controls (Shown only if multiple active events) */}
          {total > 1 && (
            <>
              {/* Prev Button */}
              <button
                id="event-promo-prev"
                onClick={handlePrev}
                aria-label="Event sebelumnya"
                className="absolute left-2 md:-left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 backdrop-blur-md shadow-lg border border-gray-200 text-[#362321] flex items-center justify-center hover:bg-[#A60A0C] hover:text-white hover:border-[#A60A0C] transition-all z-30"
              >
                <ChevronLeft size={22} />
              </button>

              {/* Next Button */}
              <button
                id="event-promo-next"
                onClick={handleNext}
                aria-label="Event selanjutnya"
                className="absolute right-2 md:-right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 backdrop-blur-md shadow-lg border border-gray-200 text-[#362321] flex items-center justify-center hover:bg-[#A60A0C] hover:text-white hover:border-[#A60A0C] transition-all z-30"
              >
                <ChevronRight size={22} />
              </button>

              {/* Indicator Dots */}
              <div className="flex items-center justify-center gap-2 mt-6">
                {events.map((e, idx) => (
                  <button
                    key={e.id}
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Pilih promo ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      idx === currentIndex
                        ? "w-8 bg-[#A60A0C]"
                        : "w-2.5 bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
