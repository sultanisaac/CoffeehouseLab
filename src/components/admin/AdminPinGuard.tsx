"use client";

import { useState, useEffect } from "react";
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
        setError("PIN salah. Coba lagi.");
        setPin("");
      }
    } catch {
      setError("Terjadi kesalahan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  if (checking) return null;

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6" style={{ background: "linear-gradient(135deg, #1a0a09 0%, #362321 100%)" }}>
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center text-3xl" style={{ background: "linear-gradient(135deg, #A60A0C, #C8A36E)" }}>
              🍦
            </div>
            <h1 className="text-2xl font-700 text-white">FreeNow Admin</h1>
            <p className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.5)" }}>Masuk dengan PIN kamu</p>
          </div>
          <form onSubmit={handleSubmit} className="rounded-2xl p-6" style={{ background: "rgba(255,255,250,0.06)", border: "1px solid rgba(200,163,110,0.2)" }}>
            <div className="mb-5">
              <label className="text-sm font-500 mb-2 block" style={{ color: "rgba(255,255,255,0.7)" }}>PIN Admin</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#C8A36E" }} />
                <input
                  id="admin-pin-input"
                  type={showPin ? "text" : "password"}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  maxLength={10}
                  placeholder="••••••"
                  required
                  className="w-full pl-9 pr-10 py-3 rounded-xl text-white placeholder-gray-500 outline-none"
                  style={{ background: "rgba(255,255,255,0.08)", border: `1.5px solid ${error ? "#A60A0C" : "rgba(200,163,110,0.25)"}` }}
                />
                <button type="button" onClick={() => setShowPin(!showPin)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: "rgba(255,255,255,0.4)" }}>
                  {showPin ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {error && <p className="text-xs mt-2" style={{ color: "#ff6b6b" }}>{error}</p>}
            </div>
            <button id="admin-login-btn" type="submit" disabled={loading} className="w-full py-3 rounded-xl font-600 text-white transition-all" style={{ background: loading ? "rgba(166,10,12,0.5)" : "#A60A0C" }}>
              {loading ? "Memeriksa..." : "Masuk"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
