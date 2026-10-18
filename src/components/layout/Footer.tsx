import Link from "next/link";
import Image from "next/image";
import { MessageCircle, MapPin, Clock, Mail } from "lucide-react";

function TiktokIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
    </svg>
  );
}

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const footerLinks = [
  { href: "/book", label: "Digital Menu" },
  { href: "/branches", label: "Locations & Sanctuary" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact Us" },
  { href: "/faq", label: "Coffee FAQ" },
  { href: "/career", label: "Careers" },
];

export default function Footer() {
  const waNumber = process.env.NEXT_PUBLIC_STORE_WHATSAPP || "6281234567890";

  return (
    <footer
      id="main-footer"
      className="border-b-[8px] border-[#382F2D]"
      style={{
        background: "#1E3932",
        color: "rgba(255,255,255,0.9)",
      }}
    >
      <div className="section-container pt-18 pb-14 md:pt-24 md:pb-18">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden relative shadow-md border border-white/20 flex-shrink-0 bg-white">
                <Image
                  src="/Logo/CoffehouseLab.jpg"
                  alt="Coffeehouse Lab Logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <div className="font-800 text-white text-xl leading-tight font-sans">
                  Coffeehouse<span style={{ color: "#5CA61F" }}>Lab</span>
                </div>
                <div className="text-xs uppercase tracking-wider" style={{ color: "#D2A049" }}>
                  Roastery & Artisanal Sanctuary
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.72)" }}>
              Specialty Coffee · Pour Over · Espresso Lab · Artisanal Pastry<br />
              <strong className="text-white font-600">Crafted with Precision. Roasted with Passion.</strong>
              <br />
              <span className="text-xs mt-2 block" style={{ color: "rgba(255,255,255,0.45)" }}>
                Third Place Coffee Sanctuary in Central Jakarta
              </span>
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/coffeehouselab"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:bg-[#007042]"
                style={{ background: "rgba(255,255,255,0.1)", color: "#FFFFFF" }}
                aria-label="Instagram Coffeehouse Lab"
                id="footer-instagram-link"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href={`https://wa.me/${waNumber}?text=${encodeURIComponent("Hello Coffeehouse Lab! I would like to inquire about coffee beans & table reservations 😊")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:bg-[#007042]"
                style={{ background: "rgba(255,255,255,0.1)", color: "#D2A049" }}
                aria-label="WhatsApp Coffeehouse Lab"
                id="footer-whatsapp-link"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href="https://www.tiktok.com/@coffeehouselab"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:bg-[#007042]"
                style={{ background: "rgba(255,255,255,0.1)", color: "#FFFFFF" }}
                aria-label="TikTok Coffeehouse Lab"
                id="footer-tiktok-link"
              >
                <TiktokIcon size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3
              className="font-700 text-xs uppercase tracking-widest mb-6"
              style={{ color: "#D2A049" }}
            >
              Navigation
            </h3>
            <div className="grid grid-cols-2 gap-3.5">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm transition-colors hover:text-white"
                  style={{ color: "rgba(255,255,255,0.72)" }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact & Sanctuary */}
          <div>
            <h3
              className="font-700 text-xs uppercase tracking-widest mb-6"
              style={{ color: "#D2A049" }}
            >
              Roastery & Sanctuary
            </h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin size={17} style={{ color: "#5CA61F", flexShrink: 0, marginTop: "2px" }} />
                <a 
                  href="https://maps.google.com/?q=Jl.+Cikini+Raya+No.+45+Menteng+Jakarta+Pusat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors hover:text-white leading-relaxed" 
                  style={{ color: "rgba(255,255,255,0.72)" }}
                >
                  Jl. Cikini Raya No. 45, Menteng, Central Jakarta,<br />
                  DKI Jakarta 10330, Indonesia
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={17} style={{ color: "#5CA61F", flexShrink: 0 }} />
                <span className="text-sm" style={{ color: "rgba(255,255,255,0.72)" }}>
                  Open Daily, 07:00 – 23:00 WIB
                </span>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle size={17} style={{ color: "#5CA61F", flexShrink: 0 }} />
                <a
                  href={`https://wa.me/${waNumber}?text=${encodeURIComponent("Hello Coffeehouse Lab! I would like to inquire about coffee beans & table reservations 😊")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors hover:text-white"
                  style={{ color: "rgba(255,255,255,0.72)" }}
                >
                  +{waNumber} (Concierge)
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={17} style={{ color: "#5CA61F", flexShrink: 0 }} />
                <a
                  href="mailto:hello@coffeehouselab.com"
                  className="text-sm transition-colors hover:text-white"
                  style={{ color: "rgba(255,255,255,0.72)" }}
                >
                  hello@coffeehouselab.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Prototype Disclaimer Banner */}
        <div 
          className="mt-12 p-4 rounded-2xl text-xs leading-relaxed flex items-start gap-3 backdrop-blur-sm"
          style={{ background: "rgba(255, 255, 255, 0.05)", border: "1px solid rgba(210, 160, 73, 0.25)" }}
        >
          <span className="text-base leading-none shrink-0 mt-0.5">🧪</span>
          <p style={{ color: "rgba(255, 255, 255, 0.72)" }}>
            <strong className="text-[#D2A049] font-bold">Prototype Notice:</strong> This website is an interactive concept prototype developed for demonstration and portfolio purposes. Online ordering, checkout flows, and payment systems are simulated and do not process actual monetary transactions or fulfill physical deliveries.
          </p>
        </div>

        {/* Bottom Bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-3 mt-10 pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}
        >
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
            © {new Date().getFullYear()} Coffeehouse Lab. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="text-xs transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.5)" }}>
              Terms of Service
            </Link>
            <span style={{ color: "rgba(255,255,255,0.2)" }}>|</span>
            <Link href="/privacy" className="text-xs transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.5)" }}>
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
