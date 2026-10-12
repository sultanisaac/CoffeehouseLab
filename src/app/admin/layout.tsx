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
    { name: "Pendapatan", href: "/admin/pendapatan", icon: TrendingUp },
    { name: "Menu", href: "/admin/menu", icon: Package },
    { name: "Website", href: "/admin/website", icon: Globe },
    { name: "Pengaturan", href: "/admin/settings", icon: Settings },
  ];

  const BRANCH_LINKS = branches.map(b => ({
    name: b.name,
    href: `/admin/cabang/${b.slug || b.id}`,
    id: b.id,
    slug: b.slug,
  }));

  return (
    <div className="h-screen bg-[#F5F7FB] flex flex-col md:flex-row font-sans overflow-hidden">
      {/* Mobile Header */}
      <div className="md:hidden bg-white p-4 flex items-center justify-between border-b border-gray-100 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg overflow-hidden relative shadow-sm shrink-0">
            <Image src="/Logo/freenow.jpeg" alt="FreeNow Logo" fill className="object-cover" />
          </div>
          <h1 className="font-700 text-lg text-[#362321]">Admin Panel</h1>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-full md:w-64 bg-white border-r border-gray-100 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="p-6 flex items-center justify-between border-b border-gray-100 md:border-0">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden relative shadow-md shrink-0">
              <Image src="/Logo/freenow.jpeg" alt="FreeNow Logo" fill className="object-cover" />
            </div>
            <div>
              <h1 className="text-lg font-800 text-[#362321] tracking-tight leading-tight">FreeNow<span className="text-[#C8A36E]">.</span></h1>
              <p className="text-[10px] font-600 text-gray-400 uppercase tracking-wider">Admin Panel</p>
            </div>
          </Link>
          <button 
            className="md:hidden p-2 rounded-full hover:bg-gray-100 transition-all" 
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X size={24} className="text-[#362321]" />
          </button>
        </div>

        <nav className="p-4 space-y-1 mt-4 md:mt-0 overflow-y-auto" style={{ maxHeight: "calc(100vh - 180px)" }}>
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
                    ? "bg-[#F8F3E8] text-[#C8A36E]"
                    : "text-[#5a3b38] hover:bg-gray-50"
                }`}
              >
                <Icon size={18} />
                {link.name}
              </Link>
            );
          })}

          <div className="pt-4 pb-2 px-4 flex items-center justify-between">
            <Link
              href="/admin/cabang"
              className="text-xs font-700 text-gray-400 hover:text-[#C8A36E] uppercase tracking-wider flex items-center gap-2 transition-colors"
            >
              <Store size={14} /> Cabang
            </Link>
            <Link
              href="/admin/cabang"
              className="p-1 rounded-md text-gray-400 hover:text-[#C8A36E] hover:bg-[#F8F3E8] transition-colors"
              title="Kelola Semua Cabang"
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
                    ? "bg-[#F8F3E8] text-[#C8A36E]"
                    : "text-[#5a3b38] hover:bg-gray-50"
                }`}
              >
                <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-[#C8A36E]' : 'bg-gray-300'}`} />
                {link.name}
              </Link>
            );
          })}

          <Link
            href="/admin/cabang"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-2 px-4 py-2 ml-4 mt-1 rounded-xl font-600 text-xs text-[#C8A36E] hover:bg-[#F8F3E8] transition-all border border-dashed border-[#C8A36E]/40"
          >
            <Plus size={13} />
            <span>Tambah Cabang Baru</span>
          </Link>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100 bg-white">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl font-600 text-sm text-white transition-all hover:opacity-90"
            style={{ background: "#A60A0C" }}
          >
            <Globe size={18} />
            Ke Website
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
          <h2 className="font-600 text-[#362321]">
            {NAV_LINKS.find((l) => l.href === pathname)?.name || "Dashboard"}
          </h2>
          <div className="flex items-center gap-4">
            {/* Header actions can go here */}
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#F5F7FB]">
          {children}
        </main>
      </div>
    </div>
  );
}
