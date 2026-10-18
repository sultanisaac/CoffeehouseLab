"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Bell, LayoutDashboard, Package, ShoppingCart, Globe, Menu, X, Store, Settings, TrendingUp, Plus } from "lucide-react";
import type { BranchConfig } from "@/lib/branches";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isMounted, setIsMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [branches, setBranches] = useState<BranchConfig[]>([]);
  const pathname = usePathname();

  useEffect(() => {
    setIsMounted(true);
    fetch("/api/settings/branches")
      .then(res => res.json())
      .then(data => setBranches(data))
      .catch(err => console.error("Failed to load branches", err));
  }, []);

  if (!isMounted) return null;

  const NAV_LINKS = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Revenue", href: "/admin/pendapatan", icon: TrendingUp },
    { name: "Menu", href: "/admin/menu", icon: Package },
    { name: "Website", href: "/admin/website", icon: Globe },
    { name: "Settings", href: "/admin/settings", icon: Settings },
  ];

  const BRANCH_LINKS = branches.map(b => ({
    name: b.name,
    href: `/admin/cabang/${b.slug || b.id}`,
    id: b.id,
    slug: b.slug,
  }));

  return (
    <div className="h-screen bg-[#F7F7F7] flex flex-col font-sans overflow-hidden">
      {/* Signature 10px Coffeehouse Lab Top Accent Bar */}
      <div className="h-2 w-full bg-[#007042] shrink-0" />

      <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
        {/* Mobile Header */}
        <div className="md:hidden bg-white p-4 flex items-center justify-between border-b border-gray-100 z-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full overflow-hidden relative shadow-sm shrink-0 border border-[#007042]/20">
              <Image src="/Logo/CoffehouseLab.jpg" alt="Coffeehouse Lab Logo" fill className="object-cover" />
            </div>
            <h1 className="font-800 text-base text-[#1E3932] tracking-tight">
              Coffeehouse<span className="text-[#007042]">Lab</span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-700 px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 border border-amber-500/20">
              Prototype
            </span>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle Navigation">
              {isMobileMenuOpen ? <X size={24} className="text-[#1E3932]" /> : <Menu size={24} className="text-[#1E3932]" />}
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <div className={`fixed inset-y-0 left-0 z-50 w-full md:w-64 bg-white border-r border-gray-100 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="p-6 flex items-center justify-between border-b border-gray-100 md:border-0">
            <Link href="/admin" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden relative shadow-md shrink-0 border border-[#007042]/20">
                <Image src="/Logo/CoffehouseLab.jpg" alt="Coffeehouse Lab Logo" fill className="object-cover" />
              </div>
              <div>
                <h1 className="text-lg font-800 text-[#1E3932] tracking-tight leading-tight">
                  Coffeehouse<span className="text-[#007042]">Lab</span>
                </h1>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <p className="text-[10px] font-700 text-gray-400 uppercase tracking-wider">Concierge Admin</p>
                  <span className="text-[9px] font-700 px-1.5 py-0.5 bg-amber-100 text-amber-800 rounded">DEMO</span>
                </div>
              </div>
            </Link>
            <button 
              className="md:hidden p-2 rounded-full hover:bg-gray-100 transition-all" 
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={24} className="text-[#1E3932]" />
            </button>
          </div>

          <nav className="p-4 space-y-1 mt-4 md:mt-0 overflow-y-auto" style={{ maxHeight: "calc(100vh - 200px)" }}>
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href || (pathname !== "/admin" && link.href !== "/admin" && pathname?.startsWith(link.href) && !pathname.startsWith('/admin/cabang'));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-600 text-sm transition-all ${
                    isActive
                      ? "bg-[#007042]/10 text-[#007042] font-700"
                      : "text-[#3D3935] hover:bg-gray-50 hover:text-[#007042]"
                  }`}
                >
                  <Icon size={18} />
                  {link.name}
                </Link>
              );
            })}

            <div className="pt-5 pb-2 px-4 flex items-center justify-between">
              <Link
                href="/admin/cabang"
                className="text-xs font-700 text-gray-400 hover:text-[#007042] uppercase tracking-wider flex items-center gap-2 transition-colors"
              >
                <Store size={14} /> Branches
              </Link>
              <Link
                href="/admin/cabang"
                className="p-1 rounded-md text-gray-400 hover:text-[#007042] hover:bg-[#007042]/10 transition-colors"
                title="Manage All Branches"
              >
                <Plus size={14} />
              </Link>
            </div>
            
            {BRANCH_LINKS.map((link) => {
              const isActive = pathname === link.href || pathname === `/admin/cabang/${link.id}` || (!!link.slug && pathname === `/admin/cabang/${link.slug}`);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-2.5 ml-4 rounded-xl font-600 text-sm transition-all ${
                    isActive
                      ? "bg-[#007042]/10 text-[#007042] font-700"
                      : "text-[#3D3935] hover:bg-gray-50 hover:text-[#007042]"
                  }`}
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-[#007042]' : 'bg-gray-300'}`} />
                  {link.name}
                </Link>
              );
            })}

            <Link
              href="/admin/cabang"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 px-4 py-2 ml-4 mt-1 rounded-xl font-600 text-xs text-[#007042] hover:bg-[#007042]/10 transition-all border border-dashed border-[#007042]/40"
            >
              <Plus size={13} />
              <span>Add New Branch</span>
            </Link>
          </nav>

          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100 bg-white">
            <Link
              href="/"
              className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-full font-600 text-sm text-white transition-all shadow-sm hover:shadow-md active:scale-98"
              style={{ background: "#007042" }}
            >
              <Globe size={18} />
              View Live Sanctuary
            </Link>
          </div>
        </div>

        {/* Overlay for mobile sidebar */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/20 z-30 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden h-full">
          {/* Desktop Header */}
          <header className="hidden md:flex bg-white h-16 items-center justify-between px-8 border-b border-gray-100 z-10 shrink-0">
            <h2 className="font-700 text-[#1E3932] text-lg">
              {NAV_LINKS.find((l) => l.href === pathname)?.name || "Dashboard"}
            </h2>
            <div className="flex items-center gap-3">
              <span className="text-xs font-700 px-3 py-1 rounded-full bg-amber-500/10 text-amber-700 border border-amber-500/20 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                Prototype Sandbox
              </span>
              <span className="text-xs font-600 px-3 py-1 rounded-full bg-[#007042]/10 text-[#007042]">
                Concierge Live
              </span>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#F7F7F7]">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
