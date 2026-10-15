"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowLeft, 
  Store, 
  MapPin, 
  Phone, 
  TrendingUp, 
  QrCode, 
  Bell, 
  Printer, 
  User, 
  Users, 
  Edit3, 
  X, 
  Save,
  Settings,
  LayoutDashboard,
  Globe,
  UploadCloud,
  Check,
  Sparkles,
  Trash2,
  AlertTriangle,
  Clock,
  ExternalLink,
  Shield,
  ImageIcon
} from "lucide-react";
import { formatIDR } from "@/lib/utils";
import OrderDetailsModal from "@/components/admin/OrderDetailsModal";
import ImageCropperModal from "@/components/ui/ImageCropperModal";
import type { Order } from "@/lib/redis";
import type { BranchConfig } from "@/lib/branches";
import toast from "react-hot-toast";

interface Props {
  branchId: string;
  branch: BranchConfig;
  allBranchOrders: Order[];
}

type TimeRange = "today" | "7" | "14" | "30" | "90" | "ALL";

interface GallerySlot {
  url: string;
  file: File | null;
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

export default function BranchDashboardClient({ branchId, branch, allBranchOrders }: Props) {
  const [activeTab, setActiveTab] = useState<"dashboard" | "settings">("dashboard");
  const [timeRange, setTimeRange] = useState<TimeRange>("today");
  const [showCancelledOrders, setShowCancelledOrders] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const router = useRouter();

  // ── Branch Settings Form State ───────────────────────────────────────────────
  const [editedBranch, setEditedBranch] = useState<BranchConfig>({ ...branch });
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [saveMessage, setSaveMessage] = useState({ text: "", type: "" });

  // Main Image upload state
  const [mainFile, setMainFile] = useState<File | null>(null);
  const [mainPreview, setMainPreview] = useState<string>(branch.imageUrl || "");

  // 4 Gallery slots
  const [gallerySlots, setGallerySlots] = useState<GallerySlot[]>([
    { url: (branch.galleryImages && branch.galleryImages[0]) || "", file: null },
    { url: (branch.galleryImages && branch.galleryImages[1]) || "", file: null },
    { url: (branch.galleryImages && branch.galleryImages[2]) || "", file: null },
    { url: (branch.galleryImages && branch.galleryImages[3]) || "", file: null },
  ]);

  // Highlight Image state
  const [highlightFile, setHighlightFile] = useState<File | null>(null);
  const [highlightPreview, setHighlightPreview] = useState<string>(
    branch.specialHighlight?.imageUrl || ""
  );

  const [customFacility, setCustomFacility] = useState<string>("");

  useEffect(() => {
    setEditedBranch({ ...branch });
    setMainPreview(branch.imageUrl || "");
    setGallerySlots([
      { url: (branch.galleryImages && branch.galleryImages[0]) || "", file: null },
      { url: (branch.galleryImages && branch.galleryImages[1]) || "", file: null },
      { url: (branch.galleryImages && branch.galleryImages[2]) || "", file: null },
      { url: (branch.galleryImages && branch.galleryImages[3]) || "", file: null },
    ]);
    setHighlightPreview(branch.specialHighlight?.imageUrl || "");
  }, [branch]);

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

  const handleBranchChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setEditedBranch((prev) => ({ ...prev, [name]: value }));
  };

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
    setEditedBranch((prev) => ({ ...prev, imageUrl: "" }));
  };

  const handleGalleryFileChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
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

  const handleRemoveHighlightImage = () => {
    setHighlightFile(null);
    setHighlightPreview("");
    setEditedBranch((prev) => ({
      ...prev,
      specialHighlight: prev.specialHighlight
        ? { ...prev.specialHighlight, imageUrl: "" }
        : undefined,
    }));
    const input = document.getElementById("branch-highlight-file-input") as HTMLInputElement;
    if (input) input.value = "";
  };

  const toggleFacility = (facility: string) => {
    const current = editedBranch.facilities || [];
    if (current.includes(facility)) {
      setEditedBranch((prev) => ({
        ...prev,
        facilities: current.filter((f) => f !== facility),
      }));
    } else {
      setEditedBranch((prev) => ({
        ...prev,
        facilities: [...current, facility],
      }));
    }
  };

  const addCustomFacility = () => {
    if (!customFacility.trim()) return;
    const trimmed = customFacility.trim();
    const current = editedBranch.facilities || [];
    if (!current.includes(trimmed)) {
      setEditedBranch((prev) => ({
        ...prev,
        facilities: [...current, trimmed],
      }));
    }
    setCustomFacility("");
  };

  const removeFacility = (facility: string) => {
    setEditedBranch((prev) => ({
      ...prev,
      facilities: (prev.facilities || []).filter((f) => f !== facility),
    }));
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveMessage({ text: "", type: "" });

    try {
      // 1. Upload main image if new
      let finalImageUrl = editedBranch.imageUrl || "";
      if (mainFile) {
        finalImageUrl = await uploadImageFile(mainFile);
      }

      // 2. Upload gallery images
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

      // 3. Upload highlight image
      let finalHighlightImageUrl = editedBranch.specialHighlight?.imageUrl || "";
      if (highlightFile) {
        finalHighlightImageUrl = await uploadImageFile(highlightFile);
      } else if (!highlightPreview) {
        finalHighlightImageUrl = "";
      }

      const payload: BranchConfig = {
        ...editedBranch,
        imageUrl: finalImageUrl,
        galleryImages: finalGalleryImages,
        specialHighlight: editedBranch.specialHighlight?.title
          ? {
              ...editedBranch.specialHighlight,
              imageUrl: finalHighlightImageUrl,
            }
          : undefined,
      };

      const res = await fetch(`/api/settings/branches/${branch.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Failed to update branch settings");
      }

      const updated = await res.json();
      setEditedBranch(updated);
      setSaveMessage({ text: "Sanctuary settings successfully saved!", type: "success" });
      toast.success("Sanctuary settings updated!");
      router.refresh();
    } catch (err: any) {
      console.error(err);
      setSaveMessage({ text: err.message || "Failed to save settings", type: "error" });
      toast.error(err.message || "Failed to save settings");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteBranch = async () => {
    if (!confirm(`Are you sure you want to permanently delete sanctuary "${branch.name}"?`)) return;

    setIsDeleting(true);
    try {
      const res = await fetch(`/api/settings/branches/${branch.id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Failed to delete branch");
      }

      toast.success(`Sanctuary "${branch.name}" has been deleted.`);
      router.push("/admin/cabang");
      router.refresh();
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to delete branch");
      setIsDeleting(false);
    }
  };

  // ── Filter orders by time range ─────────────────────────────────────────────
  const now = new Date();
  const filteredOrders = allBranchOrders.filter((order) => {
    if (timeRange === "ALL") return true;
    const orderDate = new Date(order.createdAt);
    if (timeRange === "today") {
      return (
        orderDate.getDate() === now.getDate() &&
        orderDate.getMonth() === now.getMonth() &&
        orderDate.getFullYear() === now.getFullYear()
      );
    }
    const days = parseInt(timeRange, 10);
    const diffTime = Math.abs(now.getTime() - orderDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= days;
  });

  // Calculate totals
  const totalRevenue = filteredOrders
    .filter((o) => o.status !== "CANCELLED")
    .reduce((acc, o) => acc + (o.totalAmount || 0), 0);

  const totalFees = filteredOrders
    .filter((o) => o.status !== "CANCELLED")
    .reduce((acc, o) => acc + ((o as any).feeAmount || 0), 0);

  // Group orders for board
  const pendingOrders = filteredOrders.filter((o) => o.status === "PENDING");
  const waitingOrders = filteredOrders.filter(
    (o) => o.status === "PAID" || o.status === "PROCESSING"
  );
  const completedOrders = filteredOrders.filter((o) => o.status === "DELIVERED");
  const cancelledOrders = filteredOrders.filter((o) => o.status === "CANCELLED");

  // Audio alerts on new orders
  const [activeAlert, setActiveAlert] = useState<string | null>(null);
  const prevOrdersCountRef = useRef({
    pending: pendingOrders.length,
    waiting: waitingOrders.length,
    completed: completedOrders.length,
  });

  useEffect(() => {
    const prev = prevOrdersCountRef.current;
    if (pendingOrders.length > prev.pending) setActiveAlert("PENDING");
    else if (waitingOrders.length > prev.waiting) setActiveAlert("WAITING");
    else if (completedOrders.length > prev.completed) setActiveAlert("COMPLETED");

    prevOrdersCountRef.current = {
      pending: pendingOrders.length,
      waiting: waitingOrders.length,
      completed: completedOrders.length,
    };

    const timer = setTimeout(() => setActiveAlert(null), 3000);
    return () => clearTimeout(timer);
  }, [pendingOrders.length, waitingOrders.length, completedOrders.length]);

  const OrderListSection = ({
    title,
    orders,
    emptyMessage,
    isAlerting,
  }: {
    title: string;
    orders: Order[];
    emptyMessage: string;
    isAlerting?: boolean;
  }) => (
    <div
      className={`bg-white rounded-2xl shadow-sm border ${
        isAlerting ? "border-amber-400" : "border-gray-100"
      } p-6 mb-6 transition-colors duration-500`}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-[#1E3932] flex items-center gap-2">
          {title}
          <span className="text-sm font-normal text-gray-500 ml-1">({orders.length})</span>
          {isAlerting && <Bell className="animate-bounce text-amber-500 ml-2" size={20} />}
        </h3>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-8">
          <span className="text-3xl mb-3 block">📋</span>
          <p className="text-sm text-gray-500">{emptyMessage}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order, index) => (
            <div
              key={order.id}
              onClick={() => setSelectedOrder(order)}
              className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-[#007042] hover:shadow-md transition-all gap-4 bg-white cursor-pointer"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedOrder(order);
                }
              }}
            >
              <div className="flex items-start sm:items-center gap-3">
                <span className="font-bold text-gray-400 w-6 text-center shrink-0">#{index + 1}</span>
                <div>
                  <p
                    className={`font-semibold text-[#1E3932] flex items-center gap-2 ${
                      order.status === "CANCELLED" ? "text-gray-400 line-through" : ""
                    }`}
                  >
                    {order.customerName}
                    {(order as any).isPosOrder && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-[#007042]">
                        POS
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-gray-400">
                    {order.orderNumber || order.id} • {new Date(order.createdAt).toLocaleTimeString("en-GB", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                  <div className="mt-2 space-y-1">
                    {order.items?.map((item, i) => (
                      <div key={i} className="text-xs text-gray-600">
                        <span className="font-semibold">{item.quantity}x {item.productName}</span>
                        {item.selectedToppings && item.selectedToppings.length > 0 && (
                          <span className="text-gray-400">
                            {item.productId === 'bulk-box' 
                              ? ` [Pack: ${item.selectedToppings.join(', ')}]` 
                              : ` (+ ${item.selectedToppings.join(', ')})`}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
                <span className="font-bold text-sm text-[#1E3932]">{formatIDR(order.totalAmount)}</span>
                <span className="text-xs font-semibold text-[#007042] bg-emerald-50 px-2 py-1 rounded-md">
                  Details &gt;
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const publicUrl = `/branches/${branch.slug || branch.id}`;

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6">
      {/* Top Breadcrumb & Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/cabang"
            className="p-2 hover:bg-gray-50 rounded-xl transition-colors text-gray-400 hover:text-[#1E3932]"
          >
            <ArrowLeft size={20} />
          </Link>
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold shadow-sm shrink-0"
              style={{ background: branch.color || "#007042" }}
            >
              <Store size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-[#1E3932]">{branch.name}</h1>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    branch.status === "COMING_SOON"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-emerald-100 text-emerald-800"
                  }`}
                >
                  {branch.status === "COMING_SOON" ? "Coming Soon" : "Open Now"}
                </span>
              </div>
              <p className="text-xs text-gray-400 font-medium">
                Public URL: <span className="text-[#007042] font-semibold">{publicUrl}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Link
            href={publicUrl}
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-stone-50 border border-stone-200 text-stone-700 rounded-xl font-semibold text-xs hover:bg-stone-100 transition-all shadow-xs"
          >
            <Globe size={14} /> View on Web
          </Link>
          <Link
            href={`/${branch.id}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 rounded-xl font-bold text-xs hover:bg-gray-50 text-[#007042] transition-all shadow-xs"
          >
            <QrCode size={14} /> Open POS Register
          </Link>
        </div>
      </div>

      {/* 2 Main Tabs: Dashboard vs Sanctuary Settings */}
      <div className="flex items-center gap-3 border-b border-gray-200 pb-2">
        <button
          onClick={() => setActiveTab("dashboard")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
            activeTab === "dashboard"
              ? "bg-[#007042] text-white shadow-sm"
              : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-100"
          }`}
        >
          <LayoutDashboard size={16} />
          <span>Dashboard & Orders</span>
        </button>
        <button
          onClick={() => setActiveTab("settings")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
            activeTab === "settings"
              ? "bg-[#007042] text-white shadow-sm"
              : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-100"
          }`}
        >
          <Settings size={16} />
          <span>Sanctuary Settings</span>
        </button>
      </div>

      {/* TAB 1: DASHBOARD & ORDERS */}
      {activeTab === "dashboard" && (
        <div className="space-y-6">
          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-xl border border-gray-100 text-xs font-semibold overflow-x-auto">
              {(["today", "7", "14", "30", "90", "ALL"] as TimeRange[]).map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-1.5 rounded-lg capitalize transition-all ${
                    timeRange === range ? "bg-white text-[#007042] font-bold shadow-xs" : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  {range === "today" ? "Today" : range === "ALL" ? "All Time" : `${range} Days`}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowCancelledOrders(!showCancelledOrders)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                showCancelledOrders
                  ? "bg-red-50 text-red-700 border-red-200"
                  : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
              }`}
            >
              {showCancelledOrders ? "Show Active Orders" : "View Cancelled Orders"}
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-[#F4FBF7] p-5 rounded-2xl shadow-xs border border-emerald-100 flex flex-col justify-between h-28 relative overflow-hidden">
              <div
                className="absolute -right-4 -top-4 w-20 h-20 rounded-full opacity-20"
                style={{ background: branch.color || "#007042" }}
              />
              <h3 className="text-[#007042] font-bold text-xs uppercase tracking-wider">Net Branch Revenue</h3>
              <p className="text-2xl font-bold text-[#007042]">{formatIDR(totalRevenue)}</p>
            </div>
            <div className="bg-[#FEF2F2] p-5 rounded-2xl shadow-xs border border-red-100 flex flex-col justify-between h-28 relative overflow-hidden">
              <h3 className="text-red-800 font-bold text-xs uppercase tracking-wider">Total Deductions / Fees</h3>
              <p className="text-2xl font-bold text-[#dc2626]">{formatIDR(totalFees)}</p>
            </div>
            <div className="bg-white p-5 rounded-2xl shadow-xs border border-gray-100 flex flex-col justify-between h-28 relative overflow-hidden">
              <h3 className="text-gray-500 font-bold text-xs uppercase tracking-wider">Total Orders</h3>
              <p className="text-2xl font-bold text-[#1E3932]">{filteredOrders.length}</p>
            </div>
          </div>

          {/* Split Order Lists */}
          {showCancelledOrders ? (
            <div className="grid grid-cols-1 gap-6">
              <OrderListSection
                title="Cancelled Orders"
                orders={cancelledOrders}
                emptyMessage="No cancelled orders."
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div>
                <OrderListSection
                  title="Unpaid Orders"
                  orders={pendingOrders}
                  emptyMessage="No unpaid orders."
                  isAlerting={activeAlert === "PENDING"}
                />
              </div>
              <div>
                <OrderListSection
                  title="Queue to Prepare"
                  orders={waitingOrders}
                  emptyMessage="No orders in preparation queue."
                  isAlerting={activeAlert === "WAITING"}
                />
              </div>
              <div>
                <OrderListSection
                  title="Completed & Picked Up"
                  orders={completedOrders}
                  emptyMessage="No completed orders yet."
                  isAlerting={activeAlert === "COMPLETED"}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: SANCTUARY SETTINGS */}
      {activeTab === "settings" && (
        <form onSubmit={handleSaveSettings} className="space-y-8">
          {saveMessage.text && (
            <div
              className={`p-4 rounded-xl flex items-center gap-3 text-sm font-semibold ${
                saveMessage.type === "success"
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  : "bg-red-50 text-red-800 border border-red-200"
              }`}
            >
              <span>{saveMessage.text}</span>
            </div>
          )}

          {/* 1. Storefront Photo & Gallery */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <div>
              <h2 className="text-lg font-bold text-[#1E3932] flex items-center gap-2">
                <ImageIcon className="text-[#007042]" size={20} />
                Storefront Photo & Ambiance Gallery
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Visual assets displayed across /branches and the public sanctuary page {publicUrl}.
              </p>
            </div>

            {/* Main Landscape Photo (16:9) */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                Storefront Photo (Landscape 16:9)
              </label>
              <div className="relative aspect-video max-w-xl rounded-2xl bg-stone-100 overflow-hidden border border-stone-200">
                {mainPreview ? (
                  <>
                    <Image src={mainPreview} alt="Storefront" fill className="object-cover" />
                    <button
                      type="button"
                      onClick={handleRemoveMainImage}
                      className="absolute top-3 right-3 p-2 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-md transition-colors"
                      title="Remove storefront photo"
                    >
                      <X size={14} />
                    </button>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                    <Store size={44} className="mb-2 text-stone-300" />
                    <span className="text-xs font-medium">No storefront photo uploaded</span>
                  </div>
                )}
                <label className="absolute bottom-3 right-3 px-3.5 py-2 rounded-xl bg-black/70 hover:bg-black/85 text-white text-xs font-semibold cursor-pointer shadow-md backdrop-blur-sm transition-all flex items-center gap-1.5">
                  <UploadCloud size={14} /> Change Storefront Photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleMainFileChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* 4 Additional Gallery Slots */}
            <div className="space-y-2 pt-4 border-t border-gray-100">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                Ambiance Gallery Photos (Up to 4)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {gallerySlots.map((slot, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="relative aspect-video rounded-xl bg-stone-50 border border-stone-200 overflow-hidden flex items-center justify-center">
                      {slot.url ? (
                        <>
                          <Image src={slot.url} alt={`Gallery ${idx + 1}`} fill className="object-cover" />
                          <button
                            type="button"
                            onClick={() => handleRemoveGallerySlot(idx)}
                            className="absolute top-1.5 right-1.5 p-1 rounded-full bg-red-600 text-white hover:bg-red-700 shadow-xs"
                          >
                            <X size={12} />
                          </button>
                        </>
                      ) : (
                        <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer hover:bg-stone-100 transition-colors text-stone-400">
                          <UploadCloud size={18} className="mb-1 text-stone-300" />
                          <span className="text-[11px] font-medium">Upload #{idx + 1}</span>
                          <input
                            id={`gallery-slot-input-${idx}`}
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleGalleryFileChange(idx, e)}
                            className="hidden"
                          />
                        </label>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Identity & Slug */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-5">
            <h2 className="text-lg font-bold text-[#1E3932] flex items-center gap-2">
              <Store className="text-[#007042]" size={20} />
              Sanctuary Identity & Route
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">Sanctuary Name</label>
                <input
                  type="text"
                  name="name"
                  value={editedBranch.name || ""}
                  onChange={handleBranchChange}
                  required
                  placeholder="e.g. Sunu Flagship Roastery"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#007042] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">
                  Public Route Slug (/branches/[slug])
                </label>
                <div className="flex items-center rounded-xl border border-gray-200 overflow-hidden focus-within:border-[#007042]">
                  <span className="bg-stone-100 px-3 py-2.5 text-xs text-stone-500 font-medium border-r border-gray-200">
                    /branches/
                  </span>
                  <input
                    type="text"
                    name="slug"
                    value={editedBranch.slug || ""}
                    onChange={handleBranchChange}
                    placeholder="sunu"
                    className="w-full px-3 py-2 text-sm focus:outline-none font-bold text-[#007042]"
                  />
                </div>
                <span className="text-[11px] text-gray-400 mt-1 block">
                  Public storefront page accessible at: {publicUrl}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">Outlet Status</label>
                <select
                  name="status"
                  value={editedBranch.status || "ACTIVE"}
                  onChange={handleBranchChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#007042] focus:outline-none bg-white"
                >
                  <option value="ACTIVE">Open Now (Active)</option>
                  <option value="COMING_SOON">Coming Soon</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">Brand Accent Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    name="color"
                    value={editedBranch.color || "#007042"}
                    onChange={handleBranchChange}
                    className="w-10 h-10 rounded-xl cursor-pointer border border-gray-200"
                  />
                  <input
                    type="text"
                    name="color"
                    value={editedBranch.color || "#007042"}
                    onChange={handleBranchChange}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs font-mono uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">Operating Hours</label>
                <input
                  type="text"
                  name="openingHours"
                  value={editedBranch.openingHours || ""}
                  onChange={handleBranchChange}
                  placeholder="07:00 – 22:00 WITA"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#007042] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1.5">Sanctuary Story & Description</label>
              <textarea
                name="description"
                rows={2}
                value={editedBranch.description || ""}
                onChange={handleBranchChange}
                placeholder="Share the roastery atmosphere and core highlights..."
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#007042] focus:outline-none"
              />
            </div>
          </div>

          {/* 3. Address & Maps */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-[#1E3932] flex items-center gap-2">
              <MapPin className="text-[#007042]" size={20} />
              Address & Google Maps Location
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="text-xs font-bold text-gray-700 block mb-1.5">Full Street Address</label>
                <input
                  type="text"
                  name="address"
                  value={editedBranch.address || ""}
                  onChange={handleBranchChange}
                  placeholder="Jl. Sunu No. 12, Makassar"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#007042] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">City</label>
                <input
                  type="text"
                  name="city"
                  value={editedBranch.city || "Makassar"}
                  onChange={handleBranchChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#007042] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">Google Maps Link</label>
                <input
                  type="url"
                  name="googleMapsUrl"
                  value={editedBranch.googleMapsUrl || ""}
                  onChange={handleBranchChange}
                  placeholder="https://maps.google.com/..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#007042] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">WhatsApp Hotline</label>
                <input
                  type="text"
                  name="phone"
                  value={editedBranch.phone || ""}
                  onChange={handleBranchChange}
                  placeholder="6281234567890"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#007042] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* 4. Amenities */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-[#1E3932] flex items-center gap-2">
              <Sparkles className="text-[#007042]" size={20} />
              Sanctuary Amenities
            </h2>

            <div className="flex flex-wrap gap-2">
              {PRESET_FACILITIES.map((facility) => {
                const isSelected = (editedBranch.facilities || []).includes(facility);
                return (
                  <button
                    key={facility}
                    type="button"
                    onClick={() => toggleFacility(facility)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? "bg-[#007042] text-white shadow-xs"
                        : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                    }`}
                  >
                    {isSelected && <Check size={12} />}
                    {facility}
                  </button>
                );
              })}
            </div>

            {/* Custom facility input */}
            <div className="flex items-center gap-2 max-w-md pt-2">
              <input
                type="text"
                value={customFacility}
                onChange={(e) => setCustomFacility(e.target.value)}
                placeholder="Add custom amenity..."
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:border-[#007042] focus:outline-none"
              />
              <button
                type="button"
                onClick={addCustomFacility}
                className="px-4 py-2 rounded-xl bg-[#007042] hover:bg-[#1E3932] text-white text-xs font-bold"
              >
                Add
              </button>
            </div>
          </div>

          {/* 5. Special Highlight */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-[#1E3932] flex items-center gap-2">
              <Sparkles className="text-[#007042]" size={20} />
              Sanctuary Specialty Feature (Something Special)
            </h2>
            <p className="text-xs text-gray-500">
              Spotlight exclusive brew stations, cupping rooms, or roasting facilities at this sanctuary.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Feature Title</label>
                <input
                  type="text"
                  value={editedBranch.specialHighlight?.title || ""}
                  onChange={(e) =>
                    setEditedBranch((prev) => ({
                      ...prev,
                      specialHighlight: {
                        title: e.target.value,
                        badge: prev.specialHighlight?.badge || "Sanctuary Specialty",
                        description: prev.specialHighlight?.description || "",
                        imageUrl: prev.specialHighlight?.imageUrl || "",
                      },
                    }))
                  }
                  placeholder="e.g. Slow Bar V60 Tasting Flight"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#007042] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Badge Tag</label>
                <input
                  type="text"
                  value={editedBranch.specialHighlight?.badge || ""}
                  onChange={(e) =>
                    setEditedBranch((prev) => ({
                      ...prev,
                      specialHighlight: {
                        title: prev.specialHighlight?.title || "",
                        badge: e.target.value,
                        description: prev.specialHighlight?.description || "",
                        imageUrl: prev.specialHighlight?.imageUrl || "",
                      },
                    }))
                  }
                  placeholder="e.g. Flagship Specialty"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#007042] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Feature Description</label>
              <textarea
                rows={2}
                value={editedBranch.specialHighlight?.description || ""}
                onChange={(e) =>
                  setEditedBranch((prev) => ({
                    ...prev,
                    specialHighlight: {
                      title: prev.specialHighlight?.title || "",
                      badge: prev.specialHighlight?.badge || "Sanctuary Specialty",
                      description: e.target.value,
                      imageUrl: prev.specialHighlight?.imageUrl || "",
                    },
                  }))
                }
                placeholder="Describe what distinguishes this sanctuary..."
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#007042] focus:outline-none"
              />
            </div>

            {/* Highlight image upload */}
            <div className="space-y-1.5 pt-2">
              <label className="text-xs font-bold text-gray-700 block">Feature Photo (Optional)</label>
              <div className="relative aspect-video max-w-sm rounded-xl bg-stone-50 border border-stone-200 overflow-hidden">
                {highlightPreview ? (
                  <>
                    <Image src={highlightPreview} alt="Highlight" fill className="object-cover" />
                    <button
                      type="button"
                      onClick={handleRemoveHighlightImage}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-red-600 text-white shadow-md hover:bg-red-700"
                    >
                      <X size={12} />
                    </button>
                  </>
                ) : (
                  <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer hover:bg-stone-100 transition-colors text-stone-400">
                    <UploadCloud size={24} className="mb-1 text-stone-300" />
                    <span className="text-xs font-medium">Upload Feature Photo</span>
                    <input
                      id="branch-highlight-file-input"
                      type="file"
                      accept="image/*"
                      onChange={handleHighlightFileChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>
          </div>

          {/* 6. Operations & POS Register */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-[#1E3932] flex items-center gap-2">
              <Shield className="text-[#007042]" size={20} />
              Operations, Store Lead & POS Register Account
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Lead Barista / Manager</label>
                <input
                  type="text"
                  name="managerName"
                  value={editedBranch.managerName || ""}
                  onChange={handleBranchChange}
                  placeholder="Manager Name"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#007042] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Lead Phone Number</label>
                <input
                  type="text"
                  name="managerPhone"
                  value={editedBranch.managerPhone || ""}
                  onChange={handleBranchChange}
                  placeholder="0812xxxxxxxx"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#007042] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Barista Count</label>
                <input
                  type="number"
                  name="employeeCount"
                  value={editedBranch.employeeCount || 0}
                  onChange={handleBranchChange}
                  min={0}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#007042] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Cashier Login ID</label>
                <input
                  type="text"
                  name="loginId"
                  value={editedBranch.loginId || ""}
                  onChange={handleBranchChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#007042] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Cashier Password</label>
                <input
                  type="text"
                  name="password"
                  value={editedBranch.password || ""}
                  onChange={handleBranchChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#007042] focus:outline-none font-mono"
                />
              </div>
            </div>
          </div>

          {/* Save Action Buttons */}
          <div className="flex items-center justify-between gap-4 pt-4">
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-bold text-sm shadow-md hover:shadow-lg transition-all active:scale-95 disabled:opacity-50 bg-[#007042] hover:bg-[#1E3932]"
            >
              <Save size={16} />
              {isSaving ? "Saving Changes..." : "Save Sanctuary Settings"}
            </button>
          </div>

          {/* Danger Zone: Delete Branch */}
          <div className="p-6 rounded-3xl bg-red-50/50 border border-red-200 space-y-3">
            <div className="flex items-center gap-2 text-red-700">
              <AlertTriangle size={20} />
              <h3 className="font-bold text-base">Danger Zone: Delete Sanctuary</h3>
            </div>
            <p className="text-xs text-red-600 leading-relaxed">
              Deleting this sanctuary permanently removes it from public listings, POS registers, and order queues.
              This action cannot be undone.
            </p>
            <button
              type="button"
              disabled={isDeleting}
              onClick={handleDeleteBranch}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all shadow-xs"
            >
              <Trash2 size={14} />
              {isDeleting ? "Deleting Sanctuary..." : `Delete "${branch.name}"`}
            </button>
          </div>
        </form>
      )}

      {/* Order Details Modal for Dashboard */}
      {selectedOrder && (
        <OrderDetailsModal order={selectedOrder} branchName={branch.name} onClose={() => setSelectedOrder(null)} />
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
