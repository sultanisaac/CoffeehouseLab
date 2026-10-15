"use client";

import { useState, useTransition } from "react";
import { loginAction } from "./actions";
import { Lock, User, Loader2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function LoginPage() {
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const formData = new FormData(e.currentTarget);
    
    startTransition(async () => {
      const result = await loginAction(formData);
      if (result?.error) {
        setError(result.error);
      }
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1A3C34] relative overflow-hidden font-sans">
      {/* 10px Top Accent Bar */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-[#007042] z-20" />

      {/* Decorative ambient gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] rounded-full bg-[#007042]/25 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] rounded-full bg-[#D2A049]/15 blur-[130px] pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md p-6 relative z-10"
      >
        <div className="bg-[#1E3932]/90 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl">
          <div className="flex flex-col items-center mb-7">
            <div className="w-18 h-18 rounded-full overflow-hidden relative mb-4 shadow-xl border-2 border-[#007042] p-1">
              <div className="w-16 h-16 rounded-full overflow-hidden relative">
                <Image
                  src="/Logo/CoffehouseLab.jpg"
                  alt="Coffeehouse Lab"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
            <h1 className="text-2xl font-800 text-white tracking-tight mb-1">
              Coffeehouse<span className="text-[#5CA61F]">Lab</span>
            </h1>
            <p className="text-[#E7F1BF]/80 text-xs text-center font-500">
              Staff Portal & Branch Cashier Access
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-700 text-[#E7F1BF]/90 uppercase tracking-wider block">
                Branch ID / Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <User className="h-4 w-4 text-emerald-300/60" />
                </div>
                <input
                  name="id"
                  type="text"
                  required
                  autoComplete="username"
                  className="block w-full pl-10 pr-4 py-3 bg-white/10 border border-white/15 rounded-xl text-white placeholder-white/35 focus:ring-2 focus:ring-[#007042] focus:border-[#007042] transition-all duration-200 outline-none text-sm"
                  placeholder="e.g. flagship-lab"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-700 text-[#E7F1BF]/90 uppercase tracking-wider block">
                Access Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-emerald-300/60" />
                </div>
                <input
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  className="block w-full pl-10 pr-4 py-3 bg-white/10 border border-white/15 rounded-xl text-white placeholder-white/35 focus:ring-2 focus:ring-[#007042] focus:border-[#007042] transition-all duration-200 outline-none text-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="bg-red-500/15 border border-red-500/30 text-red-200 text-xs rounded-xl p-3 text-center"
              >
                {error}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="w-full relative group overflow-hidden bg-[#007042] hover:bg-[#016241] text-white font-700 py-3.5 rounded-full transition-all duration-200 active:scale-98 disabled:opacity-70 disabled:cursor-not-allowed mt-3 shadow-lg shadow-[#007042]/30"
            >
              <span className="relative z-10 flex items-center justify-center gap-2 text-sm">
                {isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  <>
                    Sign In to Sanctuary
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </span>
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
