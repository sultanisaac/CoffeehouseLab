"use client";

import { useState } from "react";
import { ShieldCheck, KeyRound, User, Eye, EyeOff, Save, AlertTriangle, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";
import { updateAdminCredentialsAction } from "./actions";

interface Props {
  adminInfo: { id: string; isDefault: boolean; updatedAt?: string };
}

export default function AdminAccessSettings({ adminInfo }: Props) {
  const [currentId, setCurrentId] = useState(adminInfo.id);
  const [isDefault, setIsDefault] = useState(adminInfo.isDefault);
  const [updatedAt, setUpdatedAt] = useState(adminInfo.updatedAt);

  const [newId, setNewId] = useState(adminInfo.id);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" | "" }>({ text: "", type: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });

    if (newPassword !== confirmPassword) {
      setMessage({ text: "Konfirmasi password tidak cocok.", type: "error" });
      return;
    }

    setIsSaving(true);
    try {
      const result = await updateAdminCredentialsAction({ currentPassword, newId, newPassword });
      if (!result.success) {
        setMessage({ text: result.error || "Gagal menyimpan.", type: "error" });
        toast.error(result.error || "Gagal menyimpan.");
        return;
      }
      setCurrentId(newId.trim());
      setIsDefault(false);
      setUpdatedAt(new Date().toISOString());
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setMessage({ text: "Akses admin berhasil diperbarui. Gunakan ID & password baru saat login berikutnya.", type: "success" });
      toast.success("Akses admin berhasil diperbarui!");
    } catch (err) {
      console.error(err);
      setMessage({ text: "Terjadi kesalahan saat menyimpan.", type: "error" });
    } finally {
      setIsSaving(false);
    }
  };

  const inputClass =
    "w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#C8A36E] focus:outline-none";

  return (
    <div className="space-y-6">
      {/* Current status */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-[#F8F3E8] flex items-center justify-center shrink-0">
          <ShieldCheck className="text-[#C8A36E]" size={24} />
        </div>
        <div className="flex-1">
          <div className="text-xs font-700 text-gray-400 uppercase tracking-wider">Admin ID Aktif</div>
          <div className="text-lg font-800 text-[#362321] font-mono">{currentId}</div>
          {isDefault ? (
            <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-600 text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
              <AlertTriangle size={13} /> Masih memakai kredensial bawaan. Segera ganti password.
            </div>
          ) : (
            updatedAt && (
              <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-600 text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                <CheckCircle size={13} /> Terakhir diubah {new Date(updatedAt).toLocaleString("id-ID")}
              </div>
            )
          )}
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-5">
        <h2 className="text-lg font-800 text-[#362321] flex items-center gap-2">
          <KeyRound className="text-[#C8A36E]" size={20} />
          Ubah ID & Password Admin
        </h2>

        {message.text && (
          <div
            className={`p-4 rounded-xl text-sm font-600 ${
              message.type === "success"
                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                : "bg-red-50 text-red-800 border border-red-200"
            }`}
          >
            {message.text}
          </div>
        )}

        <div>
          <label htmlFor="admin-new-id" className="text-xs font-700 text-gray-700 block mb-1.5">
            Admin ID Baru
          </label>
          <div className="relative">
            <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              id="admin-new-id"
              type="text"
              value={newId}
              onChange={(e) => setNewId(e.target.value)}
              required
              autoComplete="username"
              className={`${inputClass} pl-10 font-mono`}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="admin-new-password" className="text-xs font-700 text-gray-700 block mb-1.5">
              Password Baru
            </label>
            <input
              id="admin-new-password"
              type={showPasswords ? "text" : "password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={6}
              autoComplete="new-password"
              placeholder="Minimal 6 karakter"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="admin-confirm-password" className="text-xs font-700 text-gray-700 block mb-1.5">
              Konfirmasi Password Baru
            </label>
            <input
              id="admin-confirm-password"
              type={showPasswords ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              autoComplete="new-password"
              className={inputClass}
            />
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <label htmlFor="admin-current-password" className="text-xs font-700 text-gray-700 block mb-1.5">
            Password Saat Ini <span className="text-gray-400 font-500">(wajib untuk verifikasi)</span>
          </label>
          <input
            id="admin-current-password"
            type={showPasswords ? "text" : "password"}
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
            autoComplete="current-password"
            className={inputClass}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <button
            type="button"
            id="admin-toggle-password-visibility"
            onClick={() => setShowPasswords((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-600 text-gray-500 hover:text-[#362321]"
          >
            {showPasswords ? <EyeOff size={14} /> : <Eye size={14} />}
            {showPasswords ? "Sembunyikan password" : "Tampilkan password"}
          </button>
          <button
            type="submit"
            id="admin-save-credentials"
            disabled={isSaving}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-700 text-sm shadow-md hover:shadow-lg transition-all active:scale-95 disabled:opacity-50"
            style={{ background: "#A60A0C" }}
          >
            <Save size={16} />
            {isSaving ? "Menyimpan..." : "Simpan Akses Admin"}
          </button>
        </div>
      </form>
    </div>
  );
}
