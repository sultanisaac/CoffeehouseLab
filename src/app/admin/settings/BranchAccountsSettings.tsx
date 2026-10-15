"use client";

import { useState } from "react";
import { KeyRound, Save, Eye, EyeOff, Store, RotateCcw } from "lucide-react";
import toast from "react-hot-toast";
import type { BranchConfig } from "@/lib/branches";

interface Props {
  initialBranches: BranchConfig[];
  adminId: string;
}

interface AccountRow {
  id: string;
  name: string;
  color: string;
  loginId: string;
  password: string;
}

function toRow(b: BranchConfig): AccountRow {
  return {
    id: b.id,
    name: b.name,
    color: b.color || "#007042",
    loginId: b.loginId || "",
    password: b.password || "",
  };
}

export default function BranchAccountsSettings({ initialBranches, adminId }: Props) {
  const [saved, setSaved] = useState<AccountRow[]>(initialBranches.map(toRow));
  const [rows, setRows] = useState<AccountRow[]>(initialBranches.map(toRow));
  const [showPasswords, setShowPasswords] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);

  const isDirty = (row: AccountRow) => {
    const original = saved.find((s) => s.id === row.id);
    return (
      !original ||
      original.loginId !== row.loginId ||
      original.password !== row.password
    );
  };

  const updateRow = (id: string, field: "loginId" | "password", value: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const resetRow = (id: string) => {
    const original = saved.find((s) => s.id === id);
    if (original) setRows((prev) => prev.map((r) => (r.id === id ? { ...original } : r)));
  };

  const validate = (row: AccountRow): string | null => {
    const loginId = row.loginId.trim();
    if (loginId.length < 3) return "Login ID must be at least 3 characters.";
    if (/\s/.test(loginId)) return "Login ID must not contain spaces.";
    if (row.password.length < 4) return "Password must be at least 4 characters.";
    if (loginId.toLowerCase() === adminId.toLowerCase()) return "Login ID cannot match the Admin ID.";
    const duplicate = rows.find(
      (r) => r.id !== row.id && r.loginId.trim().toLowerCase() === loginId.toLowerCase()
    );
    if (duplicate) return `Login ID is already used by "${duplicate.name}".`;
    return null;
  };

  const saveRow = async (row: AccountRow) => {
    const error = validate(row);
    if (error) {
      toast.error(`${row.name}: ${error}`);
      return;
    }

    setSavingId(row.id);
    try {
      const res = await fetch(`/api/settings/branches/${row.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ loginId: row.loginId.trim(), password: row.password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to update branch credentials");
      }
      const updated: BranchConfig = await res.json();
      const updatedRow = toRow(updated);
      setSaved((prev) => prev.map((s) => (s.id === row.id ? updatedRow : s)));
      setRows((prev) => prev.map((r) => (r.id === row.id ? updatedRow : r)));
      toast.success(`${row.name} account successfully updated!`);
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to update branch credentials");
    } finally {
      setSavingId(null);
    }
  };

  const inputClass =
    "w-full px-3 py-2 rounded-xl border border-gray-200 text-sm font-mono focus:border-[#007042] focus:outline-none";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#1E3932] flex items-center gap-2">
            <KeyRound size={20} className="text-[#007042]" />
            Branch Cashier Accounts (POS)
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Update cashier Login ID and Password for each roastery sanctuary. Changes take effect on next login.
          </p>
        </div>
        <button
          type="button"
          id="branch-accounts-toggle-passwords"
          onClick={() => setShowPasswords((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
        >
          {showPasswords ? <EyeOff size={14} /> : <Eye size={14} />}
          {showPasswords ? "Hide Passwords" : "Show Passwords"}
        </button>
      </div>

      {rows.length === 0 ? (
        <div className="bg-white p-10 rounded-3xl border border-dashed border-gray-300 text-center text-sm text-gray-500">
          No sanctuaries or branches registered.
        </div>
      ) : (
        <div className="space-y-4">
          {rows.map((row) => {
            const dirty = isDirty(row);
            const saving = savingId === row.id;
            return (
              <div
                key={row.id}
                className={`bg-white p-5 rounded-2xl border shadow-sm transition-colors ${
                  dirty ? "border-[#007042]" : "border-gray-100"
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${row.color}22` }}>
                      <Store size={16} style={{ color: row.color }} />
                    </span>
                    <div>
                      <div className="font-bold text-[#1E3932] text-sm">{row.name}</div>
                      <div className="text-[11px] text-gray-400 font-mono">{row.id}</div>
                    </div>
                  </div>
                  {dirty && (
                    <span className="text-[11px] font-bold text-[#007042] bg-emerald-50 px-2 py-0.5 rounded-full">
                      Unsaved Changes
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-3 items-end">
                  <div>
                    <label htmlFor={`acc-login-${row.id}`} className="text-[11px] font-bold text-gray-600 block mb-1">
                      Login ID
                    </label>
                    <input
                      id={`acc-login-${row.id}`}
                      type="text"
                      value={row.loginId}
                      onChange={(e) => updateRow(row.id, "loginId", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor={`acc-pass-${row.id}`} className="text-[11px] font-bold text-gray-600 block mb-1">
                      Password
                    </label>
                    <input
                      id={`acc-pass-${row.id}`}
                      type={showPasswords ? "text" : "password"}
                      value={row.password}
                      onChange={(e) => updateRow(row.id, "password", e.target.value)}
                      autoComplete="new-password"
                      className={inputClass}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    {dirty && (
                      <button
                        type="button"
                        id={`acc-reset-${row.id}`}
                        onClick={() => resetRow(row.id)}
                        title="Discard changes"
                        className="p-2.5 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50"
                      >
                        <RotateCcw size={15} />
                      </button>
                    )}
                    <button
                      type="button"
                      id={`acc-save-${row.id}`}
                      onClick={() => saveRow(row)}
                      disabled={!dirty || saving}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-white text-xs font-bold transition-all disabled:opacity-40 bg-[#007042] hover:bg-[#1E3932]"
                    >
                      <Save size={14} />
                      {saving ? "Saving..." : "Save"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
