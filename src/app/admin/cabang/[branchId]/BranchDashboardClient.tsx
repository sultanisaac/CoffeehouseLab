"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowLeft, 
  ArrowRight, 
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
import { printReceipt } from "@/lib/printUtils";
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
  "Dine-In Nyaman",
  "AC Dingin",
  "Free Wi-Fi",
  "Parkir Luas",
  "Area Outdoor",
  "Musholla",
  "Power Plug / Colokan",
  "Drive-Thru / Takeaway",
  "Live Bakery Display",
  "Gelato Bar",
  "Area Belajar / Co-Working",
  "Area Semi-Outdoor",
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
    throw new Error(data.error || "Gagal mengunggah gambar ke server");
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
      for (const slot of gallerySlots) {
        if (slot.file) {
          const uploadedUrl = await uploadImageFile(slot.file);
          finalGalleryImages.push(uploadedUrl);
        } else if (slot.url && !slot.url.startsWith("blob:")) {
          finalGalleryImages.push(slot.url);
        }
      }

      // 3. Upload highlight image if new
      let finalHighlightImageUrl = editedBranch.specialHighlight?.imageUrl || "";
      if (highlightFile) {
        finalHighlightImageUrl = await uploadImageFile(highlightFile);
      }

      const branchPayload: BranchConfig = {
        ...editedBranch,
        imageUrl: finalImageUrl,
        specialHighlight: editedBranch.specialHighlight?.title
          ? {
              ...editedBranch.specialHighlight,
              imageUrl: finalHighlightImageUrl,
            }
          : undefined,
        galleryImages: finalGalleryImages,
      };

      const res = await fetch(`/api/settings/branches/${branchPayload.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(branchPayload),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Gagal menyimpan pengaturan cabang");
      }

      const updated = await res.json();
      setEditedBranch(updated);
      setSaveMessage({ text: "Pengaturan cabang berhasil disimpan!", type: "success" });
      toast.success("Pengaturan cabang berhasil diperbarui!");
      router.refresh();
    } catch (err: any) {
      console.error(err);
      setSaveMessage({ text: err.message || "Terjadi kesalahan saat menyimpan", type: "error" });
      toast.error(err.message || "Gagal menyimpan cabang");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteBranch = async () => {
    const confirmName = prompt(
      `Peringatan: Anda akan menghapus cabang "${branch.name}". Ketik "HAPUS" untuk konfirmasi:`
    );
    if (confirmName !== "HAPUS") {
      if (confirmName !== null) toast.error("Penghapusan dibatalkan (kata kunci tidak cocok)");
      return;
    }

    setIsDeleting(true);
    try {
      const res = await fetch(`/api/settings/branches/${branch.id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Gagal menghapus cabang");
      }

      toast.success(`Cabang "${branch.name}" berhasil dihapus.`);
      router.push("/admin/cabang");
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Gagal menghapus cabang");
      setIsDeleting(false);
    }
  };

  // ── Dashboard Calculations ───────────────────────────────────────────────────
  const now = new Date().getTime();
  const filteredOrders = allBranchOrders.filter((order) => {
    if (timeRange === "ALL") return true;
    const orderTime = new Date(order.createdAt).getTime();
    const daysDiff = (now - orderTime) / (1000 * 3600 * 24);

    if (timeRange === "today") {
      const today = new Date();
      const orderDate = new Date(order.createdAt);
      return (
        orderDate.getDate() === today.getDate() &&
        orderDate.getMonth() === today.getMonth() &&
        orderDate.getFullYear() === today.getFullYear()
      );
    }

    return daysDiff <= parseInt(timeRange);
  });

  const paidOrders = filteredOrders.filter(
    (o) => o.status === "PAID" || o.status === "DELIVERED" || o.status === "PROCESSING"
  );

  let totalRevenue = 0;
  let totalFees = 0;

  paidOrders.forEach((o) => {
    const isCash = (o as any).isPosOrder && !o.xenditInvoiceId;
    const xenditFee = isCash ? 0 : o.totalAmount * 0.00784;
    totalFees += xenditFee;
    totalRevenue += o.totalAmount - xenditFee;
  });

  const pendingOrders = filteredOrders.filter((o) => o.status === "PENDING" && !o.xenditInvoiceId);
  const waitingOrders = filteredOrders.filter((o) => o.status === "PAID" || o.status === "PROCESSING");
  const completedOrders = filteredOrders.filter((o) => o.status === "DELIVERED");
  const cancelledOrders = filteredOrders.filter((o) => o.status === "CANCELLED" && !o.xenditInvoiceId);

  // Notifications Logic
  const [activeAlert, setActiveAlert] = useState<"PENDING" | "WAITING" | "COMPLETED" | null>(null);

  const playNotificationSound = useCallback(() => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(880, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.5);

      gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.5);
    } catch (e) {
      console.error("Audio playback failed", e);
    }
  }, []);

  const prevCounts = useRef({
    pending: pendingOrders.length,
    waiting: waitingOrders.length,
    completed: completedOrders.length,
  });
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const currentPending = pendingOrders.length;
    const currentWaiting = waitingOrders.length;
    const currentCompleted = completedOrders.length;

    const increased = {
      pending: currentPending > prevCounts.current.pending,
      waiting: currentWaiting > prevCounts.current.waiting,
      completed: currentCompleted > prevCounts.current.completed,
    };

    let alertType: "PENDING" | "WAITING" | "COMPLETED" | null = null;
    if (increased.pending) alertType = "PENDING";
    else if (increased.waiting) alertType = "WAITING";
    else if (increased.completed) alertType = "COMPLETED";

    if (alertType) {
      playNotificationSound();
      setActiveAlert(alertType);
      const timer = setTimeout(() => setActiveAlert(null), 3000);
      prevCounts.current = { pending: currentPending, waiting: currentWaiting, completed: currentCompleted };
      return () => clearTimeout(timer);
    } else {
      prevCounts.current = { pending: currentPending, waiting: currentWaiting, completed: currentCompleted };
    }
  }, [pendingOrders.length, waitingOrders.length, completedOrders.length, playNotificationSound]);

  const OrderListSection = ({
    title,
    orders,
    emptyMessage,
    isAlerting = false,
  }: {
    title: string;
    orders: Order[];
    emptyMessage: string;
    isAlerting?: boolean;
  }) => (
    <div
      className={`bg-white rounded-2xl shadow-sm border ${
        isAlerting ? "border-yellow-400" : "border-gray-100"
      } p-6 mb-6 transition-colors duration-500`}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-700 text-[#362321] flex items-center gap-2">
          {title}
          <span className="text-sm font-normal text-gray-500 ml-1">({orders.length})</span>
          {isAlerting && <Bell className="animate-bounce text-yellow-500 ml-2" size={20} />}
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
              className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-[#C8A36E] hover:shadow-md transition-all gap-4 bg-white cursor-pointer"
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
                <span className="font-700 text-gray-400 w-6 text-center shrink-0">#{index + 1}</span>
                <div>
                  <p
                    className={`font-600 text-[#362321] flex items-center gap-2 ${
                      order.status === "CANCELLED" ? "text-gray-400 line-through" : ""
                    }`}
                  >
                    {order.customerName}
                    {(order as any).isPosOrder && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-700 bg-gray-100 text-gray-600">
                        POS
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-gray-400">
                    {order.orderNumber || order.id} • {new Date(order.createdAt).toLocaleTimeString("id-ID", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                  <div className="mt-2 space-y-1">
                    {order.items?.map((item, i) => (
                      <div key={i} className="text-xs text-gray-600">
                        <span className="font-600">{item.quantity}x {item.productName}</span>
                        {item.selectedToppings && item.selectedToppings.length > 0 && (
                          <span className="text-gray-400">
                            {item.productId === 'bulk-box' 
                              ? ` [Isi: ${item.selectedToppings.join(', ')}]` 
                              : ` (+ ${item.selectedToppings.join(', ')})`}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
                <span className="font-700 text-sm text-[#362321]">{formatIDR(order.totalAmount)}</span>
                <span className="text-xs font-500 text-gray-400 bg-gray-50 px-2 py-1 rounded-md">
                  Detail &gt;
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
            href="/admin"
            className="p-2 hover:bg-gray-50 rounded-xl transition-colors text-gray-400 hover:text-[#362321]"
          >
            <ArrowLeft size={20} />
          </Link>
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-700 shadow-sm shrink-0"
              style={{ background: branch.color || "#C8A36E" }}
            >
              <Store size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-800 text-[#362321]">{branch.name}</h1>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-700 ${
                    branch.status === "COMING_SOON"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-emerald-100 text-emerald-800"
                  }`}
                >
                  {branch.status === "COMING_SOON" ? "Segera Hadir" : "Aktif"}
                </span>
              </div>
              <p className="text-xs text-gray-400 font-500">
                Slug URL: <span className="text-[#A60A0C] font-600">{publicUrl}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Link
            href={publicUrl}
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-stone-50 border border-stone-200 text-stone-700 rounded-xl font-600 text-xs hover:bg-stone-100 transition-all shadow-xs"
          >
            <Globe size={14} /> Lihat di Web
          </Link>
          <Link
            href={`/${branch.id}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 rounded-xl font-600 text-xs hover:bg-gray-50 transition-all shadow-xs"
          >
            <QrCode size={14} /> Buka POS Kasir
          </Link>
        </div>
      </div>

      {/* 2 Main Tabs: Dashboard vs Pengaturan Cabang */}
      <div className="flex items-center gap-3 border-b border-gray-200 pb-2">
        <button
          onClick={() => setActiveTab("dashboard")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-700 text-sm transition-all ${
            activeTab === "dashboard"
              ? "bg-[#362321] text-white shadow-sm"
              : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-100"
          }`}
        >
          <LayoutDashboard size={16} />
          <span>Dashboard & Transaksi</span>
        </button>
        <button
          onClick={() => setActiveTab("settings")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-700 text-sm transition-all ${
            activeTab === "settings"
              ? "bg-[#362321] text-white shadow-sm"
              : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-100"
          }`}
        >
          <Settings size={16} />
          <span>Pengaturan Cabang (Branch Settings)</span>
        </button>
      </div>

      {/* ═════════════════════════════════════════════════════════════════════════
          TAB 1: DASHBOARD & TRANSAKSI
      ═════════════════════════════════════════════════════════════════════════ */}
      {activeTab === "dashboard" && (
        <div className="space-y-6">
          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-xl border border-gray-100 text-xs font-600 overflow-x-auto">
              {(["today", "7", "14", "30", "90", "ALL"] as TimeRange[]).map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-1.5 rounded-lg capitalize transition-all ${
                    timeRange === range ? "bg-white text-[#362321] shadow-xs" : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  {range === "today" ? "Hari Ini" : range === "ALL" ? "Semua" : `${range} Hari`}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowCancelledOrders(!showCancelledOrders)}
              className={`px-3 py-1.5 rounded-xl text-xs font-600 border transition-all ${
                showCancelledOrders
                  ? "bg-red-50 text-red-700 border-red-200"
                  : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
              }`}
            >
              {showCancelledOrders ? "Tampilkan Pesanan Aktif" : "Lihat Pesanan Dibatalkan"}
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-[#F0FFF4] p-5 rounded-2xl shadow-xs border border-green-100 flex flex-col justify-between h-28 relative overflow-hidden">
              <div
                className="absolute -right-4 -top-4 w-20 h-20 rounded-full opacity-20"
                style={{ background: branch.color || "#16a34a" }}
              />
              <h3 className="text-green-800 font-600 text-xs">Pendapatan Bersih Cabang</h3>
              <p className="text-2xl font-800 text-[#16a34a]">{formatIDR(totalRevenue)}</p>
            </div>
            <div className="bg-[#FEF2F2] p-5 rounded-2xl shadow-xs border border-red-100 flex flex-col justify-between h-28 relative overflow-hidden">
              <h3 className="text-red-800 font-600 text-xs">Total Potongan Biaya</h3>
              <p className="text-2xl font-800 text-[#dc2626]">{formatIDR(totalFees)}</p>
            </div>
            <div className="bg-white p-5 rounded-2xl shadow-xs border border-gray-100 flex flex-col justify-between h-28 relative overflow-hidden">
              <h3 className="text-gray-500 font-500 text-xs">Total Transaksi</h3>
              <p className="text-2xl font-800 text-[#362321]">{filteredOrders.length}</p>
            </div>
          </div>

          {/* Split Order Lists */}
          {showCancelledOrders ? (
            <div className="grid grid-cols-1 gap-6">
              <OrderListSection
                title="Pesanan Dibatalkan"
                orders={cancelledOrders}
                emptyMessage="Tidak ada pesanan yang dibatalkan."
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div>
                <OrderListSection
                  title="Belum Dibayar"
                  orders={pendingOrders}
                  emptyMessage="Tidak ada pesanan yang belum dibayar."
                  isAlerting={activeAlert === "PENDING"}
                />
              </div>
              <div>
                <OrderListSection
                  title="Perlu Diproses"
                  orders={waitingOrders}
                  emptyMessage="Tidak ada pesanan yang perlu diproses."
                  isAlerting={activeAlert === "WAITING"}
                />
              </div>
              <div>
                <OrderListSection
                  title="Selesai Diambil"
                  orders={completedOrders}
                  emptyMessage="Belum ada pesanan yang selesai."
                  isAlerting={activeAlert === "COMPLETED"}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* ═════════════════════════════════════════════════════════════════════════
          TAB 2: PENGATURAN CABANG (BRANCH SETTINGS)
      ═════════════════════════════════════════════════════════════════════════ */}
      {activeTab === "settings" && (
        <form onSubmit={handleSaveSettings} className="space-y-8">
          {saveMessage.text && (
            <div
              className={`p-4 rounded-xl flex items-center gap-3 text-sm font-600 ${
                saveMessage.type === "success"
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  : "bg-red-50 text-red-800 border border-red-200"
              }`}
            >
              <span>{saveMessage.text}</span>
            </div>
          )}

          {/* 1. Foto Utama Outlet & Galeri */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <div>
              <h2 className="text-lg font-800 text-[#362321] flex items-center gap-2">
                <ImageIcon className="text-[#C8A36E]" size={20} />
                Foto Utama & Galeri Suasana Outlet
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Foto ini akan tampil di kartu halaman /branches dan halaman detail publik {publicUrl}.
              </p>
            </div>

            {/* Main Landscape Photo (16:9) */}
            <div className="space-y-2">
              <label className="text-xs font-700 text-gray-700 uppercase tracking-wider block">
                1 Foto Utama Toko (Landscape 16:9)
              </label>
              <div className="relative aspect-video max-w-xl rounded-2xl bg-stone-100 overflow-hidden border border-stone-200">
                {mainPreview ? (
                  <>
                    <Image src={mainPreview} alt="Foto Utama" fill className="object-cover" />
                    <button
                      type="button"
                      onClick={handleRemoveMainImage}
                      className="absolute top-3 right-3 p-2 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-md transition-colors"
                      title="Hapus Foto Utama"
                    >
                      <X size={14} />
                    </button>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                    <Store size={44} className="mb-2 text-stone-300" />
                    <span className="text-xs font-500">Belum ada foto utama</span>
                  </div>
                )}
                <label className="absolute bottom-3 right-3 px-3.5 py-2 rounded-xl bg-black/70 hover:bg-black/85 text-white text-xs font-600 cursor-pointer shadow-md backdrop-blur-sm transition-all flex items-center gap-1.5">
                  <UploadCloud size={14} /> Ganti Foto Utama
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
              <label className="text-xs font-700 text-gray-700 uppercase tracking-wider block">
                4 Foto Galeri Suasana Tambahan
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {gallerySlots.map((slot, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="relative aspect-video rounded-xl bg-stone-50 border border-stone-200 overflow-hidden flex items-center justify-center">
                      {slot.url ? (
                        <>
                          <Image src={slot.url} alt={`Galeri ${idx + 1}`} fill className="object-cover" />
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
                          <span className="text-[11px] font-500">Upload #{idx + 1}</span>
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

          {/* 2. Informasi Utama & Slug */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-5">
            <h2 className="text-lg font-800 text-[#362321] flex items-center gap-2">
              <Store className="text-[#C8A36E]" size={20} />
              Identitas & URL Cabang
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-700 text-gray-700 block mb-1.5">Nama Cabang / Outlet</label>
                <input
                  type="text"
                  name="name"
                  value={editedBranch.name || ""}
                  onChange={handleBranchChange}
                  required
                  placeholder="Contoh: FreeNow Sunu (Pusat)"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#C8A36E] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-700 text-gray-700 block mb-1.5">
                  URL Slug Publik (/branches/[slug])
                </label>
                <div className="flex items-center rounded-xl border border-gray-200 overflow-hidden focus-within:border-[#C8A36E]">
                  <span className="bg-stone-100 px-3 py-2.5 text-xs text-stone-500 font-500 border-r border-gray-200">
                    /branches/
                  </span>
                  <input
                    type="text"
                    name="slug"
                    value={editedBranch.slug || ""}
                    onChange={handleBranchChange}
                    placeholder="sunu"
                    className="w-full px-3 py-2 text-sm focus:outline-none font-600 text-[#A60A0C]"
                  />
                </div>
                <span className="text-[11px] text-gray-400 mt-1 block">
                  Halaman web publik dapat diakses di: {publicUrl}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-700 text-gray-700 block mb-1.5">Status Outlet</label>
                <select
                  name="status"
                  value={editedBranch.status || "ACTIVE"}
                  onChange={handleBranchChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#C8A36E] focus:outline-none bg-white"
                >
                  <option value="ACTIVE">Buka Sekarang (Aktif)</option>
                  <option value="COMING_SOON">Segera Hadir (Coming Soon)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-700 text-gray-700 block mb-1.5">Warna Aksen Cabang</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    name="color"
                    value={editedBranch.color || "#C8A36E"}
                    onChange={handleBranchChange}
                    className="w-10 h-10 rounded-xl cursor-pointer border border-gray-200"
                  />
                  <input
                    type="text"
                    name="color"
                    value={editedBranch.color || "#C8A36E"}
                    onChange={handleBranchChange}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs font-mono uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-700 text-gray-700 block mb-1.5">Jam Operasional</label>
                <input
                  type="text"
                  name="openingHours"
                  value={editedBranch.openingHours || ""}
                  onChange={handleBranchChange}
                  placeholder="07:00 - 23:00 WITA"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#C8A36E] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-700 text-gray-700 block mb-1.5">Deskripsi Singkat Outlet</label>
              <textarea
                name="description"
                rows={2}
                value={editedBranch.description || ""}
                onChange={handleBranchChange}
                placeholder="Tuliskan daya tarik utama dan suasana outlet ini..."
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#C8A36E] focus:outline-none"
              />
            </div>
          </div>

          {/* 3. Alamat & Lokasi */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <h2 className="text-lg font-800 text-[#362321] flex items-center gap-2">
              <MapPin className="text-[#C8A36E]" size={20} />
              Alamat & Titik Lokasi Google Maps
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="text-xs font-700 text-gray-700 block mb-1.5">Alamat Lengkap</label>
                <input
                  type="text"
                  name="address"
                  value={editedBranch.address || ""}
                  onChange={handleBranchChange}
                  placeholder="Jl. Poros Sunu No. 45, Makassar"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#C8A36E] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-700 text-gray-700 block mb-1.5">Kota</label>
                <input
                  type="text"
                  name="city"
                  value={editedBranch.city || "Makassar"}
                  onChange={handleBranchChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#C8A36E] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-700 text-gray-700 block mb-1.5">Tautan Google Maps</label>
                <input
                  type="url"
                  name="googleMapsUrl"
                  value={editedBranch.googleMapsUrl || ""}
                  onChange={handleBranchChange}
                  placeholder="https://maps.google.com/..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#C8A36E] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-700 text-gray-700 block mb-1.5">Nomor WhatsApp Cabang</label>
                <input
                  type="text"
                  name="phone"
                  value={editedBranch.phone || ""}
                  onChange={handleBranchChange}
                  placeholder="628553215888"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#C8A36E] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* 4. Fasilitas Outlet */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <h2 className="text-lg font-800 text-[#362321] flex items-center gap-2">
              <Sparkles className="text-[#C8A36E]" size={20} />
              Fasilitas & Layanan Outlet
            </h2>

            <div className="flex flex-wrap gap-2">
              {PRESET_FACILITIES.map((facility) => {
                const isSelected = (editedBranch.facilities || []).includes(facility);
                return (
                  <button
                    key={facility}
                    type="button"
                    onClick={() => toggleFacility(facility)}
                    className={`px-3 py-1.5 rounded-full text-xs font-600 transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? "bg-[#C8A36E] text-[#362321] shadow-xs"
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
                placeholder="Tambah fasilitas lain..."
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:border-[#C8A36E] focus:outline-none"
              />
              <button
                type="button"
                onClick={addCustomFacility}
                className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-black text-white text-xs font-600"
              >
                Tambah
              </button>
            </div>
          </div>

          {/* 5. Keistimewaan Outlet (Special Highlight) */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <h2 className="text-lg font-800 text-[#362321] flex items-center gap-2">
              <Sparkles className="text-[#A60A0C]" size={20} />
              Kartu Keistimewaan Outlet (Special Highlight)
            </h2>
            <p className="text-xs text-gray-500">
              Kartu highlight ini akan tampil mencolok dengan latar belakang dark gradient di halaman detail publik.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-700 text-gray-700 block mb-1">Judul Keistimewaan</label>
                <input
                  type="text"
                  value={editedBranch.specialHighlight?.title || ""}
                  onChange={(e) =>
                    setEditedBranch((prev) => ({
                      ...prev,
                      specialHighlight: {
                        title: e.target.value,
                        badge: prev.specialHighlight?.badge || "Spesial Cabang",
                        description: prev.specialHighlight?.description || "",
                        imageUrl: prev.specialHighlight?.imageUrl || "",
                      },
                    }))
                  }
                  placeholder="Contoh: Live Open-Kitchen & Fresh Oven Batch"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#C8A36E] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-700 text-gray-700 block mb-1">Badge Tag</label>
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
                  placeholder="Contoh: Pusat & Signature"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#C8A36E] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-700 text-gray-700 block mb-1">Deskripsi Keistimewaan</label>
              <textarea
                rows={2}
                value={editedBranch.specialHighlight?.description || ""}
                onChange={(e) =>
                  setEditedBranch((prev) => ({
                    ...prev,
                    specialHighlight: {
                      title: prev.specialHighlight?.title || "",
                      badge: prev.specialHighlight?.badge || "Spesial Cabang",
                      description: e.target.value,
                      imageUrl: prev.specialHighlight?.imageUrl || "",
                    },
                  }))
                }
                placeholder="Jelaskan keistimewaan yang membedakan cabang ini dengan cabang lainnya..."
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#C8A36E] focus:outline-none"
              />
            </div>

            {/* Highlight image upload */}
            <div className="space-y-1.5 pt-2">
              <label className="text-xs font-700 text-gray-700 block">Foto Keistimewaan (Opsional)</label>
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
                    <span className="text-xs font-500">Upload Foto Keistimewaan</span>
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

          {/* 6. Operasional & Kasir */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <h2 className="text-lg font-800 text-[#362321] flex items-center gap-2">
              <Shield className="text-[#C8A36E]" size={20} />
              Operasional, Manajer & Akun POS Kasir
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-700 text-gray-700 block mb-1">Nama Manajer</label>
                <input
                  type="text"
                  name="managerName"
                  value={editedBranch.managerName || ""}
                  onChange={handleBranchChange}
                  placeholder="Nama Penanggung Jawab"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#C8A36E] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-700 text-gray-700 block mb-1">Nomor HP Manajer</label>
                <input
                  type="text"
                  name="managerPhone"
                  value={editedBranch.managerPhone || ""}
                  onChange={handleBranchChange}
                  placeholder="0812xxxxxxxx"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#C8A36E] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-700 text-gray-700 block mb-1">Jumlah Karyawan</label>
                <input
                  type="number"
                  name="employeeCount"
                  value={editedBranch.employeeCount || 0}
                  onChange={handleBranchChange}
                  min={0}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#C8A36E] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div>
                <label className="text-xs font-700 text-gray-700 block mb-1">Login ID Kasir</label>
                <input
                  type="text"
                  name="loginId"
                  value={editedBranch.loginId || ""}
                  onChange={handleBranchChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#C8A36E] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-700 text-gray-700 block mb-1">Password Kasir</label>
                <input
                  type="text"
                  name="password"
                  value={editedBranch.password || ""}
                  onChange={handleBranchChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#C8A36E] focus:outline-none font-mono"
                />
              </div>
            </div>
          </div>

          {/* Save Action Buttons */}
          <div className="flex items-center justify-between gap-4 pt-4">
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-700 text-sm shadow-md hover:shadow-lg transition-all active:scale-95 disabled:opacity-50"
              style={{ background: "#A60A0C" }}
            >
              <Save size={16} />
              {isSaving ? "Menyimpan Perubahan..." : "Simpan Pengaturan Cabang"}
            </button>
          </div>

          {/* Danger Zone: Delete Branch */}
          <div className="p-6 rounded-3xl bg-red-50/50 border border-red-200 space-y-3">
            <div className="flex items-center gap-2 text-red-700">
              <AlertTriangle size={20} />
              <h3 className="font-800 text-base">Zona Berbahaya: Hapus Cabang Ini</h3>
            </div>
            <p className="text-xs text-red-600 leading-relaxed">
              Menghapus cabang ini akan menghilangkannya dari daftar publik /branches, menu admin, dan sistem POS.
              Tindakan ini tidak dapat dibatalkan.
            </p>
            <button
              type="button"
              disabled={isDeleting}
              onClick={handleDeleteBranch}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-700 transition-all shadow-xs"
            >
              <Trash2 size={14} />
              {isDeleting ? "Menghapus Cabang..." : `Hapus Cabang "${branch.name}"`}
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
