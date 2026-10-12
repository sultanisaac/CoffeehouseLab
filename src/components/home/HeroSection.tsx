"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-20"
      style={{ backgroundColor: "#2E1E1C" }}
    >
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/Home-page/hero-section.jpg"
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-50"
        style={{
          filter: "brightness(1.15) contrast(0.95) saturate(1.3) sepia(0.25) hue-rotate(-5deg)",
        }}
      >
        <source src="/Home-page/hero-section.mp4" type="video/mp4" />
      </video>

      {/* Decorative noise/texture overlay on top of video */}
      <div
        className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none z-0"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "200px 200px",
        }}
      />

      {/* Seamless Fading Edge */}
      <div 
        className="absolute bottom-0 left-0 w-full h-32 md:h-64 z-10 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, rgba(253,251,247,0) 0%, rgba(253,251,247,0.5) 50%, #FDFBF7 100%)"
        }}
      />


      <div className="relative z-10 container mx-auto px-6 max-w-4xl flex flex-col items-center text-center mt-12">
        {/* Minimal Kicker */}
        <p className="text-sm md:text-base uppercase tracking-[0.3em] font-semibold mb-6" style={{ color: "#C8A36E" }}>
          Toko Kue & Es Krim Premium Makassar
        </p>

        {/* Massive Centered Headline */}
        <h1 
          className="text-5xl md:text-7xl lg:text-[5.5rem] font-900 leading-[1.1] mb-8 tracking-tighter w-full"
          style={{ color: "#FFFFFF", textShadow: "0 4px 20px rgba(0,0,0,0.4)" }}
        >
          LEBIH BANYAK <br/>
          <span 
            className="font-serif italic font-normal"
            style={{
              background: "linear-gradient(135deg, #DFC094 0%, #C8A36E 50%, #A68B5D 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "none",
            }}
          >
            Topping,
          </span><br/>
          LEBIH BANYAK<br/>
          KEBAHAGIAAN.
        </h1>

        {/* Subtext */}
        <p className="text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed" style={{ color: "rgba(255,255,255,0.9)" }}>
          Menyajikan kelezatan tanpa batas dengan bahan berkualitas tinggi.<br/>
          Buka setiap hari <strong style={{ color: "#C8A36E", fontWeight: 600 }}>07.00 - 23.00 WITA</strong> di Jl. Poros Sunu.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full relative z-20 mt-4">
          <Link
            href="/book"
            id="hero-menu-btn"
            className="group btn-primary text-base px-10 py-4 w-full sm:w-auto flex items-center justify-center gap-3 transition-all duration-300 hover:scale-105 hover:-translate-y-1 shadow-[0_10px_30px_rgba(166,10,12,0.4)] hover:shadow-[0_15px_40px_rgba(166,10,12,0.6)]"
          >
            Lihat Menu
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-2" />
          </Link>
        </div>
      </div>

    </section>
  );
}
