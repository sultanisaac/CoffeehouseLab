"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Lock, Eye, EyeOff } from "lucide-react";

const STORAGE_KEY = "fn_admin_auth";

export default function AdminPinGuard({ children }: { children: React.ReactNode }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPin, setShowPin] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored === "true") setAuthenticated(true);
    setChecking(false);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });
      if (res.ok) {
        sessionStorage.setItem(STORAGE_KEY, "true");
        setAuthenticated(true);
      } else {
        setError("Incorrect PIN. Please try again.");
        setPin("");
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (checking) return null;

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 bg-[#1A3C34] relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#007042]/20 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#E6A513]/10 blur-[120px] pointer-events-none" />

        <div className="w-full max-w-sm relative z-10">
          <div className="text-center mb-8">
            <div className="w-20 h-20 rounded-full mx-auto mb-4 overflow-hidden relative shadow-xl border-2 border-[#007042]">
              <Image
                src="/Logo/CoffehouseLab.jpg"
                alt="Coffeehouse Lab"
                fill
                className="object-cover"
                priority
              />
            </div>
            <h1 className="text-2xl font-800 text-white tracking-tight">Coffeehouse<span className="text-[#5CA61F]">Lab</span></h1>
            <p className="text-sm mt-1 text-[#E7F1BF]/80">Concierge Admin Security</p>
          </div>

          <form onSubmit={handleSubmit} className="rounded-3xl p-6 bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl">
            <div className="mb-5">
              <label className="text-xs font-700 uppercase tracking-wider mb-2 block text-white/80">Admin PIN</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5CA61F]" />
                <input
                  id="admin-pin-input"
                  type={showPin ? "text" : "password"}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  maxLength={10}
                  placeholder="••••••"
                  required
                  className="w-full pl-10 pr-10 py-3 rounded-xl text-white placeholder-white/40 outline-none bg-white/10 border border-white/20 focus:border-[#5CA61F] focus:ring-1 focus:ring-[#5CA61F] transition-all"
                />
                <button type="button" onClick={() => setShowPin(!showPin)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors">
                  {showPin ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {error && <p className="text-xs mt-2 text-[#ff8b8b] font-500">{error}</p>}
            </div>
            <button
              id="admin-login-btn"
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-full font-700 text-white transition-all shadow-md active:scale-95"
              style={{ background: loading ? "rgba(0,112,66,0.5)" : "#007042" }}
            >
              {loading ? "Verifying Access..." : "Access Dashboard"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
