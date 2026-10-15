"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ShoppingBag, Package, LayoutDashboard, LogOut } from "lucide-react";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { href: "/admin/orders", label: "Orders", icon: <ShoppingBag size={18} /> },
  { href: "/admin/products", label: "Products", icon: <Package size={18} /> },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  function logout() {
    sessionStorage.removeItem("fn_admin_auth");
    window.location.reload();
  }

  return (
    <aside
      className="fixed left-0 top-0 h-full w-64 hidden md:flex flex-col z-30 bg-white border-r border-[#EDEEEE]"
      id="admin-sidebar"
    >
      {/* 10px Top Accent Bar */}
      <div className="h-2 w-full bg-[#007042] shrink-0" />

      {/* Logo & Brand Header */}
      <div className="p-6 flex items-center gap-3 border-b border-[#EDEEEE]">
        <div className="w-10 h-10 rounded-full overflow-hidden relative shadow-sm shrink-0 border border-[#007042]/20">
          <Image src="/Logo/CoffehouseLab.jpg" alt="Coffeehouse Lab Logo" fill className="object-cover" />
        </div>
        <div>
          <div className="font-800 text-[#1E3932] text-sm tracking-tight">
            Coffeehouse<span className="text-[#007042]">Lab</span>
          </div>
          <div className="text-[10px] font-700 text-gray-400 uppercase tracking-wider">Concierge Admin</div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-4 flex flex-col gap-1.5">
        {NAV.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              id={`admin-nav-${item.label.toLowerCase().replace(/\s/g, "-")}`}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-600 transition-all ${
                isActive
                  ? "bg-[#007042]/10 text-[#007042]"
                  : "text-[#3D3935] hover:bg-gray-50 hover:text-[#007042]"
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Sign Out */}
      <div className="p-4 border-t border-[#EDEEEE]">
        <button
          onClick={logout}
          id="admin-logout-btn"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-600 w-full transition-all text-[#7A003C] hover:bg-[#7A003C]/10"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
