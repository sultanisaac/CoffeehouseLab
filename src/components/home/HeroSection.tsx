"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Coffee, MapPin } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  const [shouldPlayVideo, setShouldPlayVideo] = useState(true);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    // Check Network Information API for slow connections or Data Saver mode
    if (typeof navigator !== "undefined" && "connection" in navigator) {
      const conn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
      if (conn?.saveData || conn?.effectiveType === "slow-2g" || conn?.effectiveType === "2g") {
        setShouldPlayVideo(false);
      }
    }
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-start overflow-hidden pt-28 pb-20"
      style={{ backgroundColor: "#1A3C34" }}
    >
      {/* ── Background Media: Static Image with Conditional Video Overlay ── */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Instant Priority Fallback Image (always present for fast loading & slow connection) */}
        <Image
          src="/Home-page/Hero-section.jpg"
          alt="Coffeehouse Lab Hero"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{
            filter: "brightness(0.75) contrast(1.1) saturate(1.1)",
          }}
        />

        {/* Video Background (fades in once loaded on good connections) */}
        {shouldPlayVideo && (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/Home-page/Hero-section.jpg"
            onPlaying={() => setIsVideoLoaded(true)}
            onError={() => {
              setIsVideoLoaded(false);
              setShouldPlayVideo(false);
            }}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              isVideoLoaded ? "opacity-100" : "opacity-0"
            }`}
            style={{
              filter: "brightness(0.75) contrast(1.1) saturate(1.1)",
            }}
          >
            <source src="/Home-page/Hero-section.mp4" type="video/mp4" />
          </video>
        )}
      </div>

      {/* Dark tint gradient overlay for text readability with left-bias for editorial layout */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, rgba(26,60,52,0.9) 0%, rgba(26,60,52,0.68) 45%, rgba(26,60,52,0.2) 80%, rgba(26,60,52,0.35) 100%), linear-gradient(to bottom, rgba(26,60,52,0.4) 0%, transparent 40%, rgba(26,60,52,0.85) 100%)",
        }}
      />

      {/* Decorative noise/texture overlay on top of media */}
      <div
        className="absolute inset-0 opacity-15 mix-blend-overlay pointer-events-none z-0"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "200px 200px",
        }}
      />

      {/* Seamless Fading Edge to Main Page Background */}
      <div 
        className="absolute bottom-0 left-0 w-full h-32 md:h-64 z-10 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.7) 60%, #FFFFFF 100%)"
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-10 flex flex-col items-start text-left">
        <div className="max-w-2xl lg:max-w-3xl flex flex-col items-start text-left">
          {/* Massive Left-Aligned Headline */}
          <h1 
            className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-900 leading-[1.06] mb-8 tracking-tight w-full font-sans text-white drop-shadow-md text-left"
          >
            CRAFTED TO <br/>
            <span 
              className="font-serif italic font-normal text-[#E7F1BF]"
              style={{
                textShadow: "0 2px 20px rgba(0, 112, 66, 0.4)",
              }}
            >
              Perfection,
            </span><br/>
            ROASTED WITH PASSION.
          </h1>

          {/* Left-Aligned Subtext */}
          <p className="text-base sm:text-lg md:text-xl mb-10 max-w-xl font-light leading-relaxed text-white/90 text-left">
            An Indonesian specialty coffee laboratory featuring curated single-origin beans, precision brewing craft, and a serene sanctuary for every mindful sip.<br className="hidden sm:inline"/>
            {" "}Open daily <strong className="text-[#D2A049] font-600">07:00 AM – 11:00 PM WIB</strong> in Cikini, Central Jakarta.
          </p>

          {/* Left-Aligned CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-4 w-full sm:w-auto relative z-20">
            <Link
              href="/book"
              id="hero-menu-btn"
              className="group btn-pill-primary text-sm uppercase tracking-wider px-9 py-4 flex items-center justify-center gap-3 transition-all duration-300 hover:scale-105 shadow-[0_10px_30px_rgba(0,112,66,0.35)]"
            >
              <Coffee size={18} />
              Explore Coffee Menu
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>

            <Link
              href="/branches"
              id="hero-branches-btn"
              className="btn-pill-outline bg-white/10 text-white border-white/40 hover:bg-white hover:text-[#007042] text-sm uppercase tracking-wider px-8 py-4 flex items-center justify-center gap-2.5 transition-all duration-300"
            >
              <MapPin size={17} />
              Visit Our Sanctuary
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
