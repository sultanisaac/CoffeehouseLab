"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Package, LayoutDashboard, LogOut } from "lucide-react";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { href: "/admin/orders", label: "Pesanan", icon: <ShoppingBag size={18} /> },
  { href: "/admin/products", label: "Produk", icon: <Package size={18} /> },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  function logout() {
    sessionStorage.removeItem("fn_admin_auth");
    window.location.reload();
  }

  return (
    <aside
      className="fixed left-0 top-0 h-full w-64 hidden md:flex flex-col z-30"
      style={{ background: "#362321", borderRight: "1px solid rgba(200,163,110,0.1)" }}
      id="admin-sidebar"
    >
      {/* Logo */}
      <div className="p-6 flex items-center gap-3" style={{ borderBottom: "1px solid rgba(200,163,110,0.1)" }}>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: "linear-gradient(135deg, #A60A0C, #C8A36E)" }}>🍦</div>
        <div>
          <div className="font-700 text-white text-sm">FreeNow</div>
          <div className="text-xs" style={{ color: "#C8A36E" }}>Panel Admin</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 flex flex-col gap-1">
        {NAV.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              id={`admin-nav-${item.label.toLowerCase().replace(/\s/g, "-")}`}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-500 transition-all"
              style={{
                background: isActive ? "rgba(200,163,110,0.15)" : "transparent",
                color: isActive ? "#C8A36E" : "rgba(255,255,255,0.65)",
              }}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4" style={{ borderTop: "1px solid rgba(200,163,110,0.1)" }}>
        <button
          onClick={logout}
          id="admin-logout-btn"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-500 w-full transition-all hover:bg-red-900/20"
          style={{ color: "rgba(255,255,255,0.5)" }}
        >
          <LogOut size={18} />
          Keluar
        </button>
      </div>
    </aside>
  );
}
