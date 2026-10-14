"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQ_DATA } from "@/lib/faqData";

export default function FAQClient() {
  const [openId, setOpenId] = useState<string | null>("roast-spectrum");

  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {FAQ_DATA.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div
            key={faq.id}
            className="rounded-2xl overflow-hidden bg-white border border-[#EDEEEE] shadow-sm hover:border-[#007042]/30 transition-all duration-200"
          >
            <button
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="w-full flex items-center justify-between p-5 text-left focus:outline-none group"
              aria-expanded={isOpen}
            >
              <span className="font-700 text-sm sm:text-base text-[#1A3C34] pr-4 group-hover:text-[#007042] transition-colors leading-snug">
                {faq.q}
              </span>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                  isOpen ? "bg-[#007042] text-white rotate-180" : "bg-[#F7F7F7] text-[#1A3C34]"
                }`}
              >
                <ChevronDown size={16} />
              </div>
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 pt-1 text-sm text-[#555555] leading-relaxed border-t border-[#F7F7F7] font-normal">
                    {faq.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
