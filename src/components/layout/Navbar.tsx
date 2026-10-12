"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ShoppingBag, Menu, X, Utensils } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import CartDrawer from "@/components/cart/CartDrawer";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/branches", label: "Cabang" },
  { href: "/about", label: "Tentang Kami" },
  { href: "/faq", label: "FAQ" },
  { href: "/career", label: "Karir" },
  { href: "/partnership", label: "Kemitraan" },
  { href: "/contact", label: "Kontak" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();
  const { totalItems, openCart } = useCart();

  // Transparent on hero pages, solid otherwise
  const isTransparentPage = pathname === "/";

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
            ? "rgba(255, 255, 250, 0.96)"
            : "transparent",
          backdropFilter: isSolid ? "blur(16px)" : "none",
          borderBottom: isSolid
            ? "1px solid rgba(200, 163, 110, 0.2)"
            : "none",
          boxShadow: isSolid
            ? "0 2px 20px rgba(54, 35, 33, 0.06)"
            : "none",
        }}
      >
        <div className="section-container">
          <nav
            className="flex items-center justify-between h-18"
            style={{ height: "72px" }}
          >
            {/* Logo */}
            <Link
              href="/"
              id="navbar-logo"
              className="flex items-center gap-2 transition-opacity hover:opacity-80"
            >
              <div className="w-10 h-10 rounded-xl overflow-hidden relative shadow-md">
                <Image src="/Logo/freenow.jpeg" alt="FreeNow Bakery Logo" fill className="object-cover" />
              </div>
              <div>
                <div
                  className="font-700 text-base leading-tight"
                  style={{ color: isSolid ? "#362321" : "white" }}
                >
                  FreeNow
                </div>
                <div
                  className="text-xs leading-tight"
                  style={{ color: isSolid ? "#C8A36E" : "rgba(255,255,255,0.8)" }}
                >
                  Bakery & Ice Cream
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm font-500 transition-colors relative group"
                    style={{
                      color: isActive
                        ? isSolid ? "#A60A0C" : "white"
                        : isSolid ? "#362321" : "white",
                    }}
                  >
                    {link.label}
                    <span
                      className="absolute -bottom-1 left-0 h-0.5 rounded-full transition-all duration-200"
                      style={{
                        background: "#C8A36E",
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
                  className="relative p-2 rounded-xl transition-colors"
                  style={{ color: isSolid ? "#362321" : "white" }}
                  aria-label={`Keranjang (${totalItems} item)`}
                >
                  <ShoppingBag size={22} />
                  {totalItems > 0 && (
                     <span
                      className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs font-700 flex items-center justify-center"
                      style={{ background: "#A60A0C", color: "white" }}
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
                  className="btn-primary text-sm px-5 py-2.5 flex items-center gap-2"
                >
                  <Utensils size={16} />
                  Lihat Menu
                </Link>
              </div>

              {/* Mobile Menu Toggle */}
              <button
                id="mobile-menu-btn"
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="lg:hidden p-2 rounded-xl transition-colors"
                style={{ color: isSolid ? "#362321" : "white" }}
                aria-label="Buka menu"
              >
                {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </nav>

          {/* Mobile Menu */}
          {isMobileOpen && (
            <div
              className="lg:hidden py-6 h-[calc(100vh-72px)] flex flex-col overflow-y-auto"
              style={{ borderTop: "1px solid rgba(200, 163, 110, 0.2)" }}
            >
              <div className="flex flex-col h-full flex-grow">
                {/* Centered Links */}
                <div className="flex flex-col gap-6 flex-grow items-center justify-center pb-12">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="px-8 py-3 rounded-xl text-2xl font-600 transition-colors text-center"
                        style={{
                          color: isActive ? "#A60A0C" : "#362321",
                          background: isActive
                            ? "rgba(166, 10, 12, 0.06)"
                            : "transparent",
                        }}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </div>
                
                {/* Bottom Anchor CTA */}
                <div className="mt-auto pb-8 px-2 w-full">
                  <Link
                    href="/book"
                    className="btn-primary w-full text-base py-4 flex items-center justify-center gap-2"
                    id="mobile-cta-btn"
                  >
                    <Utensils size={16} />
                    Lihat Menu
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
