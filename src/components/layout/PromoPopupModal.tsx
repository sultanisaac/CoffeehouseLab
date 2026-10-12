"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import Link from "next/link";
import type { PromoPopupSettings } from "@/lib/redis";

interface Props {
  settings?: PromoPopupSettings;
}

export default function PromoPopupModal({ settings }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Basic checks
    if (!settings || !settings.isActive) return;

    // Check sessionStorage to see if they already closed it this session
    const hasClosedThisSession = sessionStorage.getItem("promo_popup_closed");
    if (hasClosedThisSession) {
      return;
    }

    // Add a small delay so it doesn't pop up instantly, making it feel more natural
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, [settings]);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem("promo_popup_closed", "true");
  };

  if (!isOpen || !settings) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-300 relative">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors backdrop-blur-md"
        >
          <X size={20} />
        </button>

        {settings.imageUrl && (
          <div className="w-full relative bg-gray-50 flex justify-center items-center overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={settings.imageUrl} 
              alt={settings.title}
              className="w-full h-auto max-h-[50vh] object-contain"
            />
          </div>
        )}

        <div className="p-5 sm:p-6 text-center flex flex-col gap-2">
          {settings.title && (
            <h2 className="text-2xl font-800 text-[#362321] leading-tight mt-1">
              {settings.title}
            </h2>
          )}
          
          {settings.description && (
            <p className="text-[#5a3b38] text-sm leading-relaxed mb-1">
              {settings.description}
            </p>
          )}
          
          <div className="mt-2">
            {/^https?:\/\//i.test(settings.buttonUrl?.trim() || "") ? (
              <a 
                href={settings.buttonUrl?.trim()} 
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleClose}
                className="btn-primary w-full justify-center py-3 text-base shadow-lg shadow-red-900/20"
              >
                {settings.buttonText || "Pesan Sekarang"}
              </a>
            ) : (
              <Link 
                href={settings.buttonUrl?.trim() || "/book"} 
                onClick={handleClose}
                className="btn-primary w-full justify-center py-3 text-base shadow-lg shadow-red-900/20"
              >
                {settings.buttonText || "Pesan Sekarang"}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
