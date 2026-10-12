"use client";

import { useState, useEffect, useRef } from "react";
import { Save, Edit3, X, Briefcase, Plus, Trash2, MapPin, Clock, ImageIcon, UploadCloud } from "lucide-react";
import type { Career } from "@/lib/redis";
import { uploadImageToImgBB } from "@/app/admin/menu/actions";
import Image from "next/image";
import ImageCropperModal from "@/components/ui/ImageCropperModal";

interface Props {
  initialCareers: Career[];
}

export default function CareerSettings({ initialCareers }: Props) {
  const [careers, setCareers] = useState<Career[]>(initialCareers);
  const [editingCareer, setEditingCareer] = useState<Partial<Career> | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [reqInput, setReqInput] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [isCropperOpen, setIsCropperOpen] = useState(false);
  const [cropperSource, setCropperSource] = useState<string | null>(null);
  const [cropperFileName, setCropperFileName] = useState("career.jpg");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleEditClick = (career: Career) => {
    setEditingCareer({ ...career });
    setIsCreating(false);
    setMessage({ text: "", type: "" });
    setReqInput("");
    setSelectedFile(null);
    setPreviewUrl(career.imageUrl || "");
    setIsCropperOpen(false);
    setCropperSource(null);
  };

  const handleCreateClick = () => {
    setEditingCareer({
      title: "",
      type: "Full-Time",
      location: "",
      description: "",
      requirements: [],
      isActive: true,
      imageUrl: "",
    });
    setIsCreating(true);
    setMessage({ text: "", type: "" });
    setReqInput("");
    setSelectedFile(null);
    setPreviewUrl("");
    setIsCropperOpen(false);
    setCropperSource(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (!editingCareer) return;
    const { name, value, type } = e.target;
    
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setEditingCareer({ ...editingCareer, [name]: checked });
    } else {
      setEditingCareer({ ...editingCareer, [name]: value });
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
    setEditingCareer((prev) => (prev ? { ...prev, imageUrl: "" } : null));
    setIsCropperOpen(false);
    setCropperSource(null);
  };

  const handleCropCancel = () => {
    setIsCropperOpen(false);
    setCropperSource(null);
  };

  const handleRemoveImage = () => {
    setSelectedFile(null);
    setPreviewUrl("");
    setEditingCareer((prev) => (prev ? { ...prev, imageUrl: "" } : null));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleAddReq = () => {
    if (!reqInput.trim() || !editingCareer) return;
    setEditingCareer({
      ...editingCareer,
      requirements: [...(editingCareer.requirements || []), reqInput.trim()],
    });
    setReqInput("");
  };

  const handleRemoveReq = (index: number) => {
    if (!editingCareer || !editingCareer.requirements) return;
    const newReqs = [...editingCareer.requirements];
    newReqs.splice(index, 1);
    setEditingCareer({ ...editingCareer, requirements: newReqs });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCareer) return;
    setIsLoading(true);
    setMessage({ text: "", type: "" });

    try {
      let finalImageUrl = editingCareer.imageUrl;

      if (selectedFile) {
        const formData = new FormData();
        formData.append("file", selectedFile);
        finalImageUrl = await uploadImageToImgBB(formData);
      }

      const careerToSave = { ...editingCareer, imageUrl: finalImageUrl };

      const isNew = isCreating;
      const url = isNew ? `/api/settings/careers` : `/api/settings/careers/${editingCareer.id}`;
      const method = isNew ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(careerToSave),
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menyimpan karir");

      if (isNew) {
        setCareers([data, ...careers]);
      } else {
        setCareers(careers.map(c => c.id === data.id ? data : c));
      }
      
      setMessage({ text: "Berhasil menyimpan posisi karir!", type: "success" });
      setTimeout(() => setEditingCareer(null), 1500);
    } catch (err: any) {
      setMessage({ text: err.message || "Gagal menyimpan.", type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Yakin ingin menghapus posisi ini?")) return;
    
    try {
      const res = await fetch(`/api/settings/careers/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Gagal menghapus");
      
      setCareers(careers.filter(c => c.id !== id));
    } catch (err: any) {
      alert("Gagal menghapus: " + err.message);
    }
  };

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setEditingCareer(null);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [editingCareer]);

  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-800 text-[#362321]">Posisi Karir</h2>
          <p className="text-sm text-gray-500">Kelola lowongan pekerjaan yang ditampilkan di halaman Karir.</p>
        </div>
        <button
          onClick={handleCreateClick}
          className="btn-primary px-4 py-2 text-sm flex items-center gap-2"
        >
          <Plus size={16} /> Tambah Posisi
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {careers.length === 0 ? (
          <div className="col-span-2 bg-gray-50 border border-dashed border-gray-200 rounded-2xl p-8 text-center text-gray-500 text-sm font-500">
            Belum ada posisi karir yang ditambahkan.
          </div>
        ) : (
          careers.map(career => (
            <div key={career.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-3 relative overflow-hidden">
              <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-10 ${career.isActive ? "bg-green-500" : "bg-gray-400"}`}></div>
              
              <div className="flex justify-between items-start mb-2 z-10">
                <div className="flex-1">
                  <h3 className="font-800 text-lg text-[#362321]">{career.title}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-600 ${career.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                      {career.isActive ? "Aktif" : "Nonaktif"}
                    </span>
                    <span className="text-xs text-gray-400 font-500 flex items-center gap-1">
                      <Clock size={12} /> {career.type}
                    </span>
                    <span className="text-xs text-gray-400 font-500 flex items-center gap-1">
                      <MapPin size={12} /> {career.location}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEditClick(career)}
                    className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 hover:bg-blue-100 transition-colors"
                    title="Edit Posisi"
                  >
                    <Edit3 size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(career.id)}
                    className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-red-600 hover:bg-red-100 transition-colors"
                    title="Hapus Posisi"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              {career.imageUrl && (
                <div className="relative w-full h-32 rounded-lg overflow-hidden my-2">
                  <Image src={career.imageUrl} alt={career.title} fill className="object-cover" />
                </div>
              )}

              <div className="z-10 mt-2">
                <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">{career.description}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {editingCareer && (
        <div 
          className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 pt-20 pb-10"
          onClick={() => setEditingCareer(null)}
        >
          <div 
            className="bg-white rounded-2xl shadow-xl max-w-2xl w-full flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
            style={{ maxHeight: 'calc(100vh - 100px)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50 shrink-0">
              <h3 className="font-800 text-[#362321] flex items-center gap-2">
                <Briefcase size={18} />
                {isCreating ? "Tambah Posisi Baru" : `Edit ${editingCareer.title}`}
              </h3>
              <button onClick={() => setEditingCareer(null)} className="p-1 rounded-full hover:bg-gray-200 text-gray-500">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="flex flex-col overflow-hidden relative bg-white h-full max-h-full">
              <div className="p-5 space-y-4 overflow-y-auto flex-1 max-h-[60vh] md:max-h-[500px]">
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
                    checked={editingCareer.isActive || false}
                    onChange={handleChange}
                    className="w-4 h-4 rounded text-[#C8A36E] focus:ring-[#C8A36E]"
                  />
                  <label htmlFor="isActive" className="text-sm font-600 text-gray-700 cursor-pointer">
                    Posisi Aktif (Tampilkan di halaman Karir)
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-600 text-gray-500 mb-1">Nama Posisi *</label>
                  <input
                    type="text"
                    name="title"
                    value={editingCareer.title || ""}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 outline-none focus:border-[#C8A36E] text-sm"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-600 text-gray-500 mb-1">Tipe Pekerjaan *</label>
                    <select
                      name="type"
                      value={editingCareer.type || "Full-Time"}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 outline-none focus:border-[#C8A36E] text-sm"
                    >
                      <option value="Full-Time">Full-Time</option>
                      <option value="Part-Time">Part-Time</option>
                      <option value="Freelance">Freelance</option>
                      <option value="Internship">Internship</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-600 text-gray-500 mb-1">Lokasi *</label>
                    <input
                      type="text"
                      name="location"
                      value={editingCareer.location || ""}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 outline-none focus:border-[#C8A36E] text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-600 text-gray-500 mb-1">Deskripsi Singkat *</label>
                  <textarea
                    name="description"
                    value={editingCareer.description || ""}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 outline-none focus:border-[#C8A36E] text-sm resize-none"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-xs font-600 text-gray-500 mb-1.5">Gambar Posisi (Opsional)</label>
                  <input 
                    type="file"
                    ref={fileInputRef}
                    id="career-image-upload"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  {previewUrl ? (
                    <div className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-2xl">
                      {/* Thumbnail with Hover Trash Overlay (4:5 Aspect Ratio) */}
                      <div className="relative w-20 h-[100px] rounded-xl overflow-hidden border border-gray-200 group shrink-0 bg-gray-100 shadow-sm">
                        <img src={previewUrl} alt="Preview" className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-200" />
                        {/* Hover Overlay with Trash Icon */}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-200">
                          <button
                            type="button"
                            onClick={handleRemoveImage}
                            className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-full transition-transform transform hover:scale-110 shadow-md cursor-pointer"
                            title="Hapus gambar"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>

                      {/* Action buttons & status beside preview */}
                      <div className="flex flex-col gap-2 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <button 
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#C8A36E]/10 text-[#C8A36E] hover:bg-[#C8A36E]/20 text-xs font-semibold cursor-pointer transition-colors shadow-sm"
                          >
                            <UploadCloud size={14} />
                            Ganti Gambar
                          </button>
                          <button
                            type="button"
                            onClick={handleRemoveImage}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold cursor-pointer transition-colors"
                          >
                            <Trash2 size={14} />
                            Hapus
                          </button>
                        </div>
                        <p className="text-[11px] text-gray-500 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block"></span>
                          {selectedFile ? "Poster 4:5 baru siap disimpan" : "Poster karir tersimpan"}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full border-2 border-dashed border-gray-200 hover:border-[#C8A36E] bg-gray-50/70 hover:bg-[#C8A36E]/5 rounded-2xl p-4 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all group"
                    >
                      <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center text-gray-400 group-hover:text-[#C8A36E] group-hover:scale-110 transition-all">
                        <UploadCloud size={18} />
                      </div>
                      <span className="text-xs font-700 text-gray-700 group-hover:text-[#362321]">
                        Upload Poster / Gambar Posisi
                      </span>
                      <span className="text-[11px] text-gray-400">
                        Format JPG/PNG • Otomatis dipotong rasio 4:5 (Poster)
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-600 text-gray-500 mb-2">Persyaratan / Kualifikasi</label>
                  <ul className="flex flex-col gap-2 mb-3">
                    {editingCareer.requirements?.map((req, i) => (
                      <li key={i} className="flex items-start gap-2 bg-gray-50 p-2 rounded-lg border border-gray-100">
                        <span className="flex-1 text-sm text-gray-700">{req}</span>
                        <button type="button" onClick={() => handleRemoveReq(i)} className="text-red-500 hover:text-red-700 p-1">
                          <X size={14} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="p-5 py-4 border-t border-gray-100 bg-white shrink-0 shadow-[0_-10px_20px_rgba(0,0,0,0.03)] z-20 flex gap-2">
              <input
                type="text"
                value={reqInput}
                onChange={(e) => setReqInput(e.target.value)}
                onKeyDown={(e) => { if(e.key === "Enter") { e.preventDefault(); handleAddReq(); } }}
                placeholder="Tambah persyaratan (cth: Minimal S1)"
                className="flex-1 px-3 py-2 rounded-xl border border-gray-200 outline-none focus:border-[#C8A36E] text-sm shadow-sm"
              />
              <button
                type="button"
                onClick={handleAddReq}
                className="px-4 py-2 rounded-xl text-sm font-600 text-white bg-gray-800 hover:bg-gray-700 shadow-sm"
              >
                Tambah
              </button>
            </div>

              <div className="p-5 border-t border-gray-100 flex justify-end gap-2 bg-gray-50 shrink-0">
                <button
                  type="button"
                  onClick={() => setEditingCareer(null)}
                  className="px-4 py-2 rounded-xl text-sm font-600 text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-2 rounded-xl text-sm font-700 text-white bg-[#C8A36E] hover:opacity-90 disabled:opacity-50 flex items-center gap-2 transition-opacity"
                >
                  <Save size={16} />
                  {isLoading ? "Menyimpan..." : "Simpan Posisi"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Image Cropper Modal (4:5 Ratio for Career Poster) */}
      <ImageCropperModal
        isOpen={isCropperOpen}
        imageSrc={cropperSource}
        fileName={cropperFileName}
        aspectRatio={4 / 5}
        aspectRatioLabel="4:5 (Poster)"
        title="Atur Poster Lowongan Karir (4:5)"
        onCropComplete={handleCropComplete}
        onCancel={handleCropCancel}
      />
    </div>
  );
}
