"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Building2, 
  MapPin, 
  Clock, 
  Phone, 
  Plus, 
  Edit3, 
  Trash2, 
  UploadCloud, 
  X, 
  Check, 
  Sparkles, 
  Shield, 
  Globe,
  ImageIcon,
  CheckCircle,
  AlertCircle,
  BookOpen,
} from "lucide-react";
import { slugifyBranchName, type BranchConfig } from "@/lib/branches";
import BranchGuideModal from "../cabang/BranchGuideModal";
import ImageCropperModal from "@/components/ui/ImageCropperModal";

async function uploadImageFile(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });
  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.error || "Gagal mengunggah gambar ke server");
  }
  return data.url;
}

interface Props {
  initialBranches: BranchConfig[];
}

const PRESET_FACILITIES = [
  "Slow Pour-Over Bar",
  "Micro-Batch Roastery",
  "Fiber Wi-Fi & Workspaces",
  "Pet-Friendly Garden",
  "Quiet Meeting Room",
  "Nitro Cold Brew on Tap",
  "Artisanal Bakery Pairing",
  "Outdoor Veranda",
  "Quick Brew Pick-up",
  "Power Plug / Colokan",
  "AC Dingin & Nyaman",
  "Area Belajar / Co-Working",
];

interface GallerySlot {
  url: string;
  file: File | null;
}

export default function BranchSettings({ initialBranches }: Props) {
  const [branches, setBranches] = useState<BranchConfig[]>(initialBranches);
  const [editingBranch, setEditingBranch] = useState<Partial<BranchConfig> | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" | "" }>({ text: "", type: "" });
  
  // 1 Main Image upload state
  const [mainFile, setMainFile] = useState<File | null>(null);
  const [mainPreview, setMainPreview] = useState<string>("");

  // 4 Additional Gallery slots state
  const [gallerySlots, setGallerySlots] = useState<GallerySlot[]>([
    { url: "", file: null },
    { url: "", file: null },
    { url: "", file: null },
    { url: "", file: null },
  ]);

  // Something special highlight image state
  const [highlightFile, setHighlightFile] = useState<File | null>(null);
  const [highlightPreview, setHighlightPreview] = useState<string>("");

  // Image Cropper State (16:9 Landscape)
  const [isCropperOpen, setIsCropperOpen] = useState(false);
  const [cropperSource, setCropperSource] = useState<string | null>(null);
  const [cropperFileName, setCropperFileName] = useState("branch-photo.jpg");
  const [cropperTarget, setCropperTarget] = useState<
    | { type: "main" }
    | { type: "gallery"; index: number }
    | { type: "highlight" }
    | null
  >(null);

  const [customFacility, setCustomFacility] = useState<string>("");

  const handleEditClick = (branch: BranchConfig) => {
    setEditingBranch({ ...branch });
    setIsCreating(false);
    setMessage({ text: "", type: "" });

    // Initialize 1 main image
    setMainFile(null);
    setMainPreview(branch.imageUrl || "");

    // Initialize 4 gallery slots
    const existing = branch.galleryImages || [];
    setGallerySlots([
      { url: existing[0] || "", file: null },
      { url: existing[1] || "", file: null },
      { url: existing[2] || "", file: null },
      { url: existing[3] || "", file: null },
    ]);

    // Initialize highlight image
    setHighlightFile(null);
    setHighlightPreview(branch.specialHighlight?.imageUrl || "");

    setCustomFacility("");
  };

  const handleCreateClick = () => {
    setEditingBranch({
      id: `branch_${Date.now()}`,
      slug: "",
      name: "",
      color: "#007042",
      address: "",
      city: "Jakarta",
      phone: "6281234567890",
      managerName: "",
      managerPhone: "",
      employeeCount: 4,
      loginId: `cabang_${branches.length + 1}`,
      password: "cabang123",
      imageUrl: "",
      googleMapsUrl: "",
      openingHours: "07:00 – 23:00 WIB",
      facilities: ["Slow Pour-Over Bar", "Fiber Wi-Fi & Workspaces", "Pet-Friendly Garden"],
      status: "ACTIVE",
      description: "",
      specialHighlight: {
        title: "",
        badge: "Sanctuary Specialty",
        description: "",
        imageUrl: "",
      },
      galleryImages: [],
    });
    setIsCreating(true);
    setMessage({ text: "", type: "" });

    setMainFile(null);
    setMainPreview("");

    setGallerySlots([
      { url: "", file: null },
      { url: "", file: null },
      { url: "", file: null },
      { url: "", file: null },
    ]);

    setHighlightFile(null);
    setHighlightPreview("");
    setCustomFacility("");
  };

  // Main Image Handlers
  const handleMainFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCropperFileName(file.name);
    setCropperTarget({ type: "main" });
    const reader = new FileReader();
    reader.onload = () => {
      setCropperSource(reader.result as string);
      setIsCropperOpen(true);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleRemoveMainImage = () => {
    setMainFile(null);
    setMainPreview("");
    setEditingBranch((prev) => (prev ? { ...prev, imageUrl: "" } : null));
    const input = document.getElementById("branch-main-file-input") as HTMLInputElement;
    if (input) input.value = "";
  };

  // Gallery Slot Handlers (Slot 0 - 3)
  const handleGallerySlotFileChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCropperFileName(file.name);
    setCropperTarget({ type: "gallery", index });
    const reader = new FileReader();
    reader.onload = () => {
      setCropperSource(reader.result as string);
      setIsCropperOpen(true);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleRemoveGallerySlot = (index: number) => {
    setGallerySlots((prev) => {
      const next = [...prev];
      next[index] = { url: "", file: null };
      return next;
    });
    const input = document.getElementById(`gallery-slot-input-${index}`) as HTMLInputElement;
    if (input) input.value = "";
  };

  // Highlight Image Handlers
  const handleHighlightFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCropperFileName(file.name);
    setCropperTarget({ type: "highlight" });
    const reader = new FileReader();
    reader.onload = () => {
      setCropperSource(reader.result as string);
      setIsCropperOpen(true);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleRemoveHighlightImage = () => {
    setHighlightFile(null);
    setHighlightPreview("");
    setEditingBranch((prev) =>
      prev
        ? {
            ...prev,
            specialHighlight: prev.specialHighlight
              ? { ...prev.specialHighlight, imageUrl: "" }
              : undefined,
          }
        : null
    );
    const input = document.getElementById("branch-highlight-file-input") as HTMLInputElement;
    if (input) input.value = "";
  };

  const handleCropComplete = (croppedBlob: Blob, croppedFile: File) => {
    if (!cropperTarget) return;

    const preview = URL.createObjectURL(croppedBlob);

    if (cropperTarget.type === "main") {
      setMainFile(croppedFile);
      setMainPreview(preview);
    } else if (cropperTarget.type === "gallery") {
      const idx = cropperTarget.index;
      setGallerySlots((prev) => {
        const next = [...prev];
        next[idx] = { url: preview, file: croppedFile };
        return next;
      });
    } else if (cropperTarget.type === "highlight") {
      setHighlightFile(croppedFile);
      setHighlightPreview(preview);
    }

    setIsCropperOpen(false);
    setCropperSource(null);
    setCropperTarget(null);
  };

  const handleCropCancel = () => {
    setIsCropperOpen(false);
    setCropperSource(null);
    setCropperTarget(null);
  };

  // Facilities Toggle
  const toggleFacility = (facility: string) => {
    if (!editingBranch) return;
    const currentFacilities = editingBranch.facilities || [];
    if (currentFacilities.includes(facility)) {
      setEditingBranch({
        ...editingBranch,
        facilities: currentFacilities.filter((f) => f !== facility),
      });
    } else {
      setEditingBranch({
        ...editingBranch,
        facilities: [...currentFacilities, facility],
      });
    }
  };

  const addCustomFacility = () => {
    if (!customFacility.trim() || !editingBranch) return;
    const trimmed = customFacility.trim();
    const currentFacilities = editingBranch.facilities || [];
    if (!currentFacilities.includes(trimmed)) {
      setEditingBranch({
        ...editingBranch,
        facilities: [...currentFacilities, trimmed],
      });
    }
    setCustomFacility("");
  };

  const removeFacility = (facilityToRemove: string) => {
    if (!editingBranch) return;
    const currentFacilities = editingBranch.facilities || [];
    setEditingBranch({
      ...editingBranch,
      facilities: currentFacilities.filter((f) => f !== facilityToRemove),
    });
  };

  // Save changes
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBranch || !editingBranch.name) {
      setMessage({ text: "Nama cabang wajib diisi", type: "error" });
      return;
    }

    setIsLoading(true);
    setMessage({ text: "", type: "" });

    try {
      // 1. Process Main Image
      let finalImageUrl = editingBranch.imageUrl || "";
      if (mainFile) {
        finalImageUrl = await uploadImageFile(mainFile);
      } else if (!mainPreview) {
        finalImageUrl = "";
      }

      // 2. Process 4 Gallery Images
      const finalGalleryImages: string[] = [];
      for (let i = 0; i < 4; i++) {
        const slot = gallerySlots[i];
        if (slot.file) {
          const uploadedUrl = await uploadImageFile(slot.file);
          finalGalleryImages.push(uploadedUrl);
        } else if (slot.url && !slot.url.startsWith("blob:")) {
          finalGalleryImages.push(slot.url);
        }
      }

      // 3. Process Highlight Image
      let finalHighlightImageUrl = editingBranch.specialHighlight?.imageUrl || "";
      if (highlightFile) {
        finalHighlightImageUrl = await uploadImageFile(highlightFile);
      } else if (!highlightPreview) {
        finalHighlightImageUrl = "";
      }

      const branchPayload: BranchConfig = {
        id: editingBranch.id || `branch_${Date.now()}`,
        slug: editingBranch.slug ? slugifyBranchName(editingBranch.slug) : slugifyBranchName(editingBranch.name || ""),
        name: editingBranch.name,
        color: editingBranch.color || "#007042",
        address: editingBranch.address || "",
        city: editingBranch.city || "Jakarta",
        phone: editingBranch.phone || "",
        managerName: editingBranch.managerName || "",
        managerPhone: editingBranch.managerPhone || "",
        employeeCount: Number(editingBranch.employeeCount) || 0,
        loginId: editingBranch.loginId || editingBranch.id || "",
        password: editingBranch.password || "cabang123",
        imageUrl: finalImageUrl,
        googleMapsUrl: editingBranch.googleMapsUrl || "",
        openingHours: editingBranch.openingHours || "07:00 – 23:00 WIB",
        facilities: editingBranch.facilities || [],
        status: (editingBranch.status as "ACTIVE" | "COMING_SOON") || "ACTIVE",
        description: editingBranch.description || "",
        specialHighlight: editingBranch.specialHighlight?.title
          ? {
              title: editingBranch.specialHighlight.title,
              badge: editingBranch.specialHighlight.badge || "Sanctuary Specialty",
              description: editingBranch.specialHighlight.description || "",
              imageUrl: finalHighlightImageUrl,
            }
          : undefined,
        galleryImages: finalGalleryImages,
      };

      if (isCreating) {
        const res = await fetch("/api/settings/branches", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(branchPayload),
        });

        if (!res.ok) throw new Error("Gagal menambahkan cabang baru");
        const saved = await res.json();
        setBranches((prev) => [...prev, saved]);
        setMessage({ text: "Cabang baru berhasil ditambahkan!", type: "success" });
      } else {
        const res = await fetch(`/api/settings/branches/${branchPayload.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(branchPayload),
        });

        if (!res.ok) throw new Error("Gagal memperbarui cabang");
        const updated = await res.json();
        setBranches((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
        setMessage({ text: "Data cabang dan foto berhasil disimpan!", type: "success" });
      }

      setEditingBranch(null);
      setIsCreating(false);
      setMainFile(null);
      setMainPreview("");
      setHighlightFile(null);
      setHighlightPreview("");
      setGallerySlots([
        { url: "", file: null },
        { url: "", file: null },
        { url: "", file: null },
        { url: "", file: null },
      ]);
    } catch (err: any) {
      console.error(err);
      setMessage({ text: err.message || "Terjadi kesalahan saat menyimpan", type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus cabang "${name}"?`)) return;

    try {
      const res = await fetch(`/api/settings/branches/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Gagal menghapus cabang");
      setBranches((prev) => prev.filter((b) => b.id !== id));
      setMessage({ text: `Cabang "${name}" berhasil dihapus.`, type: "success" });
    } catch (err: any) {
      console.error(err);
      setMessage({ text: err.message || "Gagal menghapus cabang", type: "error" });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="text-[#C8A36E]" size={24} />
            <h2 className="text-xl font-700 text-[#362321]">Kelola Cabang & Outlet</h2>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Upload foto utama toko (1 foto) dan galeri suasana (4 foto), atur jam buka, fasilitas, dan keistimewaan cabang.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => setIsGuideModalOpen(true)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#C8A36E]/40 bg-amber-50/60 text-[#362321] hover:text-[#845d28] hover:border-[#C8A36E] hover:bg-amber-100/60 text-sm font-600 transition-all shadow-xs"
            title="Buka panduan lengkap pengelolaan cabang & SOP kasir"
          >
            <BookOpen size={16} className="text-[#C8A36E]" />
            Panduan Cabang
          </button>
          <button
            onClick={handleCreateClick}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-600 transition-all shadow-md hover:shadow-lg active:scale-95"
            style={{ background: "#A60A0C" }}
          >
            <Plus size={16} /> Tambah Cabang Baru
          </button>
        </div>
      </div>

      <BranchGuideModal
        isOpen={isGuideModalOpen}
        onClose={() => setIsGuideModalOpen(false)}
      />

      {/* Global alert message */}
      {message.text && (
        <div
          className={`p-4 rounded-xl flex items-center gap-3 text-sm font-500 transition-all ${
            message.type === "success"
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {message.type === "success" ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
          <span>{message.text}</span>
          <button onClick={() => setMessage({ text: "", type: "" })} className="ml-auto text-gray-400 hover:text-gray-600">
            <X size={16} />
          </button>
        </div>
      )}

      {/* Branch list grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {branches.map((branch) => (
          <div
            key={branch.id}
            className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              {/* Storefront Image preview (16:9 Landscape) */}
              <div className="relative aspect-video w-full bg-stone-100 overflow-hidden">
                {branch.imageUrl ? (
                  <Image
                    src={branch.imageUrl}
                    alt={branch.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 bg-stone-50">
                    <Building2 size={40} className="mb-1 text-gray-300" />
                    <span className="text-xs font-500">Belum ada foto outlet</span>
                  </div>
                )}

                {/* Status Badge */}
                <div className="absolute top-3 left-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-700 shadow-md ${
                      branch.status === "COMING_SOON"
                        ? "bg-amber-500 text-white"
                        : "bg-emerald-600 text-white"
                    }`}
                  >
                    {branch.status === "COMING_SOON" ? "⏳ Segera Hadir" : "🟢 Buka Sekarang"}
                  </span>
                </div>

                {/* Branch ID & Color dot */}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-600 text-gray-700 flex items-center gap-1.5 shadow-sm">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block"
                    style={{ backgroundColor: branch.color || "#C8A36E" }}
                  />
                  <span>{branch.id}</span>
                </div>
              </div>

              {/* Branch Details */}
              <div className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-700 text-lg text-[#362321]">{branch.name}</h3>
                    <div className="text-xs text-stone-500">{branch.city || "Makassar"}</div>
                  </div>
                  <button
                    onClick={() => handleEditClick(branch)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-600 rounded-xl text-[#362321] bg-stone-100 hover:bg-[#C8A36E]/20 transition-colors"
                  >
                    <Edit3 size={13} /> Edit Outlet
                  </button>
                </div>

                {branch.specialHighlight?.title && (
                  <div className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-200/60 text-xs text-amber-900 flex items-start gap-2">
                    <Sparkles size={14} className="text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-700">{branch.specialHighlight.title}</span>
                      <p className="text-[11px] text-amber-800 line-clamp-1 mt-0.5">
                        {branch.specialHighlight.description}
                      </p>
                    </div>
                  </div>
                )}

                <div className="space-y-1.5 text-xs text-gray-600">
                  <div className="flex items-start gap-2">
                    <MapPin size={14} className="text-[#C8A36E] flex-shrink-0 mt-0.5" />
                    <span className="line-clamp-1">{branch.address || "Belum ada alamat terdaftar"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-[#C8A36E] flex-shrink-0" />
                    <span>{branch.openingHours || "07:00 - 23:00 WITA"}</span>
                  </div>
                </div>

                {/* Additional gallery count badge */}
                <div className="pt-2 flex items-center gap-2 text-xs text-stone-500">
                  <ImageIcon size={14} className="text-[#C8A36E]" />
                  <span>
                    {(branch.galleryImages || []).length} / 4 Foto Galeri Tambahan
                  </span>
                </div>
              </div>
            </div>

            {/* Card Action Footer */}
            <div className="px-5 py-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 bg-stone-50/60">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/branches/${branch.slug || branch.id}`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-700 rounded-xl text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-all shadow-xs"
                  title="Lihat halaman publik sanctuary ini di /branches/[slug]"
                >
                  <Globe size={13} className="text-[#007042]" />
                  <span>Lihat Web (/branches/{branch.slug || branch.id})</span>
                </Link>
                <Link
                  href={`/admin/cabang/${branch.slug || branch.id}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-700 rounded-xl text-white bg-[#1E3932] hover:bg-black transition-colors shadow-xs"
                >
                  <Building2 size={13} /> Dashboard Cabang
                </Link>
                <button
                  onClick={() => handleEditClick(branch)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-600 rounded-xl text-stone-700 bg-white border border-stone-200 hover:bg-stone-50 transition-colors shadow-xs"
                >
                  <Edit3 size={13} /> Edit Outlet
                </button>
              </div>

              <button
                onClick={() => handleDelete(branch.id, branch.name)}
                className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors ml-auto"
                title={`Hapus Cabang ${branch.name}`}
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit / Create Modal */}
      {editingBranch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-gray-100 flex items-center justify-between z-10">
              <div>
                <h3 className="font-700 text-lg text-[#362321]">
                  {isCreating ? "Tambah Cabang Baru" : `Edit Cabang: ${editingBranch.name}`}
                </h3>
                <p className="text-xs text-gray-500">
                  Upload foto utama toko dan 4 foto galeri untuk halaman publik{" "}
                  <strong className="text-[#007042]">/branches/{editingBranch.slug || editingBranch.id}</strong>
                </p>
              </div>
              <button
                onClick={() => setEditingBranch(null)}
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSave} className="p-6 space-y-6">
              
              {/* Modal Error Alert */}
              {message.text && message.type === "error" && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-500 flex items-center gap-2">
                  <AlertCircle size={16} className="flex-shrink-0 text-red-600" />
                  <span className="flex-1">{message.text}</span>
                  <button
                    type="button"
                    onClick={() => setMessage({ text: "", type: "" })}
                    className="p-1 hover:bg-red-100 rounded-lg text-red-400 hover:text-red-700 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              )}
              
              {/* SECTION 1: 1 FOTO UTAMA TOKO (FILE UPLOAD ONLY, NO URL INPUT) */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-700 text-[#362321] uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-[#A60A0C] text-white flex items-center justify-center text-[10px] font-800">1</span>
                    Foto Utama Toko (Landscape 16:9)
                  </label>
                  <span className="text-[11px] text-stone-500">Wajib 1 Foto</span>
                </div>

                {mainPreview ? (
                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-gray-200 bg-stone-100 shadow-inner group">
                    <Image src={mainPreview} alt="Foto Utama Toko" fill className="object-cover" />
                    
                    {/* Red Delete Button */}
                    <button
                      type="button"
                      onClick={handleRemoveMainImage}
                      className="absolute top-3 right-3 bg-red-600 text-white p-2.5 rounded-full shadow-lg hover:bg-red-700 active:scale-95 transition-all"
                      title="Hapus Foto Utama Ini"
                    >
                      <X size={18} />
                    </button>
                    <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-500">
                      Foto Utama Aktif
                    </div>
                  </div>
                ) : (
                  <div className="relative aspect-video w-full rounded-2xl border-2 border-dashed border-gray-300 hover:border-[#C8A36E] transition-all bg-stone-50 flex flex-col items-center justify-center cursor-pointer group">
                    <input
                      id="branch-main-file-input"
                      type="file"
                      accept="image/*"
                      onChange={handleMainFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <div className="w-12 h-12 rounded-full bg-stone-100 group-hover:bg-[#C8A36E]/20 text-[#C8A36E] flex items-center justify-center mb-2 transition-colors">
                      <UploadCloud size={26} />
                    </div>
                    <span className="text-sm font-600 text-[#362321]">Pilih Foto Utama dari Perangkat</span>
                    <span className="text-xs text-gray-400 mt-0.5">PNG, JPG, JPEG, WebP (Rekomendasi 1200x675)</span>
                  </div>
                )}
              </div>

              {/* SECTION 2: 4 FOTO TAMBAHAN GALERI OUTLET (FILE UPLOAD ONLY, 4 SLOTS, NO URL INPUT) */}
              <div className="p-4 rounded-2xl bg-stone-50/80 border border-stone-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-700 text-[#362321] uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-[#C8A36E] text-white flex items-center justify-center text-[10px] font-800">4</span>
                    Galeri Foto Tambahan Outlet (Maksimal 4 Foto)
                  </label>
                  <span className="text-[11px] text-stone-500 font-500">
                    {gallerySlots.filter((s) => s.url).length} / 4 Terisi
                  </span>
                </div>
                <p className="text-[11px] text-stone-500 leading-relaxed">
                  Upload foto suasana, display roti, counter kasir, atau tempat duduk. Foto ini akan tampil di galeri /branches/{editingBranch.id}.
                </p>

                {/* 4 Photo Slots Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  {gallerySlots.map((slot, i) => (
                    <div key={i} className="flex flex-col gap-1.5">
                      <span className="text-[11px] font-600 text-stone-600 text-center">
                        Foto {i + 1}
                      </span>
                      
                      {slot.url ? (
                        <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-stone-200 bg-stone-100 shadow-sm group">
                          <Image src={slot.url} alt={`Galeri ${i + 1}`} fill className="object-cover" />
                          <button
                            type="button"
                            onClick={() => handleRemoveGallerySlot(i)}
                            className="absolute top-2 right-2 bg-red-600 text-white p-1.5 rounded-full shadow-md hover:bg-red-700 active:scale-95 transition-all"
                            title={`Hapus Foto ${i + 1}`}
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ) : (
                        <div className="relative aspect-video w-full rounded-2xl border-2 border-dashed border-gray-300 hover:border-[#C8A36E] transition-all bg-white flex flex-col items-center justify-center cursor-pointer group">
                          <input
                            id={`gallery-slot-input-${i}`}
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleGallerySlotFileChange(i, e)}
                            className="absolute inset-0 opacity-0 cursor-pointer"
                          />
                          <div className="w-8 h-8 rounded-full bg-stone-100 group-hover:bg-[#C8A36E]/20 text-[#C8A36E] flex items-center justify-center mb-1 transition-colors">
                            <Plus size={16} />
                          </div>
                          <span className="text-[11px] font-600 text-stone-700 text-center px-1">
                            + Upload
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 3: SOMETHING SPECIAL FOR THIS BRANCH (FILE UPLOAD ONLY, NO URL INPUT) */}
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-amber-600" />
                  <span className="text-xs font-700 text-[#362321] uppercase tracking-wider">
                    Keistimewaan Khusus Cabang Ini (Something Special)
                  </span>
                </div>
                <p className="text-[11px] text-stone-600">
                  Tampilkan promo khusus, signature menu, atau suasana unik yang hanya ada di cabang ini.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-600 text-gray-700 mb-1">Judul Keistimewaan</label>
                    <input
                      type="text"
                      value={editingBranch.specialHighlight?.title || ""}
                      onChange={(e) =>
                        setEditingBranch({
                          ...editingBranch,
                          specialHighlight: {
                            ...editingBranch.specialHighlight,
                            title: e.target.value,
                            badge: editingBranch.specialHighlight?.badge || "Spesial",
                            description: editingBranch.specialHighlight?.description || "",
                          },
                        })
                      }
                      placeholder="Contoh: Gelato Corner & 12 Topping"
                      className="w-full text-xs px-3 py-2 rounded-xl border border-gray-200 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-600 text-gray-700 mb-1">Badge / Label</label>
                    <input
                      type="text"
                      value={editingBranch.specialHighlight?.badge || ""}
                      onChange={(e) =>
                        setEditingBranch({
                          ...editingBranch,
                          specialHighlight: {
                            ...editingBranch.specialHighlight,
                            title: editingBranch.specialHighlight?.title || "",
                            badge: e.target.value,
                            description: editingBranch.specialHighlight?.description || "",
                          },
                        })
                      }
                      placeholder="Contoh: Favorit Mahasiswa / Promo"
                      className="w-full text-xs px-3 py-2 rounded-xl border border-gray-200 bg-white"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-600 text-gray-700 mb-1">Deskripsi Keistimewaan</label>
                    <textarea
                      rows={2}
                      value={editingBranch.specialHighlight?.description || ""}
                      onChange={(e) =>
                        setEditingBranch({
                          ...editingBranch,
                          specialHighlight: {
                            ...editingBranch.specialHighlight,
                            title: editingBranch.specialHighlight?.title || "",
                            badge: editingBranch.specialHighlight?.badge || "Spesial",
                            description: e.target.value,
                          },
                        })
                      }
                      placeholder="Jelaskan keistimewaan cabang ini secara menarik..."
                      className="w-full text-xs px-3 py-2 rounded-xl border border-gray-200 bg-white"
                    />
                  </div>

                  {/* Highlight Image (Upload file only, with delete button) */}
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-600 text-gray-700 mb-1">
                      Foto Keistimewaan
                    </label>
                    {highlightPreview ? (
                      <div className="flex items-center gap-3 p-2 bg-white rounded-xl border border-gray-200">
                        <div className="relative w-14 h-14 rounded-lg overflow-hidden border border-stone-200 flex-shrink-0">
                          <Image src={highlightPreview} alt="Highlight" fill className="object-cover" />
                        </div>
                        <span className="text-xs text-stone-600 font-500">Foto Keistimewaan Terpasang</span>
                        <button
                          type="button"
                          onClick={handleRemoveHighlightImage}
                          className="ml-auto p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Hapus Foto Keistimewaan"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <div className="relative py-3 px-4 rounded-xl border border-dashed border-gray-300 hover:border-[#C8A36E] bg-white flex items-center justify-center gap-2 cursor-pointer">
                        <input
                          id="branch-highlight-file-input"
                          type="file"
                          accept="image/*"
                          onChange={handleHighlightFileChange}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                        <UploadCloud size={16} className="text-[#C8A36E]" />
                        <span className="text-xs font-500 text-stone-700">Pilih Foto Keistimewaan dari Perangkat</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* SECTION 4: BASIC STORE INFORMATION */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-600 text-gray-700 mb-1">Nama Cabang / Sanctuary *</label>
                  <input
                    type="text"
                    required
                    value={editingBranch.name || ""}
                    onChange={(e) => setEditingBranch({ ...editingBranch, name: e.target.value })}
                    placeholder="Contoh: Flagship Lab & Roastery"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#007042]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-600 text-gray-700 mb-1">URL Slug Publik (/branches/[slug])</label>
                  <div className="flex items-center rounded-xl border border-gray-200 overflow-hidden focus-within:border-[#007042]">
                    <span className="bg-stone-100 px-3 py-2.5 text-xs text-stone-500 font-500 border-r border-gray-200">
                      /branches/
                    </span>
                    <input
                      type="text"
                      value={editingBranch.slug || ""}
                      onChange={(e) => setEditingBranch({ ...editingBranch, slug: e.target.value })}
                      placeholder="flagship-lab"
                      className="w-full text-sm px-3 py-2.5 focus:outline-none font-600 text-[#007042]"
                    />
                  </div>
                  <span className="text-[11px] text-stone-500 mt-1 block">
                    Menghubungkan cabang ini ke halaman publik: <strong>/branches/{editingBranch.slug || "nama-slug"}</strong>
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-600 text-gray-700 mb-1">Status Outlet</label>
                  <select
                    value={editingBranch.status || "ACTIVE"}
                    onChange={(e) =>
                      setEditingBranch({
                        ...editingBranch,
                        status: e.target.value as "ACTIVE" | "COMING_SOON",
                      })
                    }
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#C8A36E] bg-white"
                  >
                    <option value="ACTIVE">🟢 Buka Sekarang (Aktif)</option>
                    <option value="COMING_SOON">⏳ Segera Hadir (Coming Soon)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-600 text-gray-700 mb-1">Kota / Wilayah</label>
                  <input
                    type="text"
                    value={editingBranch.city || ""}
                    onChange={(e) => setEditingBranch({ ...editingBranch, city: e.target.value })}
                    placeholder="Contoh: Makassar"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#C8A36E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-600 text-gray-700 mb-1">Jam Operasional</label>
                  <input
                    type="text"
                    value={editingBranch.openingHours || ""}
                    onChange={(e) => setEditingBranch({ ...editingBranch, openingHours: e.target.value })}
                    placeholder="Contoh: 07:00 - 23:00 WITA"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#C8A36E]"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-600 text-gray-700 mb-1">Alamat Lengkap</label>
                  <textarea
                    rows={2}
                    value={editingBranch.address || ""}
                    onChange={(e) => setEditingBranch({ ...editingBranch, address: e.target.value })}
                    placeholder="Alamat lengkap toko..."
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#C8A36E]"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-600 text-gray-700 mb-1">Link Google Maps (Petunjuk Arah)</label>
                  <input
                    type="url"
                    value={editingBranch.googleMapsUrl || ""}
                    onChange={(e) => setEditingBranch({ ...editingBranch, googleMapsUrl: e.target.value })}
                    placeholder="https://maps.google.com/?q=..."
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#C8A36E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-600 text-gray-700 mb-1">Nomor WhatsApp Cabang</label>
                  <input
                    type="text"
                    value={editingBranch.phone || ""}
                    onChange={(e) => setEditingBranch({ ...editingBranch, phone: e.target.value })}
                    placeholder="Contoh: 628553215888"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#C8A36E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-600 text-gray-700 mb-1">Warna Aksen Brand</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={editingBranch.color || "#C8A36E"}
                      onChange={(e) => setEditingBranch({ ...editingBranch, color: e.target.value })}
                      className="w-10 h-10 rounded-xl cursor-pointer border border-gray-200 p-0.5"
                    />
                    <input
                      type="text"
                      value={editingBranch.color || "#C8A36E"}
                      onChange={(e) => setEditingBranch({ ...editingBranch, color: e.target.value })}
                      className="flex-1 text-sm px-3.5 py-2 rounded-xl border border-gray-200 font-mono"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-600 text-gray-700 mb-1">Deskripsi Singkat Outlet</label>
                  <textarea
                    rows={2}
                    value={editingBranch.description || ""}
                    onChange={(e) => setEditingBranch({ ...editingBranch, description: e.target.value })}
                    placeholder="Ceritakan keistimewaan cabang ini, suasana, atau highlight menu..."
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#C8A36E]"
                  />
                </div>
              </div>

              {/* SECTION 5: FACILITIES & AMENITIES */}
              <div className="border-t border-gray-100 pt-5 space-y-4">
                <div>
                  <label className="block text-xs font-700 text-[#362321] uppercase tracking-wider mb-1">
                    Fasilitas & Keunggulan Outlet
                  </label>
                  <p className="text-[11px] text-gray-500">
                    Fasilitas yang dipilih akan tampil di halaman publik detail cabang. Anda dapat menambah fasilitas kustom atau memilih rekomendasi di bawah.
                  </p>
                </div>

                {/* 1. Active Facilities with dedicated delete buttons */}
                <div>
                  <span className="block text-[11px] font-600 text-gray-700 mb-2">
                    Fasilitas Aktif di Cabang Ini (Klik tombol ✕ untuk menghapus):
                  </span>
                  {(editingBranch.facilities || []).length > 0 ? (
                    <div className="flex flex-wrap gap-2 p-3 bg-stone-50 rounded-2xl border border-stone-200/80">
                      {(editingBranch.facilities || []).map((f) => (
                        <span
                          key={f}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-600 bg-[#C8A36E] text-white shadow-xs animate-in fade-in"
                        >
                          <Check size={12} className="stroke-[3]" />
                          <span>{f}</span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              removeFacility(f);
                            }}
                            className="ml-1 p-0.5 rounded-full hover:bg-black/25 text-white/90 hover:text-white transition-colors"
                            title={`Hapus fasilitas ${f}`}
                          >
                            <X size={12} className="stroke-[2.5]" />
                          </button>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="p-3 text-center text-xs text-stone-400 italic bg-stone-50 rounded-2xl border border-dashed border-stone-200">
                      Belum ada fasilitas yang dipilih. Tambahkan fasilitas kustom atau pilih dari rekomendasi di bawah.
                    </div>
                  )}
                </div>

                {/* 2. Add Custom Facility Input */}
                <div>
                  <span className="block text-[11px] font-600 text-gray-700 mb-1.5">
                    Tambah Fasilitas Baru / Kustom:
                  </span>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={customFacility}
                      onChange={(e) => setCustomFacility(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addCustomFacility();
                        }
                      }}
                      placeholder="Ketik fasilitas baru (contoh: Playground Anak, Smoking Area, Rooftop)..."
                      className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#C8A36E]"
                    />
                    <button
                      type="button"
                      onClick={addCustomFacility}
                      className="px-4 py-2.5 bg-[#362321] hover:bg-[#251716] text-white text-xs font-600 rounded-xl transition-colors shadow-xs flex items-center gap-1.5 flex-shrink-0"
                    >
                      <Plus size={14} />
                      Tambah
                    </button>
                  </div>
                </div>

                {/* 3. Preset Suggestions (Unselected) */}
                {PRESET_FACILITIES.filter((p) => !(editingBranch.facilities || []).includes(p)).length > 0 && (
                  <div>
                    <span className="block text-[11px] font-600 text-gray-500 mb-2">
                      Pilihan Rekomendasi Cepat (Klik untuk langsung menambahkan):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {PRESET_FACILITIES.filter(
                        (p) => !(editingBranch.facilities || []).includes(p)
                      ).map((p) => (
                        <button
                          type="button"
                          key={p}
                          onClick={() => toggleFacility(p)}
                          className="px-2.5 py-1 rounded-full text-xs font-500 bg-gray-100 hover:bg-[#C8A36E]/15 text-gray-600 hover:text-[#362321] transition-all flex items-center gap-1 border border-gray-200/60"
                        >
                          <Plus size={11} className="text-gray-400" />
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* SECTION 6: POS & INTERNAL CREDENTIALS */}
              <div className="border-t border-gray-100 pt-5 bg-stone-50/70 -mx-6 -mb-6 p-6 rounded-b-3xl">
                <div className="flex items-center gap-2 mb-3">
                  <Shield size={16} className="text-[#A60A0C]" />
                  <span className="text-xs font-700 text-[#362321] uppercase tracking-wider">
                    Pengaturan Kasir POS & Akun Cabang
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                  <div>
                    <label className="block text-[11px] font-600 text-gray-600 mb-1">Login ID Kasir</label>
                    <input
                      type="text"
                      value={editingBranch.loginId || ""}
                      onChange={(e) => setEditingBranch({ ...editingBranch, loginId: e.target.value })}
                      placeholder="cabang1"
                      className="w-full text-xs px-3 py-2 rounded-lg border border-gray-200 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-600 text-gray-600 mb-1">Password Kasir</label>
                    <input
                      type="text"
                      value={editingBranch.password || ""}
                      onChange={(e) => setEditingBranch({ ...editingBranch, password: e.target.value })}
                      placeholder="cabang123"
                      className="w-full text-xs px-3 py-2 rounded-lg border border-gray-200 bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
                  <div>
                    <label className="block text-[11px] font-600 text-gray-600 mb-1">Nama Manager</label>
                    <input
                      type="text"
                      value={editingBranch.managerName || ""}
                      onChange={(e) => setEditingBranch({ ...editingBranch, managerName: e.target.value })}
                      placeholder="Nama Supervisor"
                      className="w-full text-xs px-3 py-2 rounded-lg border border-gray-200 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-600 text-gray-600 mb-1">No. Telp Manager</label>
                    <input
                      type="text"
                      value={editingBranch.managerPhone || ""}
                      onChange={(e) => setEditingBranch({ ...editingBranch, managerPhone: e.target.value })}
                      placeholder="0812..."
                      className="w-full text-xs px-3 py-2 rounded-lg border border-gray-200 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-600 text-gray-600 mb-1">Jumlah Karyawan</label>
                    <input
                      type="number"
                      value={editingBranch.employeeCount ?? 0}
                      onChange={(e) => setEditingBranch({ ...editingBranch, employeeCount: Number(e.target.value) })}
                      className="w-full text-xs px-3 py-2 rounded-lg border border-gray-200 bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Modal Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setEditingBranch(null)}
                  disabled={isLoading}
                  className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-600 hover:bg-gray-50 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-2.5 rounded-xl bg-[#A60A0C] text-white text-sm font-600 shadow-md hover:shadow-lg transition-all disabled:opacity-50 flex items-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Menyimpan Foto & Data...</span>
                    </>
                  ) : (
                    <span>Simpan Perubahan</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Image Cropper Modal (16:9 for Branch Photos) */}
      <ImageCropperModal
        isOpen={isCropperOpen}
        imageSrc={cropperSource}
        fileName={cropperFileName}
        aspectRatio={16 / 9}
        aspectRatioLabel="16:9 (Landscape)"
        title={
          cropperTarget?.type === "main"
            ? "Atur Foto Utama Toko (16:9)"
            : cropperTarget?.type === "gallery"
            ? `Atur Foto Galeri #${(cropperTarget.index ?? 0) + 1} (16:9)`
            : "Atur Foto Keistimewaan (16:9)"
        }
        onCropComplete={handleCropComplete}
        onCancel={handleCropCancel}
      />
    </div>
  );
}
