import Link from "next/link";
import Image from "next/image";
import { MessageCircle, MapPin, Clock, Phone, Mail } from "lucide-react";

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
  { href: "/book", label: "Menu" },
  { href: "/branches", label: "Cabang" },
  { href: "/about", label: "Tentang Kami" },
  { href: "/contact", label: "Kontak" },
  { href: "/faq", label: "FAQ" },
  { href: "/career", label: "Karir" },
  { href: "/partnership", label: "Kemitraan" },
];

export default function Footer() {
  const waNumber = process.env.NEXT_PUBLIC_STORE_WHATSAPP || "628553215888";

  return (
    <footer
      id="main-footer"
      style={{
        background: "#362321",
        color: "rgba(255,255,255,0.85)",
      }}
    >
      <div className="section-container pt-20 pb-16 md:pt-28 md:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl overflow-hidden relative shadow-md">
                <Image src="/Logo/freenow.jpeg" alt="FreeNow Bakery Logo" fill className="object-cover" />
              </div>
              <div>
                <div className="font-700 text-white text-lg leading-tight">
                  FreeNow
                </div>
                <div className="text-sm" style={{ color: "#C8A36E" }}>
                  Bakery & Ice Cream
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-5" style={{ color: "rgba(255,255,255,0.65)" }}>
              Ice Cream · Tea · Coffee · Bakery<br />
              #ToppingLebihBanyak 🍦
              <br />
              <span className="text-xs mt-2 block" style={{ color: "rgba(255,255,255,0.4)" }}>
                Made with ❤️ in Makassar
              </span>
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/freenowofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                style={{ background: "rgba(200,163,110,0.15)" }}
                aria-label="Instagram FreeNow"
                id="footer-instagram-link"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                style={{ background: "rgba(200,163,110,0.15)" }}
                aria-label="WhatsApp FreeNow"
                id="footer-whatsapp-link"
              >
                <MessageCircle size={18} style={{ color: "#C8A36E" }} />
              </a>
              <a
                href="https://www.tiktok.com/@official.freenow"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                style={{ background: "rgba(200,163,110,0.15)" }}
                aria-label="TikTok FreeNow"
                id="footer-tiktok-link"
              >
                <TiktokIcon size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3
              className="font-600 text-sm uppercase tracking-wider mb-6"
              style={{ color: "#C8A36E" }}
            >
              Halaman
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm transition-colors hover:text-white"
                  style={{ color: "rgba(255,255,255,0.65)" }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="font-600 text-sm uppercase tracking-wider mb-6"
              style={{ color: "#C8A36E" }}
            >
              Info Toko
            </h3>
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <MapPin size={16} style={{ color: "#C8A36E", flexShrink: 0, marginTop: "2px" }} />
                <a 
                  href="https://www.google.com/maps/place/FreeNow+Bakery/@-5.126273,119.4265403,17z/data=!3m1!4b1!4m6!3m5!1s0x2dbefd0000bd8501:0xb3d219cdb807ac1e!8m2!3d-5.126273!4d119.4291206!16s%2Fg%2F11ms089gjs?entry=ttu&g_ep=EgoyMDI2MDkwMS4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors hover:text-white" 
                  style={{ color: "rgba(255,255,255,0.65)" }}
                >
                  Jl. Sunu Komp. Unhas No. 154, Makassar,<br />
                  Sulawesi Selatan, Indonesia
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={16} style={{ color: "#C8A36E", flexShrink: 0 }} />
                <span className="text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
                  Setiap hari, 07.00 sampai 23.00 WITA
                </span>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle size={16} style={{ color: "#C8A36E", flexShrink: 0 }} />
                <a
                  href={`https://wa.me/${waNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors hover:text-white"
                  style={{ color: "rgba(255,255,255,0.65)" }}
                >
                  +{waNumber}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} style={{ color: "#C8A36E", flexShrink: 0 }} />
                <a
                  href="mailto:officialfreenow@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors hover:text-white"
                  style={{ color: "rgba(255,255,255,0.65)" }}
                >
                  officialfreenow@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-3 mt-16 pt-8"
          style={{ borderTop: "1px solid rgba(200,163,110,0.15)" }}
        >
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
            © {new Date().getFullYear()} FreeNow Bakery & Ice Cream. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="text-xs transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.4)" }}>
              Syarat Ketentuan
            </Link>
            <Link href="/privacy" className="text-xs transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.4)" }}>
              Kebijakan Privasi
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
