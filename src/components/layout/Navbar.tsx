"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ShoppingBag, Menu, X, Coffee } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import CartDrawer from "@/components/cart/CartDrawer";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/branches", label: "Locations" },
  { href: "/about", label: "Our Story" },
  { href: "/faq", label: "FAQ" },
  { href: "/career", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [showNotice, setShowNotice] = useState(true);
  const pathname = usePathname();
  const { totalItems, openCart } = useCart();

  // Transparent on hero pages, solid otherwise
  const isTransparentPage = pathname === "/";

  useEffect(() => {
    try {
      if (sessionStorage.getItem("dismissed_prototype_notice") === "true") {
        setShowNotice(false);
      }
    } catch {}
  }, []);

  const handleDismiss = () => {
    setShowNotice(false);
    try {
      sessionStorage.setItem("dismissed_prototype_notice", "true");
    } catch {}
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  const isSolid = !isTransparentPage || isScrolled || isMobileOpen;

  return (
    <>
      <header
        id="main-navbar"
        className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
        style={{
          background: isSolid
            ? "rgba(255, 255, 255, 0.98)"
            : "transparent",
          backdropFilter: isSolid ? "blur(16px)" : "none",
          borderBottom: isSolid
            ? "1px solid #EDEEEE"
            : "none",
          boxShadow: isSolid
            ? "0 2px 20px rgba(0, 0, 0, 0.05)"
            : "none",
        }}
      >
        {/* Prototype Announcement Banner */}
        {showNotice && (
          <div className="bg-[#1E3932] text-white text-[11px] sm:text-xs py-1.5 px-4 border-b border-[#D2A049]/30 flex items-center justify-between shadow-sm">
            <div className="flex-1 flex items-center justify-center gap-2 text-center flex-wrap">
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-[#D2A049] text-[#1E3932] uppercase tracking-wider">
                🧪 Prototype Demo
              </span>
              <span className="opacity-90 font-medium text-amber-100">
                This website is an interactive prototype for showcase purposes. Orders and payments are simulated.
              </span>
            </div>
            <button
              onClick={handleDismiss}
              className="p-1 hover:bg-white/10 rounded-full text-white/70 hover:text-white transition-colors shrink-0 ml-2"
              title="Dismiss notice"
              aria-label="Dismiss notice"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {/* Top 10px Siren Green Accent Bar */}
        <div className="top-accent-bar" />

        <div className="section-container">
          <nav
            className="flex items-center justify-between h-18"
            style={{ height: "72px" }}
          >
            {/* Logo */}
            <Link
              href="/"
              id="navbar-logo"
              className="flex items-center gap-2.5 transition-opacity hover:opacity-85"
            >
              <div className="w-10 h-10 rounded-full overflow-hidden relative shadow-md border border-white/20 flex-shrink-0 bg-white">
                <Image
                  src="/Logo/CoffehouseLab.jpg"
                  alt="Coffeehouse Lab Logo"
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <div>
                <div
                  className="font-800 text-[17px] leading-tight tracking-tight font-sans"
                  style={{ color: isSolid ? "#1E3932" : "white" }}
                >
                  Coffeehouse<span style={{ color: "#007042" }}>Lab</span>
                </div>
                <div
                  className="text-[10px] uppercase tracking-wider font-600 leading-tight"
                  style={{ color: isSolid ? "#8D644B" : "rgba(255,255,255,0.85)" }}
                >
                  Roastery & Sanctuary
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-[13px] uppercase font-700 tracking-wider transition-colors relative group py-1"
                    style={{
                      color: isActive
                        ? isSolid ? "#007042" : "#E7F1BF"
                        : isSolid ? "#3D3935" : "white",
                    }}
                  >
                    {link.label}
                    <span
                      className="absolute -bottom-1 left-0 h-0.5 rounded-full transition-all duration-200"
                      style={{
                        background: "#007042",
                        width: isActive ? "100%" : "0%",
                      }}
                    />
                  </Link>
                );
              })}
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-3">
              {/* Cart Button */}
              {pathname === "/book" && (
                <button
                  id="cart-btn"
                  onClick={openCart}
                  className="relative p-2 rounded-full transition-colors hover:bg-black/5"
                  style={{ color: isSolid ? "#1E3932" : "white" }}
                  aria-label={`Cart (${totalItems} items)`}
                >
                  <ShoppingBag size={22} />
                  {totalItems > 0 && (
                     <span
                      className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs font-700 flex items-center justify-center"
                      style={{ background: "#007042", color: "white" }}
                    >
                      {totalItems > 9 ? "9+" : totalItems}
                    </span>
                  )}
                </button>
              )}

              {/* CTA Button */}
              <div className="hidden lg:block">
                <Link
                  href="/book"
                  id="navbar-cta-btn"
                  className="btn-primary text-xs tracking-wider uppercase px-5 py-2.5 flex items-center gap-2"
                >
                  <Coffee size={15} />
                  Coffee Menu
                </Link>
              </div>

              {/* Mobile Menu Toggle */}
              <button
                id="mobile-menu-btn"
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="lg:hidden p-2 rounded-xl transition-colors"
                style={{ color: isSolid ? "#1E3932" : "white" }}
                aria-label="Open menu"
              >
                {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </nav>

          {/* Mobile Menu */}
          {isMobileOpen && (
            <div
              className="lg:hidden py-6 h-[calc(100vh-82px)] flex flex-col overflow-y-auto bg-white"
              style={{ borderTop: "1px solid #EDEEEE" }}
            >
              <div className="flex flex-col h-full flex-grow">
                {/* Centered Links */}
                <div className="flex flex-col gap-4 flex-grow items-center justify-center pb-8">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="px-8 py-3 rounded-full text-xl font-700 transition-colors text-center uppercase tracking-wide"
                        style={{
                          color: isActive ? "#007042" : "#3D3935",
                          background: isActive
                            ? "rgba(0, 112, 66, 0.08)"
                            : "transparent",
                        }}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </div>
                
                {/* Bottom Anchor CTA */}
                <div className="mt-auto pb-8 px-4 w-full">
                  <Link
                    href="/book"
                    className="btn-primary w-full text-sm uppercase tracking-wider py-4 flex items-center justify-center gap-2"
                    id="mobile-cta-btn"
                  >
                    <Coffee size={16} />
                    Explore Coffee Menu
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Cart Drawer rendered here to be outside the sticky header */}
      <CartDrawer />
    </>
  );
}
