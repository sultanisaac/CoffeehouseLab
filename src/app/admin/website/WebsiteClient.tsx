"use client";

import { useState } from "react";
import type { BranchConfig } from "@/lib/branches";
import type { GlobalSettings, Career, Testimonial, EventPromoItem } from "@/lib/redis";
import CareerSettings from "./CareerSettings";
import EventPromoSettings from "./EventPromoSettings";
import PromoPopupSettingsForm from "./PromoPopupSettings";
import TestimonialSettings from "./TestimonialSettings";
import InstagramSettingsForm from "./InstagramSettingsForm";

interface Props {
  initialGlobalSettings?: GlobalSettings;
  initialCareers?: Career[];
  initialTestimonials?: Testimonial[];
  initialEventPromos?: EventPromoItem[];
  adminId: string;
}

type Tab = "karir" | "eventPromo" | "promo" | "testimoni" | "instagram" | "akun";

const TABS: { id: Tab; label: string }[] = [
  { id: "karir", label: "Posisi Karir" },
  { id: "eventPromo", label: "Event & Promo" },
  { id: "promo", label: "Pop-up Promo" },
  { id: "testimoni", label: "Testimoni" },
  { id: "instagram", label: "Instagram Feed" },
];

export default function WebsiteClient({
  initialGlobalSettings,
  initialCareers = [],
  initialTestimonials = [],
  initialEventPromos = [],
  adminId,
}: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("karir");
  const globalSettings = initialGlobalSettings || {};

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-800 text-[#362321]">Website</h1>
        <p className="text-sm text-gray-500 mt-1">Kelola konten website publik dan akun login cabang.</p>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-6 border-b border-gray-100 mb-8 overflow-x-auto whitespace-nowrap">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            id={`website-tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-3 text-sm font-700 transition-colors border-b-2 ${
              activeTab === tab.id
                ? "border-[#C8A36E] text-[#362321]"
                : "border-transparent text-gray-400 hover:text-gray-600"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "karir" && (
        <div className="animate-in fade-in duration-300">
          <CareerSettings initialCareers={initialCareers} />
        </div>
      )}

      {activeTab === "eventPromo" && (
        <div className="animate-in fade-in duration-300">
          <EventPromoSettings initialEventPromos={initialEventPromos} />
        </div>
      )}

      {activeTab === "promo" && (
        <div className="animate-in fade-in duration-300">
          <PromoPopupSettingsForm initialSettings={globalSettings} />
        </div>
      )}

      {activeTab === "testimoni" && (
        <div className="animate-in fade-in duration-300">
          <TestimonialSettings initialTestimonials={initialTestimonials} />
        </div>
      )}

      {activeTab === "instagram" && (
        <div className="animate-in fade-in duration-300">
          <InstagramSettingsForm />
        </div>
      )}
    </div>
  );
}
