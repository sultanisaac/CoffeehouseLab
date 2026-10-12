"use client";

import { useState, useEffect, useRef } from "react";
import { List, BookOpen, Trash2, UploadCloud, Image as ImageIcon } from "lucide-react";
import { Product, DynamicCategory, Topping, GlobalSettings } from "@/lib/redis";
import { formatIDR } from "@/lib/utils";
import {
  addProductAction,
  editProductAction,
  deleteProductAction,
  toggleProductAvailability,
  uploadImageToImgBB,
  updateCustomBulkBoxPrice,
} from "./actions";
import toast from "react-hot-toast";
import CategoryManageModal from "./CategoryManageModal";
import ToppingManageModal from "./ToppingManageModal";
import MenuGuideModal from "./MenuGuideModal";
import ImageCropperModal from "@/components/ui/ImageCropperModal";

export default function ProductListClient({ 
  initialProducts, 
  initialCategories, 
  initialToppings,
  initialGlobalSettings
}: { 
  initialProducts: Product[], 
  initialCategories: DynamicCategory[], 
  initialToppings: Topping[],
  initialGlobalSettings?: GlobalSettings
}) {
  const [categories, setCategories] = useState<DynamicCategory[]>(initialCategories);
  const [toppings, setToppings] = useState<Topping[]>(initialToppings);
  const [boxPrice, setBoxPrice] = useState<string>(initialGlobalSettings?.customBulkBoxPrice?.toString() || "5000");
  const [isSavingBoxPrice, setIsSavingBoxPrice] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isToppingModalOpen, setIsToppingModalOpen] = useState(false);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [availabilityFilter, setAvailabilityFilter] = useState("ALL");
  const [sortOption, setSortOption] = useState("NEWEST");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) {
        setIsModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  // Form State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    category: categories.length > 0 ? categories[0].id : "",
    price: "",
    originalPrice: "",
    description: "",
    imageUrl: "",
    isFeatured: false,
    isAvailable: true,
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [isCropperOpen, setIsCropperOpen] = useState(false);
  const [cropperSource, setCropperSource] = useState<string | null>(null);
  const [cropperFileName, setCropperFileName] = useState("product.jpg");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedToppings, setSelectedToppings] = useState<Topping[]>([]);

  let filteredProducts = initialProducts.filter((p) => {
    const matchCategory = categoryFilter === "ALL" || p.category === categoryFilter;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchAvailability =
      availabilityFilter === "ALL" ? true :
        availabilityFilter === "AVAILABLE" ? p.isAvailable :
          !p.isAvailable;

    return matchCategory && matchSearch && matchAvailability;
  });

  filteredProducts = filteredProducts.sort((a, b) => {
    switch (sortOption) {
      case "NEWEST":
        return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
      case "OLDEST":
        return new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime();
      case "PRICE_LOW":
        return a.price - b.price;
      case "PRICE_HIGH":
        return b.price - a.price;
      default:
        return 0;
    }
  });

  const resetForm = () => {
    setEditingId(null);
    setFormData({ name: "", category: categories.length > 0 ? categories[0].id : "", price: "", originalPrice: "", description: "", imageUrl: "", isFeatured: false, isAvailable: true });
    setImageFile(null);
    setImagePreviewUrl(null);
    setIsCropperOpen(false);
    setCropperSource(null);
    setSelectedToppings([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleOpenModal = (product?: Product) => {
    resetForm();
    if (product) {
      setEditingId(product.id);
      setFormData({
        name: product.name,
        category: product.category,
        price: product.price.toString(),
        originalPrice: product.originalPrice ? product.originalPrice.toString() : "",
        description: product.description,
        imageUrl: product.imageUrl,
        isFeatured: product.isFeatured,
        isAvailable: product.isAvailable,
      });
      setImagePreviewUrl(product.imageUrl || null);
      setSelectedToppings(product.toppings || []);
    } else {
      setImagePreviewUrl(null);
    }
    setIsModalOpen(true);
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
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
    setImageFile(croppedFile);
    const newPreviewUrl = URL.createObjectURL(croppedBlob);
    setImagePreviewUrl(newPreviewUrl);
    setFormData((prev) => ({ ...prev, imageUrl: newPreviewUrl }));
    setIsCropperOpen(false);
    setCropperSource(null);
  };

  const handleCropCancel = () => {
    setIsCropperOpen(false);
    setCropperSource(null);
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreviewUrl(null);
    setFormData((prev) => ({ ...prev, imageUrl: "" }));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleToggleTopping = (topping: Topping) => {
    setSelectedToppings((prev) => {
      const exists = prev.find((t) => t.id === topping.id);
      if (exists) return prev.filter((t) => t.id !== topping.id);
      // Default new topping to available
      return [...prev, { ...topping, isAvailable: true }];
    });
  };

  const handleToggleToppingAvailability = (toppingId: string) => {
    setSelectedToppings((prev) =>
      prev.map((t) =>
        t.id === toppingId ? { ...t, isAvailable: t.isAvailable === false ? true : false } : t
      )
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      let finalImageUrl = formData.imageUrl;

      // Handle image upload if a new file is selected
      if (imageFile) {
        toast.loading("Mengunggah gambar...", { id: "upload" });
        const uploadData = new FormData();
        uploadData.append("file", imageFile);
        finalImageUrl = await uploadImageToImgBB(uploadData);
        toast.success("Gambar berhasil diunggah!", { id: "upload" });
      } else if (!finalImageUrl) {
        throw new Error("Pilih gambar terlebih dahulu");
      }

      const productData = {
        name: formData.name,
        category: formData.category,
        price: Number(formData.price),
        ...(formData.originalPrice ? { originalPrice: Number(formData.originalPrice) } : {}),
        description: formData.description,
        imageUrl: finalImageUrl,
        isAvailable: formData.isAvailable,
        isFeatured: formData.isFeatured,
        toppings: selectedToppings,
      };

      if (editingId) {
        await editProductAction(editingId, productData);
        toast.success("Produk diperbarui!");
      } else {
        await addProductAction(productData);
        toast.success("Produk ditambahkan!");
      }
      setIsModalOpen(false);
    } catch (error: any) {
      toast.error(error.message || "Terjadi kesalahan", { id: "upload" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleStatus = async (id: string, currentStatus: boolean) => {
    setLoadingId(id);
    try {
      await toggleProductAvailability(id, !currentStatus);
      toast.success(`Produk ditandai ${!currentStatus ? 'Tersedia' : 'Habis'}`);
    } catch {
      toast.error("Gagal mengubah status");
    } finally {
      setLoadingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus produk ini secara permanen?")) return;
    setLoadingId(id);
    try {
      await deleteProductAction(id);
      toast.success("Produk dihapus!");
    } catch {
      toast.error("Gagal menghapus produk");
    } finally {
      setLoadingId(null);
    }
  };

  const handleSaveBoxPrice = async () => {
    setIsSavingBoxPrice(true);
    try {
      await updateCustomBulkBoxPrice(Number(boxPrice) || 0);
      toast.success("Harga Custom Bulk Box diperbarui!");
    } catch {
      toast.error("Gagal menyimpan harga box");
    } finally {
      setIsSavingBoxPrice(false);
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-xl md:text-2xl font-800 text-[#362321]">Daftar Menu</h2>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setIsGuideModalOpen(true)}
            className="flex-1 sm:flex-none bg-amber-50/60 border border-[#C8A36E]/40 text-[#362321] hover:text-[#845d28] hover:border-[#C8A36E] px-4 py-2 rounded-xl text-sm font-600 shadow-sm hover:bg-amber-100/60 flex items-center justify-center gap-2 transition-all"
            title="Buka panduan lengkap penggunaan menu"
          >
            <BookOpen size={18} className="text-[#C8A36E]" />
            Panduan Menu
          </button>
          <button
            onClick={() => setIsCategoryModalOpen(true)}
            className="flex-1 sm:flex-none bg-white border border-[#C8A36E]/30 text-[#362321] px-4 py-2 rounded-xl text-sm font-600 shadow-sm hover:bg-gray-50 flex items-center justify-center gap-2"
          >
            <List size={18} />
            Kelola Kategori
          </button>
          <button
            onClick={() => setIsToppingModalOpen(true)}
            className="flex-1 sm:flex-none bg-white border border-[#C8A36E]/30 text-[#362321] px-4 py-2 rounded-xl text-sm font-600 shadow-sm hover:bg-gray-50 flex items-center justify-center gap-2"
          >
            <List size={18} />
            Kelola Topping
          </button>
          <button
            onClick={() => handleOpenModal()}
            className="flex-1 sm:flex-none bg-[#C8A36E] hover:bg-[#b08f60] text-white px-5 py-2.5 rounded-xl font-600 transition-colors shadow-sm"
          >
            + Tambah Produk
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-700 text-[#362321]">Harga Packaging Custom Bulk Box</h3>
          <p className="text-xs text-gray-500 mt-1">Tambahan biaya untuk setiap box (maks 4 produk per box).</p>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-600">Rp</span>
            <input 
              type="number"
              value={boxPrice}
              onChange={(e) => setBoxPrice(e.target.value)}
              className="w-full sm:w-32 pl-9 pr-3 py-2 rounded-xl border border-gray-200 text-sm focus:border-[#C8A36E] focus:outline-none"
            />
          </div>
          <button 
            onClick={handleSaveBoxPrice}
            disabled={isSavingBoxPrice}
            className="bg-[#362321] text-white px-4 py-2 rounded-xl text-sm font-600 hover:bg-[#4a3230] transition-colors disabled:opacity-50"
          >
            {isSavingBoxPrice ? "..." : "Simpan"}
          </button>
        </div>
      </div>

      <MenuGuideModal
        isOpen={isGuideModalOpen}
        onClose={() => setIsGuideModalOpen(false)}
      />

      <CategoryManageModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        categories={categories}
        onCategoriesChange={setCategories}
      />

      <ToppingManageModal
        isOpen={isToppingModalOpen}
        onClose={() => setIsToppingModalOpen(false)}
        toppings={toppings}
        onToppingsChange={setToppings}
      />

      {/* Search, Sort, and Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6 flex flex-col gap-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Cari nama produk..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#C8A36E] focus:ring-1 focus:ring-[#C8A36E] outline-none"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            <select
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-600 text-[#362321] outline-none shrink-0"
            >
              <option value="ALL">Semua Status</option>
              <option value="AVAILABLE">Tersedia</option>
              <option value="UNAVAILABLE">Habis</option>
            </select>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-600 text-[#362321] outline-none shrink-0"
            >
              <option value="NEWEST">Terbaru</option>
              <option value="OLDEST">Terlama</option>
              <option value="PRICE_LOW">Harga Terendah</option>
              <option value="PRICE_HIGH">Harga Tertinggi</option>
            </select>
          </div>
        </div>

        {/* Categories Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          <button
            onClick={() => setCategoryFilter("ALL")}
            className={`px-4 py-2 rounded-xl text-sm font-600 shrink-0 border transition-colors ${categoryFilter === "ALL" ? "bg-[#362321] text-white border-[#362321]" : "bg-white text-[#5a3b38] border-gray-200 hover:bg-gray-50"
              }`}
          >
            Semua Kategori
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-4 py-2 rounded-xl text-sm font-600 shrink-0 border transition-colors ${categoryFilter === cat.id ? "bg-[#362321] text-white border-[#362321]" : "bg-white text-[#5a3b38] border-gray-200 hover:bg-gray-50"
                }`}
            >
              {cat.emoji} {cat.name}
            </button>
          ))}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
          <span className="text-4xl mb-4 block">🍰</span>
          <h3 className="text-lg font-700 text-[#362321] mb-2">Belum Ada Produk</h3>
          <p className="text-gray-500 text-sm">Klik "Tambah Produk" untuk mulai memasukkan menu Anda.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
              <div className="relative h-32 sm:h-48 w-full bg-gray-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className={`w-full h-full object-cover transition-opacity ${product.isAvailable ? 'opacity-100' : 'opacity-50 grayscale'}`}
                />
                {!product.isAvailable && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="bg-red-500 text-white font-800 px-4 py-1.5 rounded-lg shadow-lg rotate-[-10deg]">HABIS</span>
                  </div>
                )}
                {product.isFeatured && (
                  <div className="absolute top-3 left-3 bg-yellow-400 text-yellow-900 text-xs font-800 px-2.5 py-1 rounded-full shadow-sm">
                    🌟 Unggulan
                  </div>
                )}
              </div>
              <div className="p-3 sm:p-5 flex-1 flex flex-col">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1 sm:gap-2 mb-2">
                  <h3 className="font-700 text-sm sm:text-lg text-[#362321] line-clamp-2">{product.name}</h3>
                  <span className="text-[10px] sm:text-xs font-700 text-gray-500 bg-gray-100 px-2 py-1 rounded uppercase shrink-0">
                    {categories.find(c => c.id === product.category)?.name || product.category}
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <p className="text-[#C8A36E] font-800 text-sm sm:text-lg">{formatIDR(product.price)}</p>
                  {product.originalPrice && (
                    <p className="text-gray-400 font-500 text-xs sm:text-sm line-through decoration-gray-400">{formatIDR(product.originalPrice)}</p>
                  )}
                </div>

                {product.toppings?.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-1">
                    {product.toppings.map(t => (
                      <span key={t.id} className={`text-[8px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded-full border ${t.isAvailable === false ? 'bg-red-50 border-red-100 text-red-500 line-through' : 'bg-gray-50 border-gray-100 text-gray-600'}`}>
                        {t.emoji} {t.name}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-auto pt-3 sm:pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-2">
                  <button
                    onClick={() => handleToggleStatus(product.id, product.isAvailable)}
                    disabled={loadingId === product.id}
                    className={`w-full sm:flex-1 py-1.5 sm:py-2 text-[10px] sm:text-sm font-600 rounded-lg sm:rounded-xl transition-colors ${product.isAvailable ? "bg-red-50 text-red-600 hover:bg-red-100" : "bg-green-50 text-green-600 hover:bg-green-100"
                      }`}
                  >
                    {product.isAvailable ? "Habis" : "Tersedia"}
                  </button>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleOpenModal(product)}
                      className="flex-1 px-2 sm:px-4 py-1.5 sm:py-2 bg-gray-50 text-gray-700 hover:bg-gray-100 text-[10px] sm:text-sm font-600 rounded-lg sm:rounded-xl transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      disabled={loadingId === product.id}
                      className="flex-1 px-2 sm:px-4 py-1.5 sm:py-2 bg-gray-50 text-red-600 hover:bg-red-50 text-[10px] sm:text-sm font-600 rounded-lg sm:rounded-xl transition-colors"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}>
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-gray-100 flex justify-between items-center bg-white z-10 shrink-0">
              <h2 className="text-xl font-800 text-[#362321]">{editingId ? "Edit Produk" : "Tambah Produk Baru"}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 text-2xl font-bold">&times;</button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col overflow-hidden flex-1">
              {/* Scrollable Body */}
              <div className="p-4 sm:p-5 space-y-4 overflow-y-auto flex-1 custom-scrollbar">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-600 text-gray-700 mb-1">Nama Produk</label>
                    <input required type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:border-[#C8A36E] focus:ring-1 focus:ring-[#C8A36E] outline-none" placeholder="Contoh: Choco Lava Cake" />
                  </div>
                  <div>
                    <label className="block text-sm font-600 text-gray-700 mb-1">Harga Jual (Rp)</label>
                    <input required type="number" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:border-[#C8A36E] focus:ring-1 focus:ring-[#C8A36E] outline-none" placeholder="15000" />
                  </div>
                  <div>
                    <label className="block text-sm font-600 text-gray-700 mb-1">Harga Asli / Sebelum Diskon (Opsional)</label>
                    <input type="number" value={formData.originalPrice} onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:border-[#C8A36E] focus:ring-1 focus:ring-[#C8A36E] outline-none" placeholder="20000" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-600 text-gray-700 mb-1">Kategori</label>
                    <select
                      value={formData.category}
                      onChange={(e) => {
                        setFormData({ ...formData, category: e.target.value });
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:border-[#C8A36E] focus:ring-1 focus:ring-[#C8A36E] outline-none"
                    >
                      {categories.map(c => <option key={c.id} value={c.id}>{c.emoji} {c.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-600 text-gray-700 mb-1">Gambar Produk</label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageSelect}
                      className="hidden"
                    />

                    {imagePreviewUrl ? (
                      <div className="flex items-center gap-3 p-2.5 bg-[#F8F3E8]/40 border border-[#F8F3E8] rounded-2xl">
                        {/* Thumbnail with Hover Trash Overlay */}
                        <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-gray-200 group shrink-0 bg-gray-100 shadow-sm">
                          <img
                            src={imagePreviewUrl}
                            alt="Preview Produk"
                            className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-200"
                          />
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
                        <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="px-3 py-1.5 bg-white border border-gray-200 hover:border-[#C8A36E] text-xs font-700 text-[#362321] rounded-xl hover:bg-[#F8F3E8]/50 transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
                            >
                              <UploadCloud size={14} className="text-[#C8A36E]" />
                              Ganti Foto
                            </button>
                            <button
                              type="button"
                              onClick={handleRemoveImage}
                              className="px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-xs font-600 text-red-600 rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
                              title="Hapus gambar"
                            >
                              <Trash2 size={14} />
                              Hapus
                            </button>
                          </div>
                          <span className="text-[11px] text-gray-500 truncate flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block"></span>
                            {imageFile ? "Foto 1:1 baru siap disimpan" : "Foto produk tersimpan"}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full border-2 border-dashed border-gray-200 hover:border-[#C8A36E] bg-gray-50/50 hover:bg-[#F8F3E8]/20 rounded-2xl p-4 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all group"
                      >
                        <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center text-gray-400 group-hover:text-[#C8A36E] group-hover:scale-110 transition-all">
                          <UploadCloud size={18} />
                        </div>
                        <span className="text-xs font-700 text-gray-700 group-hover:text-[#362321]">
                          Pilih Foto Produk
                        </span>
                        <span className="text-[11px] text-gray-400">
                          Format JPG/PNG • Otomatis dipotong rasio 1:1
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-600 text-gray-700 mb-1">Deskripsi Singkat</label>
                  <textarea required rows={2} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:border-[#C8A36E] focus:ring-1 focus:ring-[#C8A36E] outline-none resize-none" placeholder="Deskripsi menarik tentang produk ini..." />
                </div>

                {/* Smart Toppings Section */}
                <div className="bg-[#F8F3E8]/50 p-4 rounded-2xl border border-[#F8F3E8]">
                  <label className="block text-sm font-700 text-[#362321] mb-0.5">Topping Tersedia</label>
                  <p className="text-xs text-gray-500 mb-3">Pilih topping yang dapat ditambahkan pembeli untuk menu ini.</p>
                  <div className="flex flex-wrap gap-2 items-start max-h-40 overflow-y-auto p-1 custom-scrollbar">
                    {toppings.map((topping) => {
                      const selectedT = selectedToppings.find(t => t.id === topping.id);
                      const isSelected = !!selectedT;
                      const isAvailable = selectedT ? (selectedT.isAvailable !== false) : true;
                      return (
                        <div key={topping.id} className="flex flex-col gap-1 items-center">
                          <div
                            onClick={() => handleToggleTopping(topping)}
                            className={`cursor-pointer px-3 py-1.5 rounded-full border text-xs font-600 transition-all ${isSelected
                                ? "bg-[#362321] border-[#362321] text-white shadow-md"
                                : "bg-white border-gray-200 text-gray-600 hover:border-[#C8A36E]"
                              }`}
                          >
                            {topping.emoji} {topping.name} <span className={isSelected ? "text-gray-300 font-400" : "text-gray-400 font-400"}>+{topping.price / 1000}k</span>
                          </div>
                          {isSelected && (
                            <button
                              type="button"
                              onClick={() => handleToggleToppingAvailability(topping.id)}
                              title="Klik untuk mengubah status"
                              className={`text-[10px] font-700 px-2 py-0.5 rounded-full text-center transition-colors shadow-sm ${isAvailable ? 'bg-green-100 text-green-700 hover:bg-red-100 hover:text-red-700' : 'bg-red-100 text-red-700 hover:bg-green-100 hover:text-green-700'}`}
                            >
                              {isAvailable ? "✓ Tersedia" : "❌ Habis"}
                            </button>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-3 pb-2">
                  <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-gray-200">
                    <label className="text-sm font-600 text-[#362321]">
                      Status Produk
                      <p className="text-xs text-gray-500 font-400 mt-0.5">Apakah produk ini tersedia untuk dibeli?</p>
                    </label>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-700 ${formData.isAvailable ? 'text-green-600' : 'text-gray-400'}`}>Tersedia</span>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, isAvailable: !formData.isAvailable })}
                        className={`w-12 h-6 rounded-full relative transition-colors ${formData.isAvailable ? 'bg-green-500' : 'bg-red-500'}`}
                      >
                        <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${formData.isAvailable ? 'left-7' : 'left-1'}`} />
                      </button>
                      <span className={`text-xs font-700 ${!formData.isAvailable ? 'text-red-600' : 'text-gray-400'}`}>Habis</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-gray-200">
                    <label htmlFor="isFeatured" className="text-sm font-600 text-[#362321] cursor-pointer">
                      Jadikan Produk Unggulan 🌟
                      <p className="text-xs text-gray-500 font-400 mt-0.5">Tampilkan di halaman utama</p>
                    </label>
                    <input
                      type="checkbox"
                      id="isFeatured"
                      checked={formData.isFeatured}
                      onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                      className="w-5 h-5 accent-[#C8A36E] rounded cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Fixed Footer */}
              <div className="p-4 sm:p-5 border-t border-gray-100 flex gap-3 bg-white shrink-0">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-600 hover:bg-gray-50 transition-colors">
                  Batal
                </button>
                <button type="submit" disabled={isSubmitting} className="flex-1 px-4 py-2.5 rounded-xl bg-[#362321] text-white font-600 hover:bg-[#2a1b1a] transition-colors shadow-lg disabled:opacity-50">
                  {isSubmitting ? "Menyimpan..." : "Simpan Produk"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Image Cropper Modal (1:1 Ratio for Products) */}
      <ImageCropperModal
        isOpen={isCropperOpen}
        imageSrc={cropperSource}
        fileName={cropperFileName}
        aspectRatio={1}
        aspectRatioLabel="1:1 (Persegi)"
        title="Atur Foto Produk (1:1)"
        onCropComplete={handleCropComplete}
        onCancel={handleCropCancel}
      />
    </div>
  );
}
