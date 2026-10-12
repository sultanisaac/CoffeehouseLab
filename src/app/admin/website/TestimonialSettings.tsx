"use client";

import { useState, useEffect, useRef } from "react";
import { Save, Edit3, X, MessageSquare, Plus, Trash2, Star, Image as ImageIcon, UploadCloud } from "lucide-react";
import type { Testimonial } from "@/lib/redis";
import { uploadImageToImgBB } from "@/app/admin/menu/actions";
import ImageCropperModal from "@/components/ui/ImageCropperModal";

interface Props {
  initialTestimonials: Testimonial[];
}

export default function TestimonialSettings({ initialTestimonials }: Props) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);
  const [editingTestimonial, setEditingTestimonial] = useState<Partial<Testimonial> | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  
  const [isCropperOpen, setIsCropperOpen] = useState(false);
  const [cropperSource, setCropperSource] = useState<string | null>(null);
  const [cropperFileName, setCropperFileName] = useState("avatar.jpg");
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleEditClick = (testimonial: Testimonial) => {
    setEditingTestimonial({ ...testimonial });
    setIsCreating(false);
    setMessage({ text: "", type: "" });
    setIsCropperOpen(false);
    setCropperSource(null);
  };

  const handleCreateClick = () => {
    setEditingTestimonial({
      name: "",
      review: "",
      rating: 5,
      source: "",
      avatarUrl: "",
      isActive: true,
    });
    setIsCreating(true);
    setMessage({ text: "", type: "" });
    setIsCropperOpen(false);
    setCropperSource(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (!editingTestimonial) return;
    const { name, value, type } = e.target;
    
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setEditingTestimonial({ ...editingTestimonial, [name]: checked });
    } else if (name === "rating") {
      setEditingTestimonial({ ...editingTestimonial, [name]: Number(value) });
    } else {
      setEditingTestimonial({ ...editingTestimonial, [name]: value });
    }
  };

  const handleImageFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingTestimonial) return;

    setCropperFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setCropperSource(reader.result as string);
      setIsCropperOpen(true);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleCropComplete = async (croppedBlob: Blob, croppedFile: File) => {
    setIsCropperOpen(false);
    setCropperSource(null);
    if (!editingTestimonial) return;

    // Show temporary local preview instantly
    const localPreview = URL.createObjectURL(croppedBlob);
    setEditingTestimonial((prev) => (prev ? { ...prev, avatarUrl: localPreview } : null));

    setIsUploading(true);
    setMessage({ text: "", type: "" });

    try {
      const formData = new FormData();
      formData.append("file", croppedFile);
      const imageUrl = await uploadImageToImgBB(formData);
      setEditingTestimonial((prev) => (prev ? { ...prev, avatarUrl: imageUrl } : null));
    } catch (err: any) {
      setMessage({ text: err.message || "Gagal upload gambar", type: "error" });
    } finally {
      setIsUploading(false);
    }
  };

  const handleCropCancel = () => {
    setIsCropperOpen(false);
    setCropperSource(null);
  };

  const handleRemoveAvatar = () => {
    setEditingTestimonial((prev) => (prev ? { ...prev, avatarUrl: "" } : null));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTestimonial) return;
    setIsLoading(true);
    setMessage({ text: "", type: "" });

    try {
      const isNew = isCreating;
      const url = isNew ? `/api/settings/testimonials` : `/api/settings/testimonials/${editingTestimonial.id}`;
      const method = isNew ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingTestimonial),
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menyimpan testimoni");

      if (isNew) {
        setTestimonials([data, ...testimonials]);
      } else {
        setTestimonials(testimonials.map(t => t.id === data.id ? data : t));
      }
      
      setMessage({ text: "Berhasil menyimpan testimoni!", type: "success" });
      setTimeout(() => setEditingTestimonial(null), 1500);
    } catch (err: any) {
      setMessage({ text: err.message || "Gagal menyimpan.", type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Yakin ingin menghapus testimoni ini?")) return;
    
    try {
      const res = await fetch(`/api/settings/testimonials/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Gagal menghapus");
      
      setTestimonials(testimonials.filter(t => t.id !== id));
    } catch (err: any) {
      alert("Gagal menghapus: " + err.message);
    }
  };

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setEditingTestimonial(null);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [editingTestimonial]);

  const renderStars = (rating: number) => {
    return Array(5).fill(0).map((_, i) => (
      <Star key={i} size={14} className={i < rating ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"} />
    ));
  };

  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-800 text-[#362321]">Testimoni Pelanggan</h2>
          <p className="text-sm text-gray-500">Kelola testimoni yang akan ditampilkan di halaman utama.</p>
        </div>
        <button
          onClick={handleCreateClick}
          className="btn-primary px-4 py-2 text-sm flex items-center gap-2"
        >
          <Plus size={16} /> Tambah Testimoni
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {testimonials.length === 0 ? (
          <div className="col-span-2 bg-gray-50 border border-dashed border-gray-200 rounded-2xl p-8 text-center text-gray-500 text-sm font-500">
            Belum ada testimoni yang ditambahkan.
          </div>
        ) : (
          testimonials.map(testimonial => (
            <div key={testimonial.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-3 relative overflow-hidden">
              <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-10 ${testimonial.isActive ? "bg-green-500" : "bg-gray-400"}`}></div>
              
              <div className="flex justify-between items-start mb-2 z-10">
                <div className="flex items-center gap-3">
                  {testimonial.avatarUrl ? (
                    <img src={testimonial.avatarUrl} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover border border-gray-200" />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-[#F8F3E8] flex items-center justify-center text-[#C8A36E] font-800 text-lg border border-[#E6D5B8]">
                      {testimonial.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <h3 className="font-800 text-lg text-[#362321] leading-tight">{testimonial.name}</h3>
                    <div className="flex items-center gap-1 mt-1">
                      {renderStars(testimonial.rating)}
                    </div>
                    {testimonial.source && (
                      <span className="text-xs text-gray-400 mt-1 block">{testimonial.source}</span>
                    )}
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEditClick(testimonial)}
                    className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 hover:bg-blue-100 transition-colors"
                    title="Edit Testimoni"
                  >
                    <Edit3 size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(testimonial.id)}
                    className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-red-600 hover:bg-red-100 transition-colors"
                    title="Hapus Testimoni"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <div className="z-10 mt-2">
                <span className={`text-xs px-2 py-0.5 rounded-full font-600 mb-2 inline-block ${testimonial.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                  {testimonial.isActive ? "Aktif" : "Nonaktif"}
                </span>
                <p className="text-sm text-gray-600 line-clamp-3 italic">"{testimonial.review}"</p>
              </div>
            </div>
          ))
        )}
      </div>

      {editingTestimonial && (
        <div 
          className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 overflow-y-auto pt-20 pb-10"
          onClick={() => setEditingTestimonial(null)}
        >
          <div 
            className="bg-white rounded-2xl shadow-xl max-w-2xl w-full overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
              <h3 className="font-800 text-[#362321] flex items-center gap-2">
                <MessageSquare size={18} />
                {isCreating ? "Tambah Testimoni Baru" : `Edit Testimoni ${editingTestimonial.name}`}
              </h3>
              <button onClick={() => setEditingTestimonial(null)} className="p-1 rounded-full hover:bg-gray-200 text-gray-500">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
              {message.text && (
                <div className={`p-3 rounded-lg text-sm font-600 ${message.type === "error" ? "bg-red-50 text-red-600" : "bg-green-50 text-green-600"}`}>
                  {message.text}
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <input
                    type="checkbox"
                    id="isActive"
                    name="isActive"
                    checked={editingTestimonial.isActive ?? true}
                    onChange={handleChange}
                    className="w-4 h-4 rounded text-[#C8A36E] focus:ring-[#C8A36E]"
                  />
                  <label htmlFor="isActive" className="text-sm font-600 text-gray-700 cursor-pointer">
                    Tampilkan di halaman utama
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-600 text-gray-500 mb-1">Nama Pelanggan *</label>
                    <input
                      type="text"
                      name="name"
                      value={editingTestimonial.name || ""}
                      onChange={handleChange}
                      required
                      placeholder="Cth: Budi S."
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 outline-none focus:border-[#C8A36E] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-600 text-gray-500 mb-1">Sumber (Opsional)</label>
                    <input
                      type="text"
                      name="source"
                      value={editingTestimonial.source || ""}
                      onChange={handleChange}
                      placeholder="Cth: Google Review, Verified Customer"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 outline-none focus:border-[#C8A36E] text-sm"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-600 text-gray-500 mb-1">Rating *</label>
                  <select
                    name="rating"
                    value={editingTestimonial.rating || 5}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 outline-none focus:border-[#C8A36E] text-sm"
                  >
                    <option value="5">⭐⭐⭐⭐⭐ (5 Bintang)</option>
                    <option value="4">⭐⭐⭐⭐ (4 Bintang)</option>
                    <option value="3">⭐⭐⭐ (3 Bintang)</option>
                    <option value="2">⭐⭐ (2 Bintang)</option>
                    <option value="1">⭐ (1 Bintang)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-600 text-gray-500 mb-2">Foto / Avatar (Opsional)</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleImageFileSelect}
                  />
                  <div className="flex items-center gap-4">
                    {editingTestimonial.avatarUrl ? (
                      <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-gray-200 group shrink-0 shadow-sm bg-gray-100">
                        <img src={editingTestimonial.avatarUrl} alt="Preview Avatar" className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-200" />
                        {/* Hover Overlay with Trash Icon */}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-200">
                          <button
                            type="button"
                            onClick={handleRemoveAvatar}
                            className="p-1.5 bg-red-600 hover:bg-red-700 text-white rounded-full transition-transform transform hover:scale-110 shadow-md cursor-pointer"
                            title="Hapus avatar"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div 
                        onClick={() => fileInputRef.current?.click()}
                        className="w-16 h-16 rounded-full bg-gray-100 hover:bg-[#F8F3E8]/50 flex items-center justify-center text-gray-400 hover:text-[#C8A36E] border-2 border-gray-200 border-dashed shrink-0 cursor-pointer transition-colors group"
                        title="Upload avatar"
                      >
                        <ImageIcon size={22} className="group-hover:scale-110 transition-transform" />
                      </div>
                    )}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          disabled={isUploading}
                          className="px-3 py-1.5 bg-white border border-gray-200 hover:border-[#C8A36E] text-gray-700 hover:text-[#362321] text-xs font-600 rounded-xl transition-colors shadow-sm flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          <UploadCloud size={14} className="text-[#C8A36E]" />
                          {isUploading ? "Mengunggah..." : editingTestimonial.avatarUrl ? "Ganti Avatar" : "Pilih Avatar"}
                        </button>
                        {editingTestimonial.avatarUrl && (
                          <button
                            type="button"
                            onClick={handleRemoveAvatar}
                            className="px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-600 rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
                            title="Hapus avatar"
                          >
                            <Trash2 size={13} />
                            Hapus
                          </button>
                        )}
                      </div>
                      <p className="text-[11px] text-gray-400">Gunakan rasio 1:1 • Otomatis dipotong bulat/persegi</p>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-600 text-gray-500 mb-1">Isi Testimoni *</label>
                  <textarea
                    name="review"
                    value={editingTestimonial.review || ""}
                    onChange={handleChange}
                    required
                    placeholder="Tulis ulasan pelanggan di sini..."
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 outline-none focus:border-[#C8A36E] text-sm resize-none"
                    rows={4}
                  />
                </div>
              </div>

              <div className="pt-4 mt-6 border-t border-gray-100 flex justify-end gap-2 sticky bottom-0 bg-white">
                <button
                  type="button"
                  onClick={() => setEditingTestimonial(null)}
                  className="px-4 py-2 rounded-xl text-sm font-600 text-gray-600 hover:bg-gray-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isLoading || isUploading}
                  className="px-6 py-2 rounded-xl text-sm font-700 text-white bg-[#C8A36E] hover:opacity-90 disabled:opacity-50 flex items-center gap-2"
                >
                  <Save size={16} />
                  {isLoading ? "Menyimpan..." : "Simpan Testimoni"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Image Cropper Modal (1:1 Ratio for Avatar) */}
      <ImageCropperModal
        isOpen={isCropperOpen}
        imageSrc={cropperSource}
        fileName={cropperFileName}
        aspectRatio={1}
        aspectRatioLabel="1:1 (Avatar)"
        title="Atur Foto Profil / Avatar (1:1)"
        onCropComplete={handleCropComplete}
        onCancel={handleCropCancel}
      />
    </div>
  );
}
