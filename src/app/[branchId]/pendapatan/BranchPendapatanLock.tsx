"use client";

import { useState, useEffect } from "react";
import { Lock, ArrowRight } from "lucide-react";
import { Store } from "lucide-react";

interface Props {
  branchName: string;
  branchColor: string;
  branchPassword?: string;
  children: React.ReactNode;
}

export default function BranchPendapatanLock({ branchName, branchColor, branchPassword, children }: Props) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const lockedState = sessionStorage.getItem(`pendapatan_unlocked_${branchName}`);
    if (lockedState === "true") {
      setIsUnlocked(true);
    }
  }, [branchName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!branchPassword) {
      // If the branch has no password set, we just unlock it?
      // Or we can just let it through. But usually branches should have a password.
      if (password === "") {
        unlock();
      } else {
        setError("Incorrect password.");
      }
      return;
    }

    if (password === branchPassword) {
      unlock();
    } else {
      setError("Incorrect password. Please try again.");
    }
  };

  const unlock = () => {
    setIsUnlocked(true);
    sessionStorage.setItem(`pendapatan_unlocked_${branchName}`, "true");
  };

  const lock = () => {
    setIsUnlocked(false);
    setPassword("");
    sessionStorage.removeItem(`pendapatan_unlocked_${branchName}`);
  };

  // Don't render anything until client-side hydration to prevent hydration mismatch from sessionStorage
  if (!isClient) return null;

  if (isUnlocked || !branchPassword) {
    return (
      <div className="relative animate-in fade-in duration-500">
        {branchPassword && (
          <div className="flex justify-end mb-4">
            <button
              onClick={lock}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-xl hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all shadow-xs text-sm font-700"
            >
              <Lock size={16} />
              Lock Revenue Screen
            </button>
          </div>
        )}
        {children}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] p-4">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 w-full max-w-md animate-in fade-in zoom-in-95 duration-500">
        <div className="flex flex-col items-center mb-8">
          <div 
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg shadow-black/5"
            style={{ background: branchColor || "#007042" }}
          >
            <Lock size={28} />
          </div>
          <h1 className="text-2xl font-800 text-[#1E3932] text-center">Revenue Protected</h1>
          <p className="text-gray-500 text-center mt-2 text-sm">
            Financial records for <strong style={{ color: branchColor }}>{branchName}</strong> require staff authentication.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-700 text-[#1E3932] mb-1.5">Sanctuary Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              placeholder="Enter password..."
              className={`w-full px-4 py-3 rounded-xl border outline-none transition-colors text-sm font-500 ${
                error ? "border-red-300 focus:border-red-500" : "border-gray-200 focus:border-[#007042]"
              }`}
              autoFocus
            />
            {error && <p className="text-red-500 text-xs mt-1.5 font-600">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white font-700 shadow-md hover:opacity-95 transition-opacity mt-4"
            style={{ background: branchColor || "#007042" }}
          >
            Unlock Revenue Portal <ArrowRight size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
