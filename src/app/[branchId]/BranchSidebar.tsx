"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator, LayoutDashboard, Menu, X, Bell, TrendingUp } from "lucide-react";
import { useBranchContext } from "./BranchContext";
import { logoutAction } from "@/app/login/actions";

export default function BranchSidebar({ children }: { children: React.ReactNode }) {
  const { branch, hasNewOnlineOrder, setHasNewOnlineOrder } = useBranchContext();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  const isDashboard = pathname?.includes("/dashboard");
  const isPendapatan = pathname?.includes("/pendapatan");
  const activeTab = isDashboard ? "dashboard" : isPendapatan ? "pendapatan" : "kasir";

  return (
    <div className="h-screen flex flex-col md:flex-row overflow-hidden font-sans" style={{ background: "#F5F7FB" }}>
      {/* Mobile Header */}
      <div className="md:hidden bg-white p-4 flex items-center justify-between border-b border-gray-100 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg overflow-hidden relative shadow-sm shrink-0">
            <Image src="/Logo/freenow.jpeg" alt="FreeNow Logo" fill className="object-cover" />
          </div>
          <h1 className="font-700 text-lg text-[#362321]">{branch.name}</h1>
        </div>
        <div className="flex items-center gap-4">
          <Link 
            href={`/${branch.id}/dashboard`}
            onClick={() => { setHasNewOnlineOrder(false); }} 
            className="relative"
          >
            <Bell size={24} className={hasNewOnlineOrder ? "text-red-500 animate-bounce" : "text-gray-400"} />
            {hasNewOnlineOrder && (
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            )}
          </Link>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-full md:w-64 bg-white border-r border-gray-100 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 flex flex-col ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg overflow-hidden relative shadow-sm shrink-0">
              <Image src="/Logo/freenow.jpeg" alt="FreeNow Logo" fill className="object-cover" />
            </div>
            <span className="font-800 text-lg" style={{ color: branch.color }}>{branch.name}</span>
          </div>
          <button 
            className="md:hidden p-2 rounded-full hover:bg-gray-100 transition-all" 
            onClick={() => setIsSidebarOpen(false)}
          >
            <X size={24} className="text-[#362321]" />
          </button>
        </div>
        <div className="flex-1 py-4 flex flex-col gap-2 px-3">
          <Link
            href={`/${branch.id}`}
            onClick={() => { if (window.innerWidth < 768) setIsSidebarOpen(false); }}
            className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
              activeTab === "kasir" ? "bg-gray-50 shadow-sm border border-gray-100" : "hover:bg-gray-50 text-gray-500 border border-transparent"
            }`}
          >
            <Calculator size={20} style={{ color: activeTab === "kasir" ? branch.color : undefined }} />
            <span className={`font-600 ${activeTab === "kasir" ? "text-[#362321]" : ""}`}>Kasir POS</span>
          </Link>
          <Link
            href={`/${branch.id}/dashboard`}
            onClick={() => { setHasNewOnlineOrder(false); if (window.innerWidth < 768) setIsSidebarOpen(false); }}
            className={`flex items-center justify-between p-3 rounded-xl transition-all ${
              activeTab === "dashboard" ? "bg-gray-50 shadow-sm border border-gray-100" : "hover:bg-gray-50 text-gray-500 border border-transparent"
            }`}
          >
            <div className="flex items-center gap-3">
              <LayoutDashboard size={20} style={{ color: activeTab === "dashboard" ? branch.color : undefined }} />
              <span className={`font-600 ${activeTab === "dashboard" ? "text-[#362321]" : ""}`}>Dashboard</span>
            </div>
            <div className="relative">
              <Bell size={18} className={hasNewOnlineOrder ? "text-red-500 animate-bounce" : "text-gray-400"} />
              {hasNewOnlineOrder && (
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
              )}
            </div>
          </Link>
          <Link
            href={`/${branch.id}/pendapatan`}
            onClick={() => { if (window.innerWidth < 768) setIsSidebarOpen(false); }}
            className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
              activeTab === "pendapatan" ? "bg-gray-50 shadow-sm border border-gray-100" : "hover:bg-gray-50 text-gray-500 border border-transparent"
            }`}
          >
            <TrendingUp size={20} style={{ color: activeTab === "pendapatan" ? branch.color : undefined }} />
            <span className={`font-600 ${activeTab === "pendapatan" ? "text-[#362321]" : ""}`}>Pendapatan</span>
          </Link>
        </div>
        <div className="p-4 border-t border-gray-100">
          <button
            onClick={() => logoutAction()}
            className="w-full py-2 rounded-xl text-sm font-600 text-red-500 hover:bg-red-50 transition-all"
          >
            Keluar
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
  );
}
