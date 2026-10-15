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
  Eye,
  EyeOff,
} from "lucide-react";
import type { EventPromoItem } from "@/lib/redis";
import { uploadImageToImgBB } from "@/app/admin/menu/actions";
import ImageCropperModal from "@/components/ui/ImageCropperModal";

interface Props {
  initialEventPromos: EventPromoItem[];
}

const defaultNewPromo: Partial<EventPromoItem> = {
  title: "SPECIAL ANNOUNCEMENT! ☕✨",
  subtitle: "Events & Roastery Promos",
  badgeIcon: "🔥",
  badgeText: "SPECIAL PROMO",
  heading: "",
  imageUrl: "",
  description: "",
  locationName: "Location",
  locationText: "",
  locationUrl: "",
  timeName: "Operating Hours",
  timeText: "07:00 – 22:00 WITA\nDaily",
  reminderText: "Mark your calendar ⏰ Freshly roasted single-origin batches are limited daily! ☕",
  hashtags: "#CoffeehouseLab #SpecialtyCoffee #MakassarRoastery",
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
      if (!res.ok) throw new Error(updated.error || "Failed to update status");

      setPromos((prev) => prev.map((p) => (p.id === promo.id ? updated : p)));
    } catch (err: any) {
      alert("Failed to update status: " + err.message);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPromo) return;

    if (!editingPromo.heading?.trim()) {
      setMessage({ text: "Headline / Promo Title is required.", type: "error" });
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
      if (!res.ok) throw new Error(data.error || "Failed to save promo");

      if (isCreating) {
        setPromos([data, ...promos]);
      } else {
        setPromos(promos.map((p) => (p.id === data.id ? data : p)));
      }

      setMessage({ text: "Event & Promo successfully saved!", type: "success" });
      setTimeout(() => setEditingPromo(null), 1200);
    } catch (err: any) {
      setMessage({ text: err.message || "Failed to save.", type: "error" });
    } finally {
      setIsLoading(false);
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete promo "${name}"?`)) return;

    try {
      const res = await fetch(`/api/settings/events/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete promo");

      setPromos(promos.filter((p) => p.id !== id));
    } catch (err: any) {
      alert("Failed to delete: " + err.message);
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
          <h2 className="text-2xl font-extrabold text-[#1E3932]">Events & Promos</h2>
          <p className="text-sm text-gray-500">
            Manage promotional banners, roastery openings, and tasting events shown on the homepage.
          </p>
        </div>
        <button
          onClick={handleCreateClick}
          className="bg-[#007042] hover:bg-[#1E3932] text-white font-bold px-4 py-2.5 text-sm flex items-center justify-center gap-2 rounded-xl transition-colors shadow-sm"
        >
          <Plus size={16} /> Add New Promo
        </button>
      </div>

      {message.text && !editingPromo && (
        <div
          className={`p-4 rounded-xl text-sm font-semibold mb-6 flex items-center gap-2 ${
            message.type === "error"
              ? "bg-red-50 text-red-600 border border-red-100"
              : "bg-emerald-50 text-emerald-700 border border-emerald-100"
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
            <div className="w-16 h-16 bg-emerald-50 text-[#007042] rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles size={28} />
            </div>
            <h3 className="font-extrabold text-lg text-[#1E3932] mb-1">
              No Events or Promos Yet
            </h3>
            <p className="text-sm text-gray-500 max-w-md mx-auto mb-6">
              Create your first roastery event, tasting flight promotion, or seasonal announcement.
            </p>
            <button
              onClick={handleCreateClick}
              className="bg-[#007042] hover:bg-[#1E3932] text-white font-bold px-5 py-2.5 text-sm inline-flex items-center gap-2 rounded-xl transition-colors shadow-sm"
            >
              <Plus size={16} /> Create First Promo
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
                    <div className="w-full h-full flex items-center justify-center text-xs text-gray-400 font-semibold">
                      9:16
                    </div>
                  )}
                  {promo.badgeText && (
                    <div className="absolute top-1 left-1 bg-black/70 backdrop-blur-xs text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                      {promo.badgeIcon} {promo.badgeText}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-xs px-2.5 py-0.5 rounded-full font-semibold flex items-center gap-1.5 ${
                        promo.isActive
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          promo.isActive ? "bg-emerald-600" : "bg-gray-400"
                        }`}
                      />
                      {promo.isActive ? "Active on Homepage" : "Inactive"}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#007042]">
                      {promo.subtitle}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-lg text-[#1E3932] line-clamp-1">
                    {promo.heading || promo.title}
                  </h3>

                  <p className="text-xs text-gray-500 line-clamp-2 max-w-xl">
                    {promo.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 pt-1">
                    {promo.locationText && (
                      <span className="flex items-center gap-1">
                        <MapPin size={13} className="text-[#007042]" />
                        <span className="line-clamp-1">{promo.locationName || "Location"}: {promo.locationText}</span>
                      </span>
                    )}
                    {promo.timeText && (
                      <span className="flex items-center gap-1">
                        <Clock size={13} className="text-[#D2A049]" />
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
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                    promo.isActive
                      ? "bg-amber-50 text-amber-800 hover:bg-amber-100"
                      : "bg-emerald-50 text-[#007042] hover:bg-emerald-100"
                  }`}
                  title={promo.isActive ? "Hide from Homepage" : "Show on Homepage"}
                >
                  {promo.isActive ? <EyeOff size={14} /> : <Eye size={14} />}
                  {promo.isActive ? "Deactivate" : "Activate"}
                </button>

                <button
                  onClick={() => handleEditClick(promo)}
                  className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-[#007042] hover:bg-emerald-100 transition-colors"
                  title="Edit Promo"
                >
                  <Edit3 size={15} />
                </button>

                <button
                  onClick={() => handleDelete(promo.id, promo.heading || promo.title)}
                  className="w-9 h-9 rounded-xl bg-red-50 flex items-center justify-center text-red-600 hover:bg-red-100 transition-colors"
                  title="Delete Promo"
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
                <h3 className="font-extrabold text-lg text-[#1E3932]">
                  {isCreating ? "Add Event & Promo" : "Edit Event & Promo"}
                </h3>
                <p className="text-xs text-gray-500">
                  Configure 9:16 poster, location details, operating schedule, and promotional copy.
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
                  className={`p-3.5 rounded-xl text-sm font-semibold ${
                    message.type === "error"
                      ? "bg-red-50 text-red-600 border border-red-100"
                      : "bg-emerald-50 text-emerald-700 border border-emerald-100"
                  }`}
                >
                  {message.text}
                </div>
              )}

              {/* 1. Poster 9:16 + Status Active */}
              <div className="flex flex-col sm:flex-row gap-6 p-5 rounded-2xl bg-emerald-50/30 border border-emerald-100">
                {/* 9:16 Poster Section */}
                <div className="w-full sm:w-48 shrink-0 flex flex-col items-center sm:items-start">
                  <div className="flex items-center justify-between w-full mb-2">
                    <span className="text-xs font-bold text-[#1E3932]">Promo Poster (9:16)</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 text-[#007042] font-bold">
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
                      <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-gray-100 border-2 border-gray-200 shadow-md group">
                        <img
                          src={previewUrl || editingPromo.imageUrl || ""}
                          alt="Poster Preview 9:16"
                          className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-300"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="p-2.5 bg-white text-[#1E3932] rounded-full shadow hover:bg-gray-100 transition-transform transform hover:scale-110 cursor-pointer"
                            title="Change Photo"
                          >
                            <UploadCloud size={16} />
                          </button>
                          <button
                            type="button"
                            onClick={handleRemoveImage}
                            className="p-2.5 bg-red-600 text-white rounded-full shadow hover:bg-red-700 transition-transform transform hover:scale-110 cursor-pointer"
                            title="Remove Photo"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 w-full">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 text-[#007042] hover:bg-emerald-100 text-xs font-semibold transition-colors cursor-pointer shadow-2xs"
                        >
                          <UploadCloud size={14} />
                          Change
                        </button>
                        <button
                          type="button"
                          onClick={handleRemoveImage}
                          className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold transition-colors cursor-pointer shadow-2xs"
                          title="Remove Photo"
                        >
                          <Trash2 size={14} />
                          Remove
                        </button>
                      </div>

                      <p className="text-[11px] text-gray-500 flex items-center gap-1.5 px-0.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 inline-block"></span>
                        <span className="line-clamp-1">
                          {selectedFile ? "New 9:16 poster ready to save" : "Saved promo poster"}
                        </span>
                      </p>
                    </div>
                  ) : (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full aspect-[9/16] border-2 border-dashed border-gray-300 hover:border-[#007042] bg-white hover:bg-emerald-50/30 rounded-2xl p-4 flex flex-col items-center justify-center text-center gap-2 cursor-pointer transition-all group shadow-xs"
                    >
                      <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-[#007042] group-hover:scale-110 transition-transform">
                        <UploadCloud size={24} />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-gray-800 group-hover:text-[#007042] block mb-0.5">
                          Upload Poster (9:16)
                        </span>
                        <span className="text-[10px] text-gray-400 font-medium block leading-tight">
                          Auto-cropped to 9:16 ratio
                        </span>
                      </div>
                      <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#007042] bg-emerald-50 px-2.5 py-1 rounded-lg">
                        + Select Photo
                      </span>
                    </div>
                  )}
                </div>

                {/* Status Toggle & Basic Headline */}
                <div className="flex-1 space-y-4">
                  <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-gray-100">
                    <div>
                      <span className="font-bold text-sm text-[#1E3932] block">
                        Display on Homepage
                      </span>
                      <span className="text-xs text-gray-400">
                        When active, this promo appears in the homepage carousel.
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
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#007042]"></div>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-gray-600 mb-1 block">
                        Badge Icon (Emoji)
                      </label>
                      <input
                        type="text"
                        name="badgeIcon"
                        value={editingPromo.badgeIcon || ""}
                        onChange={handleChange}
                        placeholder="🔥"
                        className="w-full text-sm bg-white border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-[#007042]"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-600 mb-1 block">
                        Badge Text
                      </label>
                      <input
                        type="text"
                        name="badgeText"
                        value={editingPromo.badgeText || ""}
                        onChange={handleChange}
                        placeholder="SPECIAL PROMO"
                        className="w-full text-sm bg-white border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-[#007042]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-600 mb-1 block">
                      Subtitle / Tagline
                    </label>
                    <input
                      type="text"
                      name="subtitle"
                      value={editingPromo.subtitle || ""}
                      onChange={handleChange}
                      placeholder="Events & Roastery Promos"
                      className="w-full text-sm bg-white border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-[#007042]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-600 mb-1 block">
                      Section Title
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={editingPromo.title || ""}
                      onChange={handleChange}
                      placeholder="SPECIAL ANNOUNCEMENT! ☕✨"
                      className="w-full text-sm bg-white border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-[#007042]"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Headline & Freeform Description */}
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-gray-700 mb-1 block">
                    Headline / Promo Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="heading"
                    value={editingPromo.heading || ""}
                    onChange={handleChange}
                    placeholder="e.g. Sunu Roastery Grand Opening & Free Cupping Session! 🎉"
                    required
                    className="w-full text-sm bg-white border border-gray-200 rounded-xl px-3 py-2.5 outline-none focus:border-[#007042]"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold text-gray-700">
                      Promo Description
                    </label>
                    <span className="text-[11px] text-gray-400">
                      (Supports multiple paragraphs and bullet points)
                    </span>
                  </div>
                  <textarea
                    name="description"
                    value={editingPromo.description || ""}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Enter promotion details, terms & conditions, or special tasting benefits..."
                    className="w-full text-sm bg-white border border-gray-200 rounded-xl p-3 outline-none focus:border-[#007042] resize-y"
                  />
                </div>
              </div>

              {/* 3. Location & Operating Hours */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                {/* Location */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#007042]">
                    <MapPin size={14} /> Location Details
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-gray-500 block mb-1">
                      Location Label (e.g. "Location" or "Sunu Flagship Roastery")
                    </label>
                    <input
                      type="text"
                      name="locationName"
                      value={editingPromo.locationName || ""}
                      onChange={handleChange}
                      placeholder="Location"
                      className="w-full text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 outline-none focus:border-[#007042]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-gray-500 block mb-1">
                      Full Address
                    </label>
                    <textarea
                      name="locationText"
                      value={editingPromo.locationText || ""}
                      onChange={handleChange}
                      rows={2}
                      placeholder="Jl. Sunu No. 12, Makassar..."
                      className="w-full text-xs bg-white border border-gray-200 rounded-lg p-2 outline-none focus:border-[#007042] resize-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-gray-500 block mb-1">
                      Google Maps Link (URL)
                    </label>
                    <input
                      type="url"
                      name="locationUrl"
                      value={editingPromo.locationUrl || ""}
                      onChange={handleChange}
                      placeholder="https://maps.google.com/..."
                      className="w-full text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 outline-none focus:border-[#007042]"
                    />
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#D2A049]">
                    <Clock size={14} /> Operating Schedule
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-gray-500 block mb-1">
                      Schedule Label
                    </label>
                    <input
                      type="text"
                      name="timeName"
                      value={editingPromo.timeName || ""}
                      onChange={handleChange}
                      placeholder="Operating Hours"
                      className="w-full text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 outline-none focus:border-[#007042]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-gray-500 block mb-1">
                      Hours & Notes
                    </label>
                    <textarea
                      name="timeText"
                      value={editingPromo.timeText || ""}
                      onChange={handleChange}
                      rows={2}
                      placeholder="07:00 – 22:00 WITA&#10;Daily"
                      className="w-full text-xs bg-white border border-gray-200 rounded-lg p-2 outline-none focus:border-[#007042] resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* 4. Extra Texts (Reminder & Hashtags) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-600 mb-1 flex items-center gap-1">
                    <Calendar size={13} className="text-[#007042]" /> Reminder Notice
                  </label>
                  <input
                    type="text"
                    name="reminderText"
                    value={editingPromo.reminderText || ""}
                    onChange={handleChange}
                    placeholder="Mark your calendar ⏰ ..."
                    className="w-full text-xs bg-white border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-[#007042]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-600 mb-1 flex items-center gap-1">
                    <Hash size={13} className="text-gray-400" /> Hashtags
                  </label>
                  <input
                    type="text"
                    name="hashtags"
                    value={editingPromo.hashtags || ""}
                    onChange={handleChange}
                    placeholder="#CoffeehouseLab #SpecialtyCoffee #MakassarRoastery"
                    className="w-full text-xs bg-white border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-[#007042]"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setEditingPromo(null)}
                  disabled={isLoading}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-[#007042] hover:bg-[#1E3932] text-white font-bold px-6 py-2.5 rounded-xl text-sm flex items-center gap-2 transition-colors shadow-sm"
                >
                  <Save size={16} />
                  {isLoading
                    ? isUploading
                      ? "Uploading Poster..."
                      : "Saving..."
                    : "Save Promo"}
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
        title="Adjust Promo Poster (9:16)"
        onCropComplete={handleCropComplete}
        onCancel={handleCropCancel}
      />
    </div>
  );
}
