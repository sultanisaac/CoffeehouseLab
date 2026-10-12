"use client";

import { useState, useEffect, useRef } from "react";
import {
  Plus,
  Edit3,
  Trash2,
  MapPin,
  Clock,
  Calendar,
  Hash,
  X,
  Save,
  UploadCloud,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Eye,
  EyeOff,
} from "lucide-react";
import Image from "next/image";
import type { EventPromoItem } from "@/lib/redis";
import { uploadImageToImgBB } from "@/app/admin/menu/actions";
import ImageCropperModal from "@/components/ui/ImageCropperModal";

interface Props {
  initialEventPromos: EventPromoItem[];
}

const defaultNewPromo: Partial<EventPromoItem> = {
  title: "FREEN, KABAR BAIK! ❤️🍞",
  subtitle: "Event & Promo Spesial",
  badgeIcon: "🔥",
  badgeText: "PROMO SPESIAL",
  heading: "",
  imageUrl: "",
  description: "",
  locationName: "Lokasi",
  locationText: "",
  locationUrl: "",
  timeName: "Jam Operasional",
  timeText: "04.30 – 07.00 WITA\nSetiap Pagi",
  reminderText: "Pasang alarm dari sekarang ⏰ karena rotinya fresh setiap pagi dan jangan sampai kehabisan! ❤️",
  hashtags: "#SarapanMakassar #ToppingLebihBanyak",
  isActive: true,
};

export default function EventPromoSettings({ initialEventPromos }: Props) {
  const [promos, setPromos] = useState<EventPromoItem[]>(initialEventPromos);
  const [editingPromo, setEditingPromo] = useState<Partial<EventPromoItem> | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  // Cropper state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [isCropperOpen, setIsCropperOpen] = useState(false);
  const [cropperSource, setCropperSource] = useState<string | null>(null);
  const [cropperFileName, setCropperFileName] = useState("promo-poster.jpg");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleEditClick = (promo: EventPromoItem) => {
    setEditingPromo({ ...promo });
    setIsCreating(false);
    setMessage({ text: "", type: "" });
    setSelectedFile(null);
    setPreviewUrl(promo.imageUrl || "");
    setIsCropperOpen(false);
    setCropperSource(null);
  };

  const handleCreateClick = () => {
    setEditingPromo({ ...defaultNewPromo });
    setIsCreating(true);
    setMessage({ text: "", type: "" });
    setSelectedFile(null);
    setPreviewUrl("");
    setIsCropperOpen(false);
    setCropperSource(null);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (!editingPromo) return;
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setEditingPromo({ ...editingPromo, [name]: checked });
    } else {
      setEditingPromo({ ...editingPromo, [name]: value });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCropperFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setCropperSource(reader.result as string);
      setIsCropperOpen(true);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleCropComplete = (croppedBlob: Blob, croppedFile: File) => {
    setSelectedFile(croppedFile);
    const newPreview = URL.createObjectURL(croppedBlob);
    setPreviewUrl(newPreview);
    setEditingPromo((prev) => (prev ? { ...prev, imageUrl: newPreview } : null));
    setIsCropperOpen(false);
    setCropperSource(null);
  };

  const handleCropCancel = () => {
    setIsCropperOpen(false);
    setCropperSource(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleRemoveImage = () => {
    setSelectedFile(null);
    setPreviewUrl("");
    setEditingPromo((prev) => (prev ? { ...prev, imageUrl: "" } : null));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleToggleActive = async (promo: EventPromoItem) => {
    const nextStatus = !promo.isActive;
    try {
      const res = await fetch(`/api/settings/events/${promo.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...promo, isActive: nextStatus }),
      });
      const updated = await res.json();
      if (!res.ok) throw new Error(updated.error || "Gagal mengubah status");

      setPromos((prev) => prev.map((p) => (p.id === promo.id ? updated : p)));
    } catch (err: any) {
      alert("Gagal mengubah status: " + err.message);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPromo) return;

    if (!editingPromo.heading?.trim()) {
      setMessage({ text: "Headline / Nama Promo wajib diisi.", type: "error" });
      return;
    }

    setIsLoading(true);
    setMessage({ text: "", type: "" });

    try {
      let finalImageUrl = editingPromo.imageUrl || "";

      if (selectedFile) {
        setIsUploading(true);
        const formData = new FormData();
        formData.append("file", selectedFile);
        finalImageUrl = await uploadImageToImgBB(formData);
        setIsUploading(false);
      }

      const payload = {
        ...editingPromo,
        imageUrl: finalImageUrl,
      };

      const url = isCreating
        ? `/api/settings/events`
        : `/api/settings/events/${editingPromo.id}`;
      const method = isCreating ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menyimpan promo");

      if (isCreating) {
        setPromos([data, ...promos]);
      } else {
        setPromos(promos.map((p) => (p.id === data.id ? data : p)));
      }

      setMessage({ text: "Berhasil menyimpan Event & Promo!", type: "success" });
      setTimeout(() => setEditingPromo(null), 1200);
    } catch (err: any) {
      setMessage({ text: err.message || "Gagal menyimpan.", type: "error" });
    } finally {
      setIsLoading(false);
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Yakin ingin menghapus promo "${name}"?`)) return;

    try {
      const res = await fetch(`/api/settings/events/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Gagal menghapus promo");

      setPromos(promos.filter((p) => p.id !== id));
    } catch (err: any) {
      alert("Gagal menghapus: " + err.message);
    }
  };

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isCropperOpen) {
        setEditingPromo(null);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [editingPromo, isCropperOpen]);

  return (
    <div className="mb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-800 text-[#362321]">Event & Promo Spesial</h2>
          <p className="text-sm text-gray-500">
            Kelola banner promo & event pembukaan cabang yang tampil di halaman beranda.
          </p>
        </div>
        <button
          onClick={handleCreateClick}
          className="btn-primary px-4 py-2.5 text-sm flex items-center justify-center gap-2 rounded-xl"
        >
          <Plus size={16} /> Tambah Promo Baru
        </button>
      </div>

      {message.text && !editingPromo && (
        <div
          className={`p-4 rounded-xl text-sm font-600 mb-6 flex items-center gap-2 ${
            message.type === "error"
              ? "bg-red-50 text-red-600 border border-red-100"
              : "bg-green-50 text-green-600 border border-green-100"
          }`}
        >
          <CheckCircle2 size={18} />
          {message.text}
        </div>
      )}

      {/* Promo List */}
      <div className="space-y-4">
        {promos.length === 0 ? (
          <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl p-12 text-center">
            <div className="w-16 h-16 bg-[#C8A36E]/10 text-[#C8A36E] rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles size={28} />
            </div>
            <h3 className="font-800 text-lg text-[#362321] mb-1">
              Belum ada Event & Promo
            </h3>
            <p className="text-sm text-gray-500 max-w-md mx-auto mb-6">
              Buat event atau promo spesial pertama Anda sekarang untuk menarik perhatian pengunjung beranda.
            </p>
            <button
              onClick={handleCreateClick}
              className="btn-primary px-5 py-2.5 text-sm inline-flex items-center gap-2 rounded-xl"
            >
              <Plus size={16} /> Buat Promo Pertama
            </button>
          </div>
        ) : (
          promos.map((promo) => (
            <div
              key={promo.id}
              className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-gray-200 transition-all flex flex-col md:flex-row gap-5 items-start md:items-center justify-between"
            >
              {/* Left: 9:16 Image Thumbnail + Info */}
              <div className="flex gap-4 items-start sm:items-center w-full md:w-auto">
                <div className="relative w-16 h-28 sm:w-20 sm:h-36 rounded-xl overflow-hidden bg-gray-100 shrink-0 border border-gray-200 shadow-sm">
                  {promo.imageUrl ? (
                    <img
                      src={promo.imageUrl}
                      alt={promo.heading || promo.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-gray-400 font-600">
                      9:16
                    </div>
                  )}
                  {promo.badgeText && (
                    <div className="absolute top-1 left-1 bg-black/70 backdrop-blur-xs text-white text-[9px] font-700 px-1.5 py-0.5 rounded">
                      {promo.badgeIcon} {promo.badgeText}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-xs px-2.5 py-0.5 rounded-full font-700 flex items-center gap-1.5 ${
                        promo.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          promo.isActive ? "bg-green-600" : "bg-gray-400"
                        }`}
                      />
                      {promo.isActive ? "Aktif di Beranda" : "Nonaktif"}
                    </span>
                    <span className="text-xs font-700 uppercase tracking-wider text-[#C8A36E]">
                      {promo.subtitle}
                    </span>
                  </div>

                  <h3 className="font-800 text-lg text-[#362321] line-clamp-1">
                    {promo.heading || promo.title}
                  </h3>

                  <p className="text-xs text-gray-500 line-clamp-2 max-w-xl">
                    {promo.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 pt-1">
                    {promo.locationText && (
                      <span className="flex items-center gap-1">
                        <MapPin size={13} className="text-[#A60A0C]" />
                        <span className="line-clamp-1">{promo.locationName || "Lokasi"}: {promo.locationText}</span>
                      </span>
                    )}
                    {promo.timeText && (
                      <span className="flex items-center gap-1">
                        <Clock size={13} className="text-[#C8A36E]" />
                        <span className="line-clamp-1">{promo.timeText.replace("\n", " ")}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Right: Actions */}
              <div className="flex items-center gap-2 shrink-0 self-end md:self-center border-t md:border-t-0 pt-3 md:pt-0 w-full md:w-auto justify-end">
                <button
                  onClick={() => handleToggleActive(promo)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-700 transition-colors flex items-center gap-1.5 ${
                    promo.isActive
                      ? "bg-amber-50 text-amber-700 hover:bg-amber-100"
                      : "bg-green-50 text-green-700 hover:bg-green-100"
                  }`}
                  title={promo.isActive ? "Sembunyikan dari Beranda" : "Tampilkan di Beranda"}
                >
                  {promo.isActive ? <EyeOff size={14} /> : <Eye size={14} />}
                  {promo.isActive ? "Nonaktifkan" : "Aktifkan"}
                </button>

                <button
                  onClick={() => handleEditClick(promo)}
                  className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 hover:bg-blue-100 transition-colors"
                  title="Edit Promo"
                >
                  <Edit3 size={15} />
                </button>

                <button
                  onClick={() => handleDelete(promo.id, promo.heading || promo.title)}
                  className="w-9 h-9 rounded-xl bg-red-50 flex items-center justify-center text-red-600 hover:bg-red-100 transition-colors"
                  title="Hapus Promo"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal Edit / Create Promo */}
      {editingPromo && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-3xl my-8 overflow-hidden shadow-2xl border border-gray-100 animate-scale-up">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-gray-50/80 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="font-800 text-lg text-[#362321]">
                  {isCreating ? "Tambah Event & Promo Baru" : "Edit Event & Promo"}
                </h3>
                <p className="text-xs text-gray-500">
                  Lengkapi poster 9:16, info lokasi, jam operasional, dan deskripsi promo.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingPromo(null)}
                className="w-8 h-8 rounded-full bg-gray-200/60 flex items-center justify-center text-gray-500 hover:bg-gray-300 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSave} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
              {message.text && (
                <div
                  className={`p-3.5 rounded-xl text-sm font-600 ${
                    message.type === "error"
                      ? "bg-red-50 text-red-600 border border-red-100"
                      : "bg-green-50 text-green-600 border border-green-100"
                  }`}
                >
                  {message.text}
                </div>
              )}

              {/* 1. Poster 9:16 + Status Active */}
              <div className="flex flex-col sm:flex-row gap-6 p-5 rounded-2xl bg-amber-50/40 border border-amber-100">
                {/* 9:16 Poster Section */}
                <div className="w-full sm:w-48 shrink-0 flex flex-col items-center sm:items-start">
                  <div className="flex items-center justify-between w-full mb-2">
                    <span className="text-xs font-700 text-[#362321]">Poster Promo (9:16)</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#C8A36E]/20 text-[#C8A36E] font-800">
                      9:16
                    </span>
                  </div>

                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                  />

                  {previewUrl || editingPromo.imageUrl ? (
                    <div className="w-full flex flex-col gap-2.5">
                      {/* Poster 9:16 Box with hover overlay */}
                      <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-gray-100 border-2 border-gray-200 shadow-md group">
                        <img
                          src={previewUrl || editingPromo.imageUrl || ""}
                          alt="Poster Preview 9:16"
                          className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-300"
                        />
                        {/* Quick hover overlay */}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="p-2.5 bg-white text-[#362321] rounded-full shadow hover:bg-gray-100 transition-transform transform hover:scale-110 cursor-pointer"
                            title="Ganti Foto"
                          >
                            <UploadCloud size={16} />
                          </button>
                          <button
                            type="button"
                            onClick={handleRemoveImage}
                            className="p-2.5 bg-red-600 text-white rounded-full shadow hover:bg-red-700 transition-transform transform hover:scale-110 cursor-pointer"
                            title="Hapus Foto"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>

                      {/* Always-visible Action Buttons */}
                      <div className="flex items-center gap-2 w-full">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#C8A36E]/15 text-[#8c6734] hover:bg-[#C8A36E]/25 text-xs font-700 transition-colors cursor-pointer shadow-2xs"
                        >
                          <UploadCloud size={14} />
                          Ganti
                        </button>
                        <button
                          type="button"
                          onClick={handleRemoveImage}
                          className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 text-xs font-700 transition-colors cursor-pointer shadow-2xs"
                          title="Hapus Foto"
                        >
                          <Trash2 size={14} />
                          Hapus
                        </button>
                      </div>

                      {/* Status indicator */}
                      <p className="text-[11px] text-gray-500 flex items-center gap-1.5 px-0.5">
                        <span className="w-2 h-2 rounded-full bg-green-500 shrink-0 inline-block"></span>
                        <span className="line-clamp-1">
                          {selectedFile ? "Poster 9:16 baru siap disimpan" : "Poster tersimpan"}
                        </span>
                      </p>
                    </div>
                  ) : (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full aspect-[9/16] border-2 border-dashed border-gray-300 hover:border-[#C8A36E] bg-white hover:bg-[#C8A36E]/5 rounded-2xl p-4 flex flex-col items-center justify-center text-center gap-2 cursor-pointer transition-all group shadow-xs"
                    >
                      <div className="w-12 h-12 rounded-full bg-[#C8A36E]/10 flex items-center justify-center text-[#C8A36E] group-hover:scale-110 transition-transform">
                        <UploadCloud size={24} />
                      </div>
                      <div>
                        <span className="text-xs font-800 text-gray-800 group-hover:text-[#C8A36E] block mb-0.5">
                          Upload Poster (9:16)
                        </span>
                        <span className="text-[10px] text-gray-400 font-500 block leading-tight">
                          Otomatis dipotong ke rasio 9:16
                        </span>
                      </div>
                      <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-700 text-[#C8A36E] bg-[#C8A36E]/10 px-2.5 py-1 rounded-lg">
                        + Pilih Foto
                      </span>
                    </div>
                  )}
                </div>

                {/* Status Toggle & Basic Headline */}
                <div className="flex-1 space-y-4">
                  <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-gray-100">
                    <div>
                      <span className="font-700 text-sm text-[#362321] block">
                        Tampilkan di Halaman Beranda
                      </span>
                      <span className="text-xs text-gray-400">
                        Jika aktif, promo ini akan muncul di slider beranda.
                      </span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name="isActive"
                        checked={editingPromo.isActive ?? true}
                        onChange={handleChange}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#A60A0C]"></div>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-700 text-gray-600 mb-1 block">
                        Badge Icon (Emoji)
                      </label>
                      <input
                        type="text"
                        name="badgeIcon"
                        value={editingPromo.badgeIcon || ""}
                        onChange={handleChange}
                        placeholder="🔥"
                        className="w-full text-sm bg-white border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-[#C8A36E]"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-700 text-gray-600 mb-1 block">
                        Teks Badge
                      </label>
                      <input
                        type="text"
                        name="badgeText"
                        value={editingPromo.badgeText || ""}
                        onChange={handleChange}
                        placeholder="PROMO SPESIAL"
                        className="w-full text-sm bg-white border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-[#C8A36E]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-700 text-gray-600 mb-1 block">
                      Subjudul / Tagline Kecil
                    </label>
                    <input
                      type="text"
                      name="subtitle"
                      value={editingPromo.subtitle || ""}
                      onChange={handleChange}
                      placeholder="Event & Promo Spesial"
                      className="w-full text-sm bg-white border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-[#C8A36E]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-700 text-gray-600 mb-1 block">
                      Judul Section Utama
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={editingPromo.title || ""}
                      onChange={handleChange}
                      placeholder="FREEN, KABAR BAIK! ❤️🍞"
                      className="w-full text-sm bg-white border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-[#C8A36E]"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Headline & Freeform Description */}
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-700 text-gray-700 mb-1 block">
                    Headline / Nama Promo <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="heading"
                    value={editingPromo.heading || ""}
                    onChange={handleChange}
                    placeholder="Contoh: Cabang Pongtiku resmi dibuka! 🎉"
                    required
                    className="w-full text-sm bg-white border border-gray-200 rounded-xl px-3 py-2.5 outline-none focus:border-[#C8A36E]"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-700 text-gray-700">
                      Deskripsi Bebas Promo
                    </label>
                    <span className="text-[11px] text-gray-400">
                      (1 kolom teks bebas, mendukung enter / baris baru)
                    </span>
                  </div>
                  <textarea
                    name="description"
                    value={editingPromo.description || ""}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tuliskan info lengkap promo, syarat ketentuan, atau benefit promo di sini..."
                    className="w-full text-sm bg-white border border-gray-200 rounded-xl p-3 outline-none focus:border-[#C8A36E] resize-y"
                  />
                </div>
              </div>

              {/* 3. Lokasi & Jam Operasional */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                {/* Lokasi */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-700 text-[#A60A0C]">
                    <MapPin size={14} /> Detail Lokasi
                  </div>
                  <div>
                    <label className="text-[11px] font-600 text-gray-500 block mb-1">
                      Label Lokasi (Contoh: "Lokasi" atau "Cabang Pongtiku")
                    </label>
                    <input
                      type="text"
                      name="locationName"
                      value={editingPromo.locationName || ""}
                      onChange={handleChange}
                      placeholder="Lokasi"
                      className="w-full text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 outline-none focus:border-[#C8A36E]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-600 text-gray-500 block mb-1">
                      Alamat Lengkap
                    </label>
                    <textarea
                      name="locationText"
                      value={editingPromo.locationText || ""}
                      onChange={handleChange}
                      rows={2}
                      placeholder="Jl. Pongtiku No.2, Malimongan Baru..."
                      className="w-full text-xs bg-white border border-gray-200 rounded-lg p-2 outline-none focus:border-[#C8A36E] resize-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-600 text-gray-500 block mb-1">
                      Link Google Maps (URL)
                    </label>
                    <input
                      type="url"
                      name="locationUrl"
                      value={editingPromo.locationUrl || ""}
                      onChange={handleChange}
                      placeholder="https://maps.google.com/..."
                      className="w-full text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 outline-none focus:border-[#C8A36E]"
                    />
                  </div>
                </div>

                {/* Jam Operasional */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-700 text-[#C8A36E]">
                    <Clock size={14} /> Jam Operasional
                  </div>
                  <div>
                    <label className="text-[11px] font-600 text-gray-500 block mb-1">
                      Label Waktu
                    </label>
                    <input
                      type="text"
                      name="timeName"
                      value={editingPromo.timeName || ""}
                      onChange={handleChange}
                      placeholder="Jam Operasional"
                      className="w-full text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 outline-none focus:border-[#C8A36E]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-600 text-gray-500 block mb-1">
                      Jam & Keterangan
                    </label>
                    <textarea
                      name="timeText"
                      value={editingPromo.timeText || ""}
                      onChange={handleChange}
                      rows={2}
                      placeholder="04.30 – 07.00 WITA&#10;Setiap Pagi"
                      className="w-full text-xs bg-white border border-gray-200 rounded-lg p-2 outline-none focus:border-[#C8A36E] resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* 4. Extra Texts (Reminder & Hashtags) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-700 text-gray-600 mb-1 flex items-center gap-1">
                    <Calendar size={13} className="text-[#A60A0C]" /> Teks Reminder / Alarm
                  </label>
                  <input
                    type="text"
                    name="reminderText"
                    value={editingPromo.reminderText || ""}
                    onChange={handleChange}
                    placeholder="Pasang alarm dari sekarang ⏰ ..."
                    className="w-full text-xs bg-white border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-[#C8A36E]"
                  />
                </div>

                <div>
                  <label className="text-xs font-700 text-gray-600 mb-1 flex items-center gap-1">
                    <Hash size={13} className="text-gray-400" /> Hashtags
                  </label>
                  <input
                    type="text"
                    name="hashtags"
                    value={editingPromo.hashtags || ""}
                    onChange={handleChange}
                    placeholder="#SarapanMakassar #ToppingLebihBanyak"
                    className="w-full text-xs bg-white border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-[#C8A36E]"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setEditingPromo(null)}
                  disabled={isLoading}
                  className="px-4 py-2.5 rounded-xl text-sm font-700 text-gray-500 hover:bg-gray-100 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary px-6 py-2.5 rounded-xl text-sm font-700 flex items-center gap-2"
                >
                  <Save size={16} />
                  {isLoading
                    ? isUploading
                      ? "Mengupload Poster..."
                      : "Menyimpan..."
                    : "Simpan Promo"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Image Cropper Modal (9:16 Aspect Ratio) */}
      <ImageCropperModal
        isOpen={isCropperOpen}
        imageSrc={cropperSource}
        fileName={cropperFileName}
        aspectRatio={9 / 16}
        aspectRatioLabel="9:16 (Poster/Story)"
        title="Sesuaikan Poster Promo (9:16)"
        onCropComplete={handleCropComplete}
        onCancel={handleCropCancel}
      />
    </div>
  );
}
