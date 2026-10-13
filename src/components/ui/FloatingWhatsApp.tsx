"use client";

import { useState, useRef, useEffect } from "react";
import { Mail, X, ChevronUp } from "lucide-react";
import { usePathname } from "next/navigation";

// ── Brand Icons ───────────────────────────────────────────────────────────────
const WhatsAppIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const TikTokIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.72a4.85 4.85 0 01-1.01-.03z"/>
  </svg>
);

const QuestionMarkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

// ── Social Item Config ────────────────────────────────────────────────────────
const SOCIAL_ITEMS = [
  {
    key: "whatsapp",
    label: "WhatsApp",
    bg: "#25D366",
    icon: <WhatsAppIcon />,
    href: (phone: string, msg: string) => `https://wa.me/${phone}?text=${msg}`,
  },
  {
    key: "instagram",
    label: "Instagram",
    bg: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
    icon: <InstagramIcon />,
    href: () => "https://www.instagram.com/coffeehouselab",
  },
  {
    key: "tiktok",
    label: "TikTok",
    bg: "#010101",
    icon: <TikTokIcon />,
    href: () => "https://www.tiktok.com/@coffeehouselab",
  },
  {
    key: "email",
    label: "Email",
    bg: "#007042",
    icon: <Mail size={18} />,
    href: () => "mailto:hello@coffeehouselab.com",
  },
];

// ── Shared button style helper ────────────────────────────────────────────────
const sharedBtnStyle: React.CSSProperties = {
  width: "44px",
  height: "44px",
  borderRadius: "50%",
  color: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
  border: "none",
  cursor: "pointer",
  transition: "background 0.25s ease, transform 0.15s ease, box-shadow 0.15s ease",
};

// ── Main Component ────────────────────────────────────────────────────────────
export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Track scroll position to show/hide scroll-to-top button
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hide on admin / branch pages
  if (
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/branch")
  ) {
    return null;
  }

  const isBookPage = pathname?.startsWith("/book");
  const phone = process.env.NEXT_PUBLIC_STORE_WHATSAPP || "6281234567890";
  const message = encodeURIComponent("Halo Coffeehouse Lab! Saya ingin bertanya tentang produk & reservasi meja 😊");

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // On /book page: top-right at same height as FreeNow logo (top: 16px)
  // On public pages: bottom-right
  const wrapperStyle: React.CSSProperties = {
    position: "fixed",
    zIndex: 9999,
    ...(isBookPage
      ? { top: "16px", right: "20px" }
      : { bottom: "20px", right: "20px" }),
  };

  return (
    <>
      {/* Keyframe animations injected once */}
      <style>{`
        @keyframes fn-pop-in {
          0%   { opacity: 0; transform: scale(0.3) rotate(-10deg); }
          60%  { opacity: 1; transform: scale(1.12) rotate(2deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
        @keyframes fn-pop-out {
          0%   { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(0.3); }
        }
        .fn-icon-enter {
          animation: fn-pop-in 0.32s cubic-bezier(.34,1.56,.64,1) forwards;
        }
        .fn-icon-exit {
          animation: fn-pop-out 0.18s ease-in forwards;
        }
        @keyframes fn-fade-up-in {
          0%   { opacity: 0; transform: translateY(10px) scale(0.8); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes fn-fade-up-out {
          0%   { opacity: 1; transform: translateY(0) scale(1); }
          100% { opacity: 0; transform: translateY(10px) scale(0.8); }
        }
        .fn-scroll-enter {
          animation: fn-fade-up-in 0.25s cubic-bezier(.34,1.56,.64,1) forwards;
        }
        .fn-scroll-exit {
          animation: fn-fade-up-out 0.18s ease-in forwards;
        }
        .fn-btn-hover:hover {
          transform: scale(1.1) !important;
          box-shadow: 0 6px 22px rgba(0,0,0,0.38) !important;
        }
        .fn-btn-hover:active {
          transform: scale(0.95) !important;
        }
      `}</style>

      <div ref={menuRef} style={wrapperStyle}>

        {/* ── Social Icons ── */}
        <div
          style={
            isBookPage
              ? {
                  position: "absolute",
                  top: "2px",
                  right: "52px",
                  display: "flex",
                  flexDirection: "row",
                  gap: "10px",
                  alignItems: "center",
                }
              : {
                  position: "absolute",
                  bottom: "54px",
                  right: "2px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  alignItems: "center",
                }
          }
        >
          {SOCIAL_ITEMS.map((item, i) => {
            const delay = isOpen
              ? `${i * 55}ms`
              : `${(SOCIAL_ITEMS.length - 1 - i) * 40}ms`;
            return (
              <a
                key={item.key}
                href={item.href(phone, message)}
                target="_blank"
                rel="noopener noreferrer"
                title={item.label}
                className={`fn-btn-hover ${isOpen ? "fn-icon-enter" : "fn-icon-exit"}`}
                style={{
                  animationDelay: delay,
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: item.bg,
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 14px rgba(0,0,0,0.25)",
                  flexShrink: 0,
                  pointerEvents: isOpen ? "auto" : "none",
                  transition: "transform 0.15s ease, box-shadow 0.15s ease",
                  textDecoration: "none",
                }}
              >
                {item.icon}
              </a>
            );
          })}
        </div>

        {/* ── Scroll-to-Top button (public pages only, above the widget) ── */}
        {!isBookPage && (
          <div
            className={showScrollTop ? "fn-scroll-enter" : "fn-scroll-exit"}
            style={{
              position: "absolute",
              // Closed: sit just above the ? button (44px height + 8px gap + 20px base = 72px)
              // Open: slide above all 4 social icons (4×50px icons starting at 54px + 8px gap = 262px)
              bottom: isOpen ? "262px" : "72px",
              right: "2px",
              transition: "bottom 0.32s cubic-bezier(.34,1.56,.64,1)",
            }}
          >
            <button
              onClick={scrollToTop}
              aria-label="Kembali ke atas"
              title="Kembali ke atas"
              className="fn-btn-hover"
              style={{
                ...sharedBtnStyle,
                background: "rgba(54, 35, 33, 0.85)",
                backdropFilter: "blur(6px)",
                WebkitBackdropFilter: "blur(6px)",
                border: "1.5px solid rgba(200,163,110,0.35)",
              }}
            >
              <ChevronUp size={20} />
            </button>
          </div>
        )}

        {/* ── Main Toggle Button ── */}
        <button
          onClick={toggleMenu}
          aria-label={isOpen ? "Tutup menu kontak" : "Buka menu kontak"}
          className="fn-btn-hover"
          style={{
            ...sharedBtnStyle,
            background: isOpen ? "#1E3932" : "#007042",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Question mark — fades out when open */}
          <span
            style={{
              position: "absolute",
              transition: "opacity 0.2s ease, transform 0.25s ease",
              opacity: isOpen ? 0 : 1,
              transform: isOpen ? "rotate(90deg) scale(0.5)" : "rotate(0deg) scale(1)",
            }}
          >
            <QuestionMarkIcon />
          </span>

          {/* X mark — fades in when open */}
          <span
            style={{
              position: "absolute",
              transition: "opacity 0.2s ease, transform 0.25s ease",
              opacity: isOpen ? 1 : 0,
              transform: isOpen ? "rotate(0deg) scale(1)" : "rotate(-90deg) scale(0.5)",
            }}
          >
            <X size={20} />
          </span>
        </button>
      </div>
    </>
  );
}
