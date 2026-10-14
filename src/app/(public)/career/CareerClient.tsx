"use client";

import Link from "next/link";
import Image from "next/image";
import { Briefcase, Send, MapPin, Clock, CheckCircle2, ArrowRight, Sparkles, Award } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Career } from "@/lib/redis";

const BENEFITS = [
  {
    title: "Daily Coffee & Cupping Rations",
    desc: "Complimentary daily specialty drinks and freshly roasted whole bean rations for home brewing.",
  },
  {
    title: "SCA Certification Sponsorship",
    desc: "Full tuition support for Specialty Coffee Association barista, sensory, and roasting certifications.",
  },
  {
    title: "Competitive Craft Compensation",
    desc: "Fair living wages, health coverage, and quarterly performance bonuses tied to craft excellence.",
  },
  {
    title: "Clear Coffee Master Pathway",
    desc: "Structured advancement from Apprentice Barista to Shift Lead, Head Roaster, and Lab Sensory Specialist.",
  },
  {
    title: "Supportive Sanctuary Culture",
    desc: "Collaborative, respectful team environment built around continuous sensory education and hospitality.",
  },
];

interface Props {
  careers: Career[];
}

export default function CareerClient({ careers }: Props) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F7F7F7" }}>
      {/* ── Compact Editorial Hero Banner ── */}
      <section className="relative pt-24 pb-14 md:pt-28 md:pb-16 overflow-hidden bg-[#1A3C34] text-white">
        {/* Background Image */}
        <Image
          src="/Karir/career section.jpg"
          alt="Coffeehouse Lab Collective"
          fill
          priority
          sizes="100vw"
          className="object-cover z-0 pointer-events-none opacity-30 brightness-90"
        />
        {/* Dark Spruce Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A3C34]/85 via-[#1A3C34]/80 to-[#1A3C34]/95 z-[1] pointer-events-none" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#E6A513_1px,transparent_1px)] [background-size:24px_24px] z-[2] pointer-events-none" />

        <div className="section-container relative z-10 text-center max-w-3xl mx-auto px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-900 tracking-tight text-white leading-tight">
            Join the Coffeehouse <br className="hidden sm:inline" />
            <span className="text-[#E6A513] font-serif italic font-normal">
              Lab Collective.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-xl mx-auto font-light leading-relaxed">
            Grow your craft alongside dedicated roasters, sensory cuppers, and hospitality artisans in Central Jakarta.
          </p>
        </div>
      </section>

      {/* ── Main Career Openings & Culture Section ── */}
      <section className="section-container py-14 md:py-20">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            
            {/* Left Column: Open Positions Grid */}
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-xs font-700 uppercase tracking-widest text-[#007042]">
                    Available Roles
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-900 text-[#1A3C34] tracking-tight mt-1">
                    Current Opportunities
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#007042]/10 text-[#007042] text-xs font-700">
                  {careers.length} Active Positions
                </span>
              </div>
              
              {careers.length === 0 ? (
                <div className="bg-white p-12 rounded-3xl border border-dashed border-[#EDEEEE] text-center text-[#666666] font-500">
                  There are currently no open positions. Please check back soon or follow our social channels for updates.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {careers.map((job) => (
                    <div
                      key={job.id}
                      className="p-7 rounded-3xl bg-white border border-[#EDEEEE] shadow-sm hover:shadow-xl hover:border-[#007042]/30 transition-all duration-300 flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex flex-col mb-4">
                          <h3 className="text-xl font-900 text-[#1A3C34] mb-2 group-hover:text-[#007042] transition-colors">
                            {job.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-3 py-1 rounded-full text-[11px] font-700 uppercase tracking-wider flex items-center gap-1 bg-[#1A3C34]/5 text-[#1A3C34]">
                              <Clock size={12} className="text-[#007042]" /> {job.type}
                            </span>
                            <span className="px-3 py-1 rounded-full text-[11px] font-700 uppercase tracking-wider flex items-center gap-1 bg-[#F7F7F7] text-[#666666] border border-[#EDEEEE]">
                              <MapPin size={12} className="text-[#E6A513]" /> {job.location}
                            </span>
                          </div>
                        </div>

                        <p className="text-sm text-[#555555] leading-relaxed mb-6 font-normal">
                          {job.description}
                        </p>

                        <div className="mb-6">
                          <h4 className="text-xs font-700 uppercase tracking-wider text-[#1A3C34] mb-3">
                            Key Requirements:
                          </h4>
                          <ul className="flex flex-col gap-2">
                            {job.requirements.slice(0, 3).map((req, j) => (
                              <li key={j} className="flex items-start gap-2 text-xs text-[#666666] leading-relaxed">
                                <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0 text-[#007042]" />
                                <span>{req}</span>
                              </li>
                            ))}
                            {job.requirements.length > 3 && (
                              <li className="text-[11px] italic text-[#8A8885] ml-5">
                                and {job.requirements.length - 3} additional requirements
                              </li>
                            )}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-5 border-t border-[#F0F0F0]">
                        <Link
                          href={`/career/${job.id}`}
                          className="btn-pill-primary w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-xs uppercase tracking-wider shadow-sm"
                        >
                          View Details & Apply <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Perks & Culture Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-8 rounded-3xl bg-[#1A3C34] text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#007042]/20 rounded-full blur-2xl pointer-events-none" />
                <div className="relative z-10">
                  <span className="text-[11px] font-700 uppercase tracking-widest text-[#E6A513] block mb-1">
                    Life at Coffeehouse Lab
                  </span>
                  <h3 className="text-xl font-900 text-white mb-6">
                    Why Join Our Team?
                  </h3>
                  <div className="space-y-5">
                    {BENEFITS.map((benefit, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-[#007042] flex items-center justify-center flex-shrink-0 mt-0.5 text-white">
                          <CheckCircle2 size={14} />
                        </div>
                        <div>
                          <h4 className="text-sm font-700 text-white leading-snug">
                            {benefit.title}
                          </h4>
                          <p className="text-xs text-white/75 mt-1 leading-relaxed font-light">
                            {benefit.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Barista Mentorship Card */}
              <div className="p-7 rounded-3xl bg-white border border-[#EDEEEE] shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[#E6A513]/10 text-[#B15B11] flex items-center justify-center mb-4">
                  <Award size={20} />
                </div>
                <h4 className="text-base font-800 text-[#1A3C34] mb-2">
                  Coffee Master Mentorship
                </h4>
                <p className="text-xs text-[#666666] leading-relaxed">
                  Every barista at Coffeehouse Lab works directly with our Q-graded sensory team to develop palate acuity, roast thermodynamics, and water chemistry mastery.
                </p>
              </div>
            </div>

          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
