"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator, LayoutDashboard, Menu, X, Bell, TrendingUp, LogOut } from "lucide-react";
import { useBranchContext } from "./BranchContext";
import { logoutAction } from "@/app/login/actions";

export default function BranchSidebar({ children }: { children: React.ReactNode }) {
  const { branch, hasNewOnlineOrder, setHasNewOnlineOrder } = useBranchContext();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  const isDashboard = pathname?.includes("/dashboard");
  const isPendapatan = pathname?.includes("/pendapatan");
  const activeTab = isDashboard ? "dashboard" : isPendapatan ? "pendapatan" : "kasir";

  const primaryColor = branch.color || "#007042";

  return (
    <div className="h-screen flex flex-col font-sans overflow-hidden bg-[#F7F7F7]">
      {/* 10px Coffeehouse Lab Top Accent Bar */}
      <div className="h-2 w-full bg-[#007042] shrink-0" />

      <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
        {/* Mobile Header */}
        <div className="md:hidden bg-white p-4 flex items-center justify-between border-b border-gray-100 z-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full overflow-hidden relative shadow-sm shrink-0 border border-[#007042]/20">
              <Image src="/Logo/CoffehouseLab.jpg" alt="Coffeehouse Lab Logo" fill className="object-cover" />
            </div>
            <div>
              <h1 className="font-800 text-sm text-[#1E3932] leading-tight">{branch.name}</h1>
              <div className="flex items-center gap-1.5 mt-0.5">
                <p className="text-[10px] text-gray-400 font-600 uppercase tracking-wider">Sanctuary POS</p>
                <span className="text-[9px] font-700 px-1.5 py-0.2 bg-amber-100 text-amber-800 rounded">DEMO</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link 
              href={`/${branch.id}/dashboard`}
              onClick={() => { setHasNewOnlineOrder(false); }} 
              className="relative p-1"
              aria-label="Order Alerts"
            >
              <Bell size={22} className={hasNewOnlineOrder ? "text-[#E6A513] animate-bounce" : "text-gray-400"} />
              {hasNewOnlineOrder && (
                <span className="absolute top-0 right-0 w-2 h-2 bg-[#E6A513] rounded-full ring-2 ring-white"></span>
              )}
            </Link>
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} aria-label="Toggle Navigation">
              {isSidebarOpen ? <X size={24} className="text-[#1E3932]" /> : <Menu size={24} className="text-[#1E3932]" />}
            </button>
          </div>
        </div>

        {/* Sidebar Navigation */}
        <aside 
          className={`fixed inset-y-0 left-0 z-50 w-full md:w-64 bg-white border-r border-[#EDEEEE] transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 flex flex-col ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          {/* Brand & Branch Identifier */}
          <div className="p-5 flex items-center justify-between border-b border-[#EDEEEE]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden relative shadow-sm shrink-0 border border-[#007042]/20">
                <Image src="/Logo/CoffehouseLab.jpg" alt="Coffeehouse Lab Logo" fill className="object-cover" />
              </div>
              <div className="min-w-0">
                <h2 className="font-800 text-sm text-[#1E3932] truncate leading-tight">{branch.name}</h2>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: primaryColor }} />
                  <span className="text-[10px] font-700 text-gray-400 uppercase tracking-wider">Sanctuary POS</span>
                  <span className="text-[9px] font-700 px-1.5 py-0.2 bg-amber-100 text-amber-800 rounded">DEMO</span>
                </div>
              </div>
            </div>
            <button 
              className="md:hidden p-2 rounded-full hover:bg-gray-100 transition-all" 
              onClick={() => setIsSidebarOpen(false)}
            >
              <X size={20} className="text-[#1E3932]" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 py-4 flex flex-col gap-1.5 px-3">
            <Link
              href={`/${branch.id}`}
              onClick={() => { if (window.innerWidth < 768) setIsSidebarOpen(false); }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-600 text-sm ${
                activeTab === "kasir"
                  ? "bg-[#007042]/10 text-[#007042] font-700 shadow-sm"
                  : "text-[#3D3935] hover:bg-gray-50 hover:text-[#007042]"
              }`}
            >
              <Calculator size={18} className={activeTab === "kasir" ? "text-[#007042]" : "text-gray-400"} />
              <span>POS Cashier</span>
            </Link>

            <Link
              href={`/${branch.id}/dashboard`}
              onClick={() => { setHasNewOnlineOrder(false); if (window.innerWidth < 768) setIsSidebarOpen(false); }}
              className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all font-600 text-sm ${
                activeTab === "dashboard"
                  ? "bg-[#007042]/10 text-[#007042] font-700 shadow-sm"
                  : "text-[#3D3935] hover:bg-gray-50 hover:text-[#007042]"
              }`}
            >
              <div className="flex items-center gap-3">
                <LayoutDashboard size={18} className={activeTab === "dashboard" ? "text-[#007042]" : "text-gray-400"} />
                <span>Orders Dashboard</span>
              </div>
              {hasNewOnlineOrder && (
                <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#E6A513] text-white animate-pulse">
                  NEW
                </span>
              )}
            </Link>

            <Link
              href={`/${branch.id}/pendapatan`}
              onClick={() => { if (window.innerWidth < 768) setIsSidebarOpen(false); }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-600 text-sm ${
                activeTab === "pendapatan"
                  ? "bg-[#007042]/10 text-[#007042] font-700 shadow-sm"
                  : "text-[#3D3935] hover:bg-gray-50 hover:text-[#007042]"
              }`}
            >
              <TrendingUp size={18} className={activeTab === "pendapatan" ? "text-[#007042]" : "text-gray-400"} />
              <span>Revenue & Summary</span>
            </Link>
          </div>

          {/* Sign Out Button */}
          <div className="p-4 border-t border-[#EDEEEE]">
            <button
              onClick={() => logoutAction()}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-600 text-[#7A003C] hover:bg-[#7A003C]/10 transition-all"
            >
              <LogOut size={16} />
              Sign Out
            </button>
          </div>
        </aside>

        {/* Overlay for mobile sidebar */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/20 z-30 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Main Content Area */}
        <main className={`flex-1 flex flex-col min-w-0 h-full ${activeTab === "kasir" ? "overflow-hidden" : "overflow-y-auto"}`}>
          {children}
        </main>
      </div>
    </div>
  );
}
