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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const message = `Hello Coffeehouse Lab Recruitment Team,

I would like to submit my application for the *${formData.position}* position.

Applicant Details:
Full Name: ${formData.name}

Brief Cover Letter:
${formData.coverLetter}

I will attach my CV and supporting portfolio documents directly following this message.`;

    const encodedMessage = encodeURIComponent(message);
    const storePhone = process.env.NEXT_PUBLIC_STORE_WHATSAPP || "6281234567890";
    const whatsappUrl = `https://wa.me/${storePhone}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");

    toast.success("Redirecting to WhatsApp Recruitment Chat");
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F7F7F7" }}>
      {/* ── Compact Editorial Hero Header ── */}
      <section className="relative pt-24 pb-14 md:pt-28 md:pb-16 overflow-hidden bg-[#1A3C34] text-white">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A3C34]/95 via-[#1A3C34]/90 to-[#1A3C34] z-[1] pointer-events-none" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#E6A513_1px,transparent_1px)] [background-size:24px_24px] z-[2] pointer-events-none" />

        <div className="section-container relative z-10 max-w-4xl mx-auto px-4">
          <Link
            href="/career"
            className="inline-flex items-center gap-2 text-white/75 hover:text-white mb-6 text-xs font-700 uppercase tracking-wider transition-colors"
          >
            <ArrowLeft size={16} /> Back to Open Positions
          </Link>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-900 tracking-tight text-white mb-4">
            {career.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1.5 rounded-full text-xs font-700 uppercase tracking-wider flex items-center gap-1.5 bg-white/10 text-white border border-white/10">
              <Clock size={13} className="text-[#E6A513]" /> {career.type}
            </span>
            <span className="px-3.5 py-1.5 rounded-full text-xs font-700 uppercase tracking-wider flex items-center gap-1.5 bg-white/10 text-white border border-white/10">
              <MapPin size={13} className="text-[#E6A513]" /> {career.location}
            </span>
          </div>
        </div>
      </section>

      {/* ── Main Content Section ── */}
      <section className="section-container py-12 md:py-16">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto flex flex-col gap-8">
            {/* Job Details Card */}
            <div className="bg-white p-8 md:p-10 rounded-3xl border border-[#EDEEEE] shadow-sm">
              <div className={`grid grid-cols-1 ${career.imageUrl ? "md:grid-cols-5 gap-8 md:gap-12" : "gap-0"}`}>
                <div className={career.imageUrl ? "md:col-span-3" : ""}>
                  <div className="mb-8">
                    <span className="text-xs font-700 uppercase tracking-widest text-[#007042] block mb-1">
                      Role Overview
                    </span>
                    <h2 className="text-2xl font-900 text-[#1A3C34] tracking-tight mb-4">
                      About the Position
                    </h2>
                    <p className="text-sm sm:text-base text-[#555555] leading-relaxed whitespace-pre-wrap font-normal">
                      {career.description}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs font-700 uppercase tracking-widest text-[#007042] block mb-1">
                      Candidate Profile
                    </span>
                    <h2 className="text-2xl font-900 text-[#1A3C34] tracking-tight mb-4">
                      Requirements and Qualifications
                    </h2>
                    <ul className="flex flex-col gap-3.5">
                      {career.requirements.map((req, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-[#666666] leading-relaxed">
                          <CheckCircle size={18} className="mt-0.5 flex-shrink-0 text-[#007042]" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {career.imageUrl && (
                  <div className="md:col-span-2">
                    <div className="relative w-full h-[300px] md:h-full md:min-h-[380px] rounded-2xl overflow-hidden shadow-sm border border-[#EDEEEE]">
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

            {/* Application Form Card */}
            <div className="bg-white p-8 md:p-10 rounded-3xl border border-[#EDEEEE] shadow-sm">
              <span className="text-xs font-700 uppercase tracking-widest text-[#007042] block mb-1">
                Direct Application
              </span>
              <h3 className="text-2xl font-900 text-[#1A3C34] tracking-tight mb-2">
                Submit Your Application
              </h3>
              <p className="text-sm text-[#666666] mb-8 font-normal">
                Complete your details below to begin the application dialogue with our recruitment team.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label className="block text-xs font-700 uppercase tracking-wider text-[#1A3C34] mb-2">
                    Target Role
                  </label>
                  <input
                    type="text"
                    value={career.title}
                    disabled
                    className="w-full px-4 py-3 rounded-2xl border border-[#EDEEEE] bg-[#F7F7F7] text-[#1A3C34] font-600 text-sm outline-none cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-xs font-700 uppercase tracking-wider text-[#1A3C34] mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full legal name"
                    className="w-full px-4 py-3.5 rounded-2xl border border-[#EDEEEE] outline-none focus:border-[#007042] focus:ring-1 focus:ring-[#007042] transition-all text-sm text-[#1A3C34] placeholder:text-[#A0A0A0]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-700 uppercase tracking-wider text-[#1A3C34] mb-2">
                    Brief Introduction or Cover Letter
                  </label>
                  <textarea
                    name="coverLetter"
                    value={formData.coverLetter}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Share your background, hospitality experience, or sensory coffee journey..."
                    className="w-full px-4 py-3.5 rounded-2xl border border-[#EDEEEE] outline-none focus:border-[#007042] focus:ring-1 focus:ring-[#007042] transition-all text-sm text-[#1A3C34] placeholder:text-[#A0A0A0] resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-700 uppercase tracking-wider text-[#1A3C34] mb-2">
                    Document Submission Process
                  </label>
                  <div className="w-full flex items-start gap-3.5 p-4 border border-[#007042]/20 rounded-2xl bg-[#007042]/5 text-sm text-[#1A3C34]">
                    <MessageCircle className="flex-shrink-0 text-[#007042] mt-0.5" size={20} />
                    <div>
                      <span className="font-700 block mb-1">WhatsApp Fast Track Application</span>
                      <p className="text-xs text-[#555555] leading-relaxed">
                        Submitting this form connects you directly with the Coffeehouse Lab talent coordinator on WhatsApp. Please attach your PDF resume and relevant certifications in the conversation thread.
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 mt-3 flex items-center justify-center gap-2 font-700 text-xs uppercase tracking-wider rounded-full transition-all shadow-md bg-[#25D366] hover:bg-[#20bd5a] text-white disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? "Connecting..." : "Continue to WhatsApp Application"}
                  {!isSubmitting && <Send size={15} />}
                </button>
              </form>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}

