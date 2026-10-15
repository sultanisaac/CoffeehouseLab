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
    throw new Error(data.error || "Failed to upload image to server");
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
  "Artisanal Pastry Pairing",
  "Outdoor Veranda",
  "Quick Brew Pick-up",
  "Power Outlets",
  "Air Conditioned Lounge",
  "Study & Co-Working Area",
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
      city: "Makassar",
      phone: "6281234567890",
      managerName: "",
      managerPhone: "",
      employeeCount: 4,
      loginId: `cabang_${branches.length + 1}`,
      password: "cabang123",
      imageUrl: "",
      googleMapsUrl: "",
      openingHours: "07:00 – 22:00 WITA",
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

  // Image Cropper Complete Handler
  const handleCropComplete = (croppedBlob: Blob, croppedFile: File) => {
    const newPreviewUrl = URL.createObjectURL(croppedBlob);

    if (cropperTarget?.type === "main") {
      setMainFile(croppedFile);
      setMainPreview(newPreviewUrl);
      setEditingBranch((prev) => (prev ? { ...prev, imageUrl: "" } : null));
    } else if (cropperTarget?.type === "gallery") {
      const idx = cropperTarget.index;
      setGallerySlots((prev) => {
        const next = [...prev];
        next[idx] = { url: newPreviewUrl, file: croppedFile };
        return next;
      });
    } else if (cropperTarget?.type === "highlight") {
      setHighlightFile(croppedFile);
      setHighlightPreview(newPreviewUrl);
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

  const toggleFacility = (facility: string) => {
    if (!editingBranch) return;
    const current = editingBranch.facilities || [];
    if (current.includes(facility)) {
      setEditingBranch({
        ...editingBranch,
        facilities: current.filter((f) => f !== facility),
      });
    } else {
      setEditingBranch({
        ...editingBranch,
        facilities: [...current, facility],
      });
    }
  };

  const removeFacility = (facilityToRemove: string) => {
    if (!editingBranch) return;
    const current = editingBranch.facilities || [];
    setEditingBranch({
      ...editingBranch,
      facilities: current.filter((f) => f !== facilityToRemove),
    });
  };

  const addCustomFacility = () => {
    if (!customFacility.trim() || !editingBranch) return;
    const current = editingBranch.facilities || [];
    if (!current.includes(customFacility.trim())) {
      setEditingBranch({
        ...editingBranch,
        facilities: [...current, customFacility.trim()],
      });
    }
    setCustomFacility("");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBranch || !editingBranch.name) {
      setMessage({ text: "Branch / Sanctuary name is required.", type: "error" });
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

      // 2. Process Gallery Images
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
        city: editingBranch.city || "Makassar",
        phone: editingBranch.phone || "",
        managerName: editingBranch.managerName || "",
        managerPhone: editingBranch.managerPhone || "",
        employeeCount: Number(editingBranch.employeeCount) || 0,
        loginId: editingBranch.loginId || editingBranch.id || "",
        password: editingBranch.password || "cabang123",
        imageUrl: finalImageUrl,
        googleMapsUrl: editingBranch.googleMapsUrl || "",
        openingHours: editingBranch.openingHours || "07:00 – 22:00 WITA",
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

        if (!res.ok) throw new Error("Failed to add new branch");
        const saved = await res.json();
        setBranches((prev) => [...prev, saved]);
        setMessage({ text: "New sanctuary successfully created!", type: "success" });
      } else {
        const res = await fetch(`/api/settings/branches/${branchPayload.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(branchPayload),
        });

        if (!res.ok) throw new Error("Failed to update branch");
        const updated = await res.json();
        setBranches((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
        setMessage({ text: "Sanctuary profile and photos saved!", type: "success" });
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
      setMessage({ text: err.message || "An error occurred while saving", type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete branch "${name}"?`)) return;

    try {
      const res = await fetch(`/api/settings/branches/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete branch");
      setBranches((prev) => prev.filter((b) => b.id !== id));
      setMessage({ text: `Branch "${name}" successfully deleted.`, type: "success" });
    } catch (err: any) {
      console.error(err);
      setMessage({ text: err.message || "Failed to delete branch", type: "error" });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="text-[#007042]" size={24} />
            <h2 className="text-xl font-bold text-[#1E3932]">Manage Sanctuaries & Branches</h2>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Upload storefront image (1 photo) and ambiance gallery (up to 4 photos), configure operating hours, amenities, and specialty roastery highlights.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => setIsGuideModalOpen(true)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50/60 text-[#1E3932] hover:text-[#007042] hover:border-[#007042] hover:bg-emerald-100/60 text-sm font-semibold transition-all shadow-xs"
            title="Open comprehensive branch guide & cashier SOP"
          >
            <BookOpen size={16} className="text-[#007042]" />
            Sanctuary Guide
          </button>
          <button
            onClick={handleCreateClick}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-bold transition-all shadow-sm hover:shadow active:scale-95 bg-[#007042] hover:bg-[#1E3932]"
          >
            <Plus size={16} /> Add New Branch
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
          className={`p-4 rounded-xl flex items-center gap-3 text-sm font-semibold transition-all ${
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
                    <span className="text-xs font-medium">No storefront photo uploaded</span>
                  </div>
                )}

                {/* Status Badge */}
                <div className="absolute top-3 left-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold shadow-md ${
                      branch.status === "COMING_SOON"
                        ? "bg-amber-500 text-white"
                        : "bg-[#007042] text-white"
                    }`}
                  >
                    {branch.status === "COMING_SOON" ? "⏳ Coming Soon" : "🟢 Open Now"}
                  </span>
                </div>

                {/* Branch ID & Color dot */}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-semibold text-gray-700 flex items-center gap-1.5 shadow-sm">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block"
                    style={{ backgroundColor: branch.color || "#007042" }}
                  />
                  <span>{branch.id}</span>
                </div>
              </div>

              {/* Branch Details */}
              <div className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-lg text-[#1E3932]">{branch.name}</h3>
                    <div className="text-xs text-stone-500">{branch.city || "Makassar"}</div>
                  </div>
                  <button
                    onClick={() => handleEditClick(branch)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl text-[#1E3932] bg-emerald-50 hover:bg-emerald-100 transition-colors"
                  >
                    <Edit3 size={13} /> Edit Outlet
                  </button>
                </div>

                {branch.specialHighlight?.title && (
                  <div className="p-2.5 rounded-xl bg-emerald-50/50 border border-emerald-200/60 text-xs text-emerald-950 flex items-start gap-2">
                    <Sparkles size={14} className="text-[#007042] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">{branch.specialHighlight.title}</span>
                      <p className="text-[11px] text-emerald-800 line-clamp-1 mt-0.5">
                        {branch.specialHighlight.description}
                      </p>
                    </div>
                  </div>
                )}

                <div className="space-y-1.5 text-xs text-gray-600">
                  <div className="flex items-start gap-2">
                    <MapPin size={14} className="text-[#007042] flex-shrink-0 mt-0.5" />
                    <span className="line-clamp-1">{branch.address || "No address specified"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-[#D2A049] flex-shrink-0" />
                    <span>{branch.openingHours || "07:00 – 22:00 WITA"}</span>
                  </div>
                </div>

                {/* Additional gallery count badge */}
                <div className="pt-2 flex items-center gap-2 text-xs text-stone-500">
                  <ImageIcon size={14} className="text-[#007042]" />
                  <span>
                    {(branch.galleryImages || []).length} / 4 Ambiance Gallery Photos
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
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-all shadow-xs"
                  title="View this sanctuary on the public website"
                >
                  <Globe size={13} className="text-[#007042]" />
                  <span>View Web (/branches/{branch.slug || branch.id})</span>
                </Link>
                <Link
                  href={`/admin/cabang/${branch.slug || branch.id}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl text-white bg-[#1E3932] hover:bg-black transition-colors shadow-xs"
                >
                  <Building2 size={13} /> Branch Dashboard
                </Link>
                <button
                  onClick={() => handleEditClick(branch)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl text-stone-700 bg-white border border-stone-200 hover:bg-stone-50 transition-colors shadow-xs"
                >
                  <Edit3 size={13} /> Edit Outlet
                </button>
              </div>

              <button
                onClick={() => handleDelete(branch.id, branch.name)}
                className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors ml-auto"
                title={`Delete ${branch.name}`}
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
                <h3 className="font-bold text-lg text-[#1E3932]">
                  {isCreating ? "Add New Branch" : `Edit Branch: ${editingBranch.name}`}
                </h3>
                <p className="text-xs text-gray-500">
                  Upload storefront image and 4 gallery photos for public page:{" "}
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
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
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
              
              {/* SECTION 1: 1 STOREFRONT IMAGE */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-[#1E3932] uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-[#007042] text-white flex items-center justify-center text-[10px] font-bold">1</span>
                    Storefront Photo (Landscape 16:9)
                  </label>
                  <span className="text-[11px] text-stone-500">1 Photo Required</span>
                </div>

                {mainPreview ? (
                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-gray-200 bg-stone-100 shadow-inner group">
                    <Image src={mainPreview} alt="Storefront Photo" fill className="object-cover" />
                    
                    {/* Red Delete Button */}
                    <button
                      type="button"
                      onClick={handleRemoveMainImage}
                      className="absolute top-3 right-3 bg-red-600 text-white p-2.5 rounded-full shadow-lg hover:bg-red-700 active:scale-95 transition-all"
                      title="Remove this photo"
                    >
                      <X size={18} />
                    </button>
                    <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Active Storefront Photo
                    </div>
                  </div>
                ) : (
                  <div className="relative aspect-video w-full rounded-2xl border-2 border-dashed border-gray-300 hover:border-[#007042] transition-all bg-stone-50 flex flex-col items-center justify-center cursor-pointer group">
                    <input
                      id="branch-main-file-input"
                      type="file"
                      accept="image/*"
                      onChange={handleMainFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <div className="w-12 h-12 rounded-full bg-stone-100 group-hover:bg-emerald-50 text-[#007042] flex items-center justify-center mb-2 transition-colors">
                      <UploadCloud size={26} />
                    </div>
                    <span className="text-sm font-bold text-[#1E3932]">Select Storefront Photo</span>
                    <span className="text-xs text-gray-400 mt-0.5">PNG, JPG, WebP (Recommended 1200x675)</span>
                  </div>
                )}
              </div>

              {/* SECTION 2: 4 GALLERY PHOTOS */}
              <div className="p-4 rounded-2xl bg-stone-50/80 border border-stone-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#1E3932] uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-[#D2A049] text-white flex items-center justify-center text-[10px] font-bold">4</span>
                    Ambiance Gallery Photos (Up to 4)
                  </label>
                  <span className="text-[11px] text-stone-500 font-semibold">
                    {gallerySlots.filter((s) => s.url).length} / 4 Filled
                  </span>
                </div>
                <p className="text-[11px] text-stone-500 leading-relaxed">
                  Upload espresso bar, slow bar cupping, or seating ambiance photographs displayed on /branches/{editingBranch.id}.
                </p>

                {/* 4 Photo Slots Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  {gallerySlots.map((slot, i) => (
                    <div key={i} className="flex flex-col gap-1.5">
                      <span className="text-[11px] font-semibold text-stone-600 text-center">
                        Photo {i + 1}
                      </span>
                      
                      {slot.url ? (
                        <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-stone-200 bg-stone-100 shadow-sm group">
                          <Image src={slot.url} alt={`Gallery ${i + 1}`} fill className="object-cover" />
                          <button
                            type="button"
                            onClick={() => handleRemoveGallerySlot(i)}
                            className="absolute top-2 right-2 bg-red-600 text-white p-1.5 rounded-full shadow-md hover:bg-red-700 active:scale-95 transition-all"
                            title={`Remove Photo ${i + 1}`}
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ) : (
                        <div className="relative aspect-video w-full rounded-2xl border-2 border-dashed border-gray-300 hover:border-[#007042] transition-all bg-white flex flex-col items-center justify-center cursor-pointer group">
                          <input
                            id={`gallery-slot-input-${i}`}
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleGallerySlotFileChange(i, e)}
                            className="absolute inset-0 opacity-0 cursor-pointer"
                          />
                          <div className="w-8 h-8 rounded-full bg-stone-100 group-hover:bg-emerald-50 text-[#007042] flex items-center justify-center mb-1 transition-colors">
                            <Plus size={16} />
                          </div>
                          <span className="text-[11px] font-semibold text-stone-700 text-center px-1">
                            + Upload
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 3: SOMETHING SPECIAL HIGHLIGHT */}
              <div className="p-4 rounded-2xl bg-emerald-50/40 border border-emerald-200/80 space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-[#007042]" />
                  <span className="text-xs font-bold text-[#1E3932] uppercase tracking-wider">
                    Sanctuary Specialty Feature (Something Special)
                  </span>
                </div>
                <p className="text-[11px] text-stone-600">
                  Spotlight exclusive brew methods, cupping sessions, or unique roaster installations at this sanctuary.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-1">Feature Title</label>
                    <input
                      type="text"
                      value={editingBranch.specialHighlight?.title || ""}
                      onChange={(e) =>
                        setEditingBranch({
                          ...editingBranch,
                          specialHighlight: {
                            ...editingBranch.specialHighlight,
                            title: e.target.value,
                            badge: editingBranch.specialHighlight?.badge || "Sanctuary Specialty",
                            description: editingBranch.specialHighlight?.description || "",
                          },
                        })
                      }
                      placeholder="e.g. Slow Bar V60 Tasting Flight"
                      className="w-full text-xs px-3 py-2 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#007042]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-1">Badge Label</label>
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
                      placeholder="e.g. Specialty Lab"
                      className="w-full text-xs px-3 py-2 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#007042]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-gray-700 mb-1">Feature Description</label>
                    <textarea
                      rows={2}
                      value={editingBranch.specialHighlight?.description || ""}
                      onChange={(e) =>
                        setEditingBranch({
                          ...editingBranch,
                          specialHighlight: {
                            ...editingBranch.specialHighlight,
                            title: editingBranch.specialHighlight?.title || "",
                            badge: editingBranch.specialHighlight?.badge || "Sanctuary Specialty",
                            description: e.target.value,
                          },
                        })
                      }
                      placeholder="Describe what makes this roastery location special..."
                      className="w-full text-xs px-3 py-2 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#007042]"
                    />
                  </div>

                  {/* Highlight Image */}
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                      Feature Photo
                    </label>
                    {highlightPreview ? (
                      <div className="flex items-center gap-3 p-2 bg-white rounded-xl border border-gray-200">
                        <div className="relative w-14 h-14 rounded-lg overflow-hidden border border-stone-200 flex-shrink-0">
                          <Image src={highlightPreview} alt="Highlight" fill className="object-cover" />
                        </div>
                        <span className="text-xs text-stone-600 font-semibold">Feature photo attached</span>
                        <button
                          type="button"
                          onClick={handleRemoveHighlightImage}
                          className="ml-auto p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Remove feature photo"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <div className="relative py-3 px-4 rounded-xl border border-dashed border-gray-300 hover:border-[#007042] bg-white flex items-center justify-center gap-2 cursor-pointer">
                        <input
                          id="branch-highlight-file-input"
                          type="file"
                          accept="image/*"
                          onChange={handleHighlightFileChange}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                        <UploadCloud size={16} className="text-[#007042]" />
                        <span className="text-xs font-semibold text-stone-700">Select Feature Photo</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* SECTION 4: BASIC STORE INFORMATION */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Branch / Sanctuary Name *</label>
                  <input
                    type="text"
                    required
                    value={editingBranch.name || ""}
                    onChange={(e) => setEditingBranch({ ...editingBranch, name: e.target.value })}
                    placeholder="e.g. Sunu Flagship Roastery"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#007042]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Public URL Slug (/branches/[slug])</label>
                  <div className="flex items-center rounded-xl border border-gray-200 overflow-hidden focus-within:border-[#007042]">
                    <span className="bg-stone-100 px-3 py-2.5 text-xs text-stone-500 font-medium border-r border-gray-200">
                      /branches/
                    </span>
                    <input
                      type="text"
                      value={editingBranch.slug || ""}
                      onChange={(e) => setEditingBranch({ ...editingBranch, slug: e.target.value })}
                      placeholder="sunu"
                      className="w-full text-sm px-3 py-2.5 focus:outline-none font-bold text-[#007042]"
                    />
                  </div>
                  <span className="text-[11px] text-stone-500 mt-1 block">
                    Public customer page: <strong>/branches/{editingBranch.slug || "slug-name"}</strong>
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Outlet Status</label>
                  <select
                    value={editingBranch.status || "ACTIVE"}
                    onChange={(e) =>
                      setEditingBranch({
                        ...editingBranch,
                        status: e.target.value as "ACTIVE" | "COMING_SOON",
                      })
                    }
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#007042] bg-white"
                  >
                    <option value="ACTIVE">🟢 Open Now (Active)</option>
                    <option value="COMING_SOON">⏳ Coming Soon</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">City / Region</label>
                  <input
                    type="text"
                    value={editingBranch.city || ""}
                    onChange={(e) => setEditingBranch({ ...editingBranch, city: e.target.value })}
                    placeholder="e.g. Makassar"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#007042]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Operating Hours</label>
                  <input
                    type="text"
                    value={editingBranch.openingHours || ""}
                    onChange={(e) => setEditingBranch({ ...editingBranch, openingHours: e.target.value })}
                    placeholder="e.g. 07:00 – 22:00 WITA"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#007042]"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Full Address</label>
                  <textarea
                    rows={2}
                    value={editingBranch.address || ""}
                    onChange={(e) => setEditingBranch({ ...editingBranch, address: e.target.value })}
                    placeholder="Complete street address..."
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#007042]"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Google Maps Link</label>
                  <input
                    type="url"
                    value={editingBranch.googleMapsUrl || ""}
                    onChange={(e) => setEditingBranch({ ...editingBranch, googleMapsUrl: e.target.value })}
                    placeholder="https://maps.google.com/?q=..."
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#007042]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">WhatsApp Hotline</label>
                  <input
                    type="text"
                    value={editingBranch.phone || ""}
                    onChange={(e) => setEditingBranch({ ...editingBranch, phone: e.target.value })}
                    placeholder="e.g. 6281234567890"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#007042]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Brand Accent Color</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={editingBranch.color || "#007042"}
                      onChange={(e) => setEditingBranch({ ...editingBranch, color: e.target.value })}
                      className="w-10 h-10 rounded-xl cursor-pointer border border-gray-200 p-0.5"
                    />
                    <input
                      type="text"
                      value={editingBranch.color || "#007042"}
                      onChange={(e) => setEditingBranch({ ...editingBranch, color: e.target.value })}
                      className="flex-1 text-sm px-3.5 py-2 rounded-xl border border-gray-200 font-mono"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Sanctuary Story & Description</label>
                  <textarea
                    rows={2}
                    value={editingBranch.description || ""}
                    onChange={(e) => setEditingBranch({ ...editingBranch, description: e.target.value })}
                    placeholder="Share what makes this roastery location special..."
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#007042]"
                  />
                </div>
              </div>

              {/* SECTION 5: FACILITIES & AMENITIES */}
              <div className="border-t border-gray-100 pt-5 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#1E3932] uppercase tracking-wider mb-1">
                    Sanctuary Amenities & Highlights
                  </label>
                  <p className="text-[11px] text-gray-500">
                    Selected amenities appear on public sanctuary profile pages. Add custom tags or select recommendations.
                  </p>
                </div>

                {/* 1. Active Facilities */}
                <div>
                  <span className="block text-[11px] font-semibold text-gray-700 mb-2">
                    Active Amenities (Click ✕ to remove):
                  </span>
                  {(editingBranch.facilities || []).length > 0 ? (
                    <div className="flex flex-wrap gap-2 p-3 bg-stone-50 rounded-2xl border border-stone-200/80">
                      {(editingBranch.facilities || []).map((f) => (
                        <span
                          key={f}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[#007042] text-white shadow-xs animate-in fade-in"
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
                            title={`Remove ${f}`}
                          >
                            <X size={12} className="stroke-[2.5]" />
                          </button>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="p-3 text-center text-xs text-stone-400 italic bg-stone-50 rounded-2xl border border-dashed border-stone-200">
                      No amenities selected. Add custom amenities or choose from the list below.
                    </div>
                  )}
                </div>

                {/* 2. Add Custom Facility Input */}
                <div>
                  <span className="block text-[11px] font-semibold text-gray-700 mb-1.5">
                    Add Custom Amenity:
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
                      placeholder="e.g. AeroPress Station, Cupping Room, Courtyard Garden..."
                      className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#007042]"
                    />
                    <button
                      type="button"
                      onClick={addCustomFacility}
                      className="px-4 py-2.5 bg-[#007042] hover:bg-[#1E3932] text-white text-xs font-bold rounded-xl transition-colors shadow-xs flex items-center gap-1.5 flex-shrink-0"
                    >
                      <Plus size={14} />
                      Add
                    </button>
                  </div>
                </div>

                {/* 3. Preset Suggestions */}
                {PRESET_FACILITIES.filter((p) => !(editingBranch.facilities || []).includes(p)).length > 0 && (
                  <div>
                    <span className="block text-[11px] font-semibold text-gray-500 mb-2">
                      Suggested Roastery Presets (Click to add):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {PRESET_FACILITIES.filter(
                        (p) => !(editingBranch.facilities || []).includes(p)
                      ).map((p) => (
                        <button
                          type="button"
                          key={p}
                          onClick={() => toggleFacility(p)}
                          className="px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 hover:bg-emerald-50 text-gray-600 hover:text-[#007042] transition-all flex items-center gap-1 border border-gray-200/60"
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
                  <Shield size={16} className="text-[#007042]" />
                  <span className="text-xs font-bold text-[#1E3932] uppercase tracking-wider">
                    Branch POS Cashier & Access Credentials
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-600 mb-1">Cashier Login ID</label>
                    <input
                      type="text"
                      value={editingBranch.loginId || ""}
                      onChange={(e) => setEditingBranch({ ...editingBranch, loginId: e.target.value })}
                      placeholder="e.g. sunu_pos"
                      className="w-full text-xs px-3 py-2 rounded-lg border border-gray-200 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-gray-600 mb-1">Cashier Password</label>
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
                    <label className="block text-[11px] font-semibold text-gray-600 mb-1">Shift Lead / Manager</label>
                    <input
                      type="text"
                      value={editingBranch.managerName || ""}
                      onChange={(e) => setEditingBranch({ ...editingBranch, managerName: e.target.value })}
                      placeholder="Lead Barista Name"
                      className="w-full text-xs px-3 py-2 rounded-lg border border-gray-200 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-600 mb-1">Lead Phone Number</label>
                    <input
                      type="text"
                      value={editingBranch.managerPhone || ""}
                      onChange={(e) => setEditingBranch({ ...editingBranch, managerPhone: e.target.value })}
                      placeholder="0812..."
                      className="w-full text-xs px-3 py-2 rounded-lg border border-gray-200 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-600 mb-1">Barista Count</label>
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
                  className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-2.5 rounded-xl bg-[#007042] hover:bg-[#1E3932] text-white text-sm font-bold shadow-sm hover:shadow transition-all disabled:opacity-50 flex items-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Saving Profile & Photos...</span>
                    </>
                  ) : (
                    <span>Save Changes</span>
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
            ? "Adjust Storefront Photo (16:9)"
            : cropperTarget?.type === "gallery"
            ? `Adjust Gallery Photo #${(cropperTarget.index ?? 0) + 1} (16:9)`
            : "Adjust Specialty Feature Photo (16:9)"
        }
        onCropComplete={handleCropComplete}
        onCancel={handleCropCancel}
      />
    </div>
  );
}
