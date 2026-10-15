"use client";

import { useState, useEffect, useRef } from "react";
import { List, BookOpen, Trash2, UploadCloud, Image as ImageIcon, Plus, Edit2, CheckCircle2 } from "lucide-react";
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
  const [cropperFileName, setCropperFileName] = useState("offering.jpg");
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

  const handleCropComplete = (_croppedBlob: Blob, croppedFile: File) => {
    setImageFile(croppedFile);
    setImagePreviewUrl(URL.createObjectURL(croppedFile));
    setIsCropperOpen(false);
  };

  const handleCropCancel = () => {
    setIsCropperOpen(false);
    setCropperSource(null);
    if (!imagePreviewUrl && fileInputRef.current) {
      fileInputRef.current.value = "";
    }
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
    const exists = selectedToppings.find(t => t.id === topping.id);
    if (exists) {
      setSelectedToppings(selectedToppings.filter(t => t.id !== topping.id));
    } else {
      setSelectedToppings([...selectedToppings, { ...topping, isAvailable: true }]);
    }
  };

  const handleToggleToppingAvailability = (toppingId: string) => {
    setSelectedToppings(selectedToppings.map(t => {
      if (t.id === toppingId) {
        return { ...t, isAvailable: t.isAvailable === false ? true : false };
      }
      return t;
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      let finalImageUrl = formData.imageUrl;

      if (imageFile) {
        const uploadFormData = new FormData();
        uploadFormData.append("image", imageFile);
        const uploadedUrl = await uploadImageToImgBB(uploadFormData);
        if (uploadedUrl) {
          finalImageUrl = uploadedUrl;
        } else {
          toast.error("Image upload failed, saving with default or existing image.");
        }
      }

      if (!finalImageUrl) {
        finalImageUrl = "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80";
      }

      const payload = {
        name: formData.name,
        category: formData.category,
        price: parseFloat(formData.price),
        originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : undefined,
        description: formData.description,
        imageUrl: finalImageUrl,
        isFeatured: formData.isFeatured,
        isAvailable: formData.isAvailable,
        toppings: selectedToppings,
      };

      if (editingId) {
        await editProductAction(editingId, payload);
        toast.success("Offering updated successfully!");
      } else {
        await addProductAction(payload);
        toast.success("New offering added!");
      }

      setIsModalOpen(false);
      resetForm();
    } catch {
      toast.error("An error occurred while saving the offering.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleStatus = async (id: string, currentStatus: boolean) => {
    setLoadingId(id);
    try {
      await toggleProductAvailability(id, !currentStatus);
      toast.success(`Offering marked as ${!currentStatus ? 'In Stock' : 'Sold Out'}`);
    } catch {
      toast.error("Failed to update status");
    } finally {
      setLoadingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Permanently delete this offering from the catalog?")) return;
    setLoadingId(id);
    try {
      await deleteProductAction(id);
      toast.success("Offering deleted!");
    } catch {
      toast.error("Failed to delete offering");
    } finally {
      setLoadingId(null);
    }
  };

  const handleSaveBoxPrice = async () => {
    setIsSavingBoxPrice(true);
    try {
      await updateCustomBulkBoxPrice(Number(boxPrice) || 0);
      toast.success("Tasting Box packaging fee updated!");
    } catch {
      toast.error("Failed to save packaging fee");
    } finally {
      setIsSavingBoxPrice(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-800 text-[#1E3932] tracking-tight">Menu & Coffee Catalog</h2>
          <p className="text-xs text-gray-500 font-500 mt-0.5">Manage specialty roasts, slow bar beverages, pairings, and customizations</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => setIsGuideModalOpen(true)}
            className="flex-1 sm:flex-none bg-[#007042]/10 border border-[#007042]/30 text-[#007042] hover:bg-[#007042]/15 px-4 py-2.5 rounded-xl text-sm font-700 shadow-sm flex items-center justify-center gap-2 transition-all"
            title="Open comprehensive Coffeehouse Lab menu guide"
          >
            <BookOpen size={16} className="text-[#007042]" />
            Menu Guide
          </button>
          <button
            onClick={() => setIsCategoryModalOpen(true)}
            className="flex-1 sm:flex-none bg-white border border-[#EDEEEE] text-[#1E3932] px-4 py-2.5 rounded-xl text-sm font-700 shadow-sm hover:bg-gray-50 flex items-center justify-center gap-2 transition-all"
          >
            <List size={16} className="text-[#007042]" />
            Categories
          </button>
          <button
            onClick={() => setIsToppingModalOpen(true)}
            className="flex-1 sm:flex-none bg-white border border-[#EDEEEE] text-[#1E3932] px-4 py-2.5 rounded-xl text-sm font-700 shadow-sm hover:bg-gray-50 flex items-center justify-center gap-2 transition-all"
          >
            <List size={16} className="text-[#007042]" />
            Customizations
          </button>
          <button
            onClick={() => handleOpenModal()}
            className="flex-1 sm:flex-none bg-[#007042] hover:bg-[#016241] text-white px-5 py-2.5 rounded-full font-700 text-sm transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
          >
            <Plus size={16} />
            Add New Item
          </button>
        </div>
      </div>

      {/* Tasting Box Packaging Price Card */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#EDEEEE] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-800 text-[#1E3932]">Curated Tasting Box Packaging Fee</h3>
          <p className="text-xs text-gray-500 font-500 mt-0.5">Packaging surcharge applied for bespoke tasting gift boxes (up to 4 selections per box).</p>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs font-700">Rp</span>
            <input 
              type="number"
              value={boxPrice}
              onChange={(e) => setBoxPrice(e.target.value)}
              className="w-full sm:w-36 pl-8 pr-3 py-2 rounded-xl border border-[#EDEEEE] text-sm font-700 text-[#1E3932] focus:border-[#007042] focus:ring-1 focus:ring-[#007042] outline-none"
            />
          </div>
          <button 
            onClick={handleSaveBoxPrice}
            disabled={isSavingBoxPrice}
            className="bg-[#1E3932] hover:bg-[#007042] text-white px-4 py-2 rounded-xl text-xs font-700 transition-colors disabled:opacity-50"
          >
            {isSavingBoxPrice ? "..." : "Save"}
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
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#EDEEEE] flex flex-col gap-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search coffee offerings or pairings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#EDEEEE] focus:border-[#007042] focus:ring-1 focus:ring-[#007042] outline-none text-sm font-500"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            <select
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-[#EDEEEE] text-xs font-700 text-[#1E3932] outline-none shrink-0 bg-white"
            >
              <option value="ALL">All Status</option>
              <option value="AVAILABLE">In Stock</option>
              <option value="UNAVAILABLE">Sold Out</option>
            </select>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-[#EDEEEE] text-xs font-700 text-[#1E3932] outline-none shrink-0 bg-white"
            >
              <option value="NEWEST">Newest First</option>
              <option value="OLDEST">Oldest First</option>
              <option value="PRICE_LOW">Price: Low to High</option>
              <option value="PRICE_HIGH">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Categories Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button
            onClick={() => setCategoryFilter("ALL")}
            className={`px-4 py-2 rounded-full text-xs font-700 shrink-0 border transition-all ${categoryFilter === "ALL" ? "bg-[#007042] text-white border-[#007042] shadow-sm" : "bg-white text-[#3D3935] border-[#EDEEEE] hover:bg-gray-50"
              }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-700 shrink-0 border transition-all ${categoryFilter === cat.id ? "bg-[#007042] text-white border-[#007042] shadow-sm" : "bg-white text-[#3D3935] border-[#EDEEEE] hover:bg-gray-50"
                }`}
            >
              {cat.emoji} {cat.name}
            </button>
          ))}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-[#EDEEEE] p-12 text-center">
          <span className="text-4xl mb-3 block">☕</span>
          <h3 className="text-lg font-800 text-[#1E3932] mb-1">No Menu Offerings Found</h3>
          <p className="text-gray-500 text-xs font-500">Click &ldquo;+ Add New Item&rdquo; above to begin building your specialty coffee catalog.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-[#EDEEEE] overflow-hidden flex flex-col hover:shadow-md transition-shadow">
              <div className="relative h-36 sm:h-48 w-full bg-gray-100 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className={`w-full h-full object-cover transition-all duration-300 ${product.isAvailable ? 'opacity-100' : 'opacity-40 grayscale'}`}
                />
                {!product.isAvailable && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <span className="bg-[#7A003C] text-white font-800 text-xs px-3.5 py-1.5 rounded-full shadow-lg tracking-wider">
                      SOLD OUT
                    </span>
                  </div>
                )}
                {product.isFeatured && (
                  <div className="absolute top-3 left-3 bg-[#D2A049] text-white text-[10px] font-800 px-2.5 py-0.5 rounded-full shadow-md tracking-wider">
                    RESERVE FEATURED
                  </div>
                )}
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1 mb-2">
                  <h3 className="font-800 text-sm sm:text-base text-[#1E3932] line-clamp-1">{product.name}</h3>
                  <span className="text-[10px] font-700 text-[#007042] bg-[#007042]/10 px-2 py-0.5 rounded-full uppercase shrink-0">
                    {categories.find(c => c.id === product.category)?.name || product.category}
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <p className="text-[#007042] font-800 text-sm sm:text-base">{formatIDR(product.price)}</p>
                  {product.originalPrice && (
                    <p className="text-gray-400 font-500 text-xs line-through">{formatIDR(product.originalPrice)}</p>
                  )}
                </div>

                {product.toppings && product.toppings.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-1">
                    {product.toppings.map(t => (
                      <span key={t.id} className={`text-[9px] px-2 py-0.5 rounded-full border ${t.isAvailable === false ? 'bg-red-50 border-red-100 text-red-500 line-through' : 'bg-gray-50 border-gray-100 text-gray-600'}`}>
                        {t.emoji} {t.name}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-auto pt-3 border-t border-[#EDEEEE] flex flex-col sm:flex-row gap-2">
                  <button
                    onClick={() => handleToggleStatus(product.id, product.isAvailable)}
                    disabled={loadingId === product.id}
                    className={`w-full sm:flex-1 py-2 text-xs font-700 rounded-xl transition-all ${
                      product.isAvailable 
                        ? "bg-[#7A003C]/10 text-[#7A003C] hover:bg-[#7A003C]/20" 
                        : "bg-[#007042]/10 text-[#007042] hover:bg-[#007042]/20"
                    }`}
                  >
                    {product.isAvailable ? "Mark Sold Out" : "Mark In Stock"}
                  </button>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => handleOpenModal(product)}
                      className="flex-1 px-3 py-2 bg-gray-50 text-gray-700 hover:bg-gray-100 text-xs font-700 rounded-xl transition-colors"
                      title="Edit Offering"
                    >
                      <Edit2 size={14} className="inline mr-1" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      disabled={loadingId === product.id}
                      className="p-2 bg-red-50 text-[#7A003C] hover:bg-red-100 rounded-xl transition-colors"
                      title="Delete Offering"
                    >
                      <Trash2 size={14} />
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}>
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="p-5 border-b border-[#EDEEEE] flex justify-between items-center bg-white z-10 shrink-0">
              <h2 className="text-xl font-800 text-[#1E3932]">{editingId ? "Edit Offering" : "Add New Coffee Offering"}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 text-2xl font-bold">&times;</button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col overflow-hidden flex-1">
              {/* Scrollable Body */}
              <div className="p-5 space-y-4 overflow-y-auto flex-1 custom-scrollbar">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-700 text-[#1E3932] uppercase tracking-wider mb-1">Offering Name</label>
                    <input required type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDEEEE] focus:border-[#007042] focus:ring-1 focus:ring-[#007042] outline-none text-sm font-500" placeholder="e.g. Single Origin V60 Pour-Over" />
                  </div>
                  <div>
                    <label className="block text-xs font-700 text-[#1E3932] uppercase tracking-wider mb-1">Price (IDR)</label>
                    <input required type="number" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDEEEE] focus:border-[#007042] focus:ring-1 focus:ring-[#007042] outline-none text-sm font-500" placeholder="38000" />
                  </div>
                  <div>
                    <label className="block text-xs font-700 text-[#1E3932] uppercase tracking-wider mb-1">Original Price (Strike-through, Optional)</label>
                    <input type="number" value={formData.originalPrice} onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDEEEE] focus:border-[#007042] focus:ring-1 focus:ring-[#007042] outline-none text-sm font-500" placeholder="45000" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-700 text-[#1E3932] uppercase tracking-wider mb-1">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => {
                        setFormData({ ...formData, category: e.target.value });
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDEEEE] focus:border-[#007042] focus:ring-1 focus:ring-[#007042] outline-none text-sm font-600 bg-white"
                    >
                      {categories.map(c => <option key={c.id} value={c.id}>{c.emoji} {c.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-700 text-[#1E3932] uppercase tracking-wider mb-1">Offering Photography</label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageSelect}
                      className="hidden"
                    />

                    {imagePreviewUrl ? (
                      <div className="flex items-center gap-3 p-2.5 bg-gray-50 border border-[#EDEEEE] rounded-2xl">
                        <div className="relative w-18 h-18 rounded-xl overflow-hidden border border-[#EDEEEE] group shrink-0 bg-gray-100 shadow-sm">
                          <img
                            src={imagePreviewUrl}
                            alt="Preview Offering"
                            className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-200"
                          />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-200">
                            <button
                              type="button"
                              onClick={handleRemoveImage}
                              className="p-1.5 bg-[#7A003C] hover:bg-red-700 text-white rounded-full transition-transform transform hover:scale-110 shadow-md cursor-pointer"
                              title="Remove Photo"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="px-3 py-1.5 bg-white border border-[#EDEEEE] hover:border-[#007042] text-xs font-700 text-[#1E3932] rounded-xl hover:bg-[#007042]/5 transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
                            >
                              <UploadCloud size={14} className="text-[#007042]" />
                              Change Photo
                            </button>
                            <button
                              type="button"
                              onClick={handleRemoveImage}
                              className="px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-xs font-700 text-[#7A003C] rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
                              title="Remove Photo"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                          <span className="text-[11px] text-gray-500 truncate flex items-center gap-1.5 font-500">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#007042] inline-block"></span>
                            {imageFile ? "1:1 crop ready for upload" : "Stored offering image"}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full border-2 border-dashed border-[#EDEEEE] hover:border-[#007042] bg-[#F7F7F7] hover:bg-[#007042]/5 rounded-2xl p-4 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all group"
                      >
                        <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-[#EDEEEE] flex items-center justify-center text-gray-400 group-hover:text-[#007042] group-hover:scale-110 transition-all">
                          <UploadCloud size={18} />
                        </div>
                        <span className="text-xs font-700 text-gray-700 group-hover:text-[#1E3932]">
                          Upload Offering Photo
                        </span>
                        <span className="text-[10px] text-gray-400 font-500">
                          JPG/PNG format • 1:1 square crop
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-700 text-[#1E3932] uppercase tracking-wider mb-1">Tasting Notes & Description</label>
                  <textarea required rows={2} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDEEEE] focus:border-[#007042] focus:ring-1 focus:ring-[#007042] outline-none text-sm font-500 resize-none" placeholder="Tasting notes (e.g. Jasmine, Meyer lemon, honey finish), origin, roast level..." />
                </div>

                {/* Customizations Section */}
                <div className="bg-[#F7F7F7] p-4 rounded-2xl border border-[#EDEEEE]">
                  <label className="block text-xs font-700 text-[#1E3932] uppercase tracking-wider mb-0.5">Available Add-ons & Customizations</label>
                  <p className="text-xs text-gray-500 font-500 mb-3">Select milk alternatives, espresso shots, or syrups customers can pair with this beverage.</p>
                  <div className="flex flex-wrap gap-2 items-start max-h-40 overflow-y-auto p-1 custom-scrollbar">
                    {toppings.map((topping) => {
                      const selectedT = selectedToppings.find(t => t.id === topping.id);
                      const isSelected = !!selectedT;
                      const isAvailable = selectedT ? (selectedT.isAvailable !== false) : true;
                      return (
                        <div key={topping.id} className="flex flex-col gap-1 items-center">
                          <div
                            onClick={() => handleToggleTopping(topping)}
                            className={`cursor-pointer px-3 py-1.5 rounded-full border text-xs font-700 transition-all ${isSelected
                                ? "bg-[#007042] border-[#007042] text-white shadow-sm"
                                : "bg-white border-[#EDEEEE] text-[#3D3935] hover:border-[#007042]"
                              }`}
                          >
                            {topping.emoji} {topping.name} <span className={isSelected ? "text-emerald-100 font-500" : "text-gray-400 font-500"}>+{topping.price / 1000}k</span>
                          </div>
                          {isSelected && (
                            <button
                              type="button"
                              onClick={() => handleToggleToppingAvailability(topping.id)}
                              title="Toggle add-on availability"
                              className={`text-[9px] font-800 px-2 py-0.5 rounded-full text-center transition-colors shadow-xs ${isAvailable ? 'bg-[#007042]/10 text-[#007042]' : 'bg-[#7A003C]/10 text-[#7A003C]'}`}
                            >
                              {isAvailable ? "✓ In Stock" : "❌ Sold Out"}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-3 pb-2">
                  <div className="flex items-center justify-between bg-white p-3.5 rounded-xl border border-[#EDEEEE]">
                    <div>
                      <span className="text-sm font-700 text-[#1E3932] block">Inventory Status</span>
                      <p className="text-xs text-gray-500 font-500 mt-0.5">Is this offering currently available for order?</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-700 ${formData.isAvailable ? 'text-[#007042]' : 'text-gray-400'}`}>In Stock</span>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, isAvailable: !formData.isAvailable })}
                        className={`w-12 h-6 rounded-full relative transition-colors ${formData.isAvailable ? 'bg-[#007042]' : 'bg-gray-300'}`}
                      >
                        <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${formData.isAvailable ? 'left-7' : 'left-1'}`} />
                      </button>
                      <span className={`text-xs font-700 ${!formData.isAvailable ? 'text-[#7A003C]' : 'text-gray-400'}`}>Sold Out</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between bg-white p-3.5 rounded-xl border border-[#EDEEEE]">
                    <label htmlFor="isFeatured" className="text-sm font-700 text-[#1E3932] cursor-pointer">
                      Feature in Reserve Showcase 🌟
                      <p className="text-xs text-gray-500 font-500 mt-0.5">Highlight on homepage tasting flights and menu book headers</p>
                    </label>
                    <input
                      type="checkbox"
                      id="isFeatured"
                      checked={formData.isFeatured}
                      onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                      className="w-5 h-5 accent-[#007042] rounded cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="p-5 border-t border-[#EDEEEE] flex gap-3 bg-white shrink-0">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-2.5 rounded-full border border-[#EDEEEE] text-gray-700 font-700 text-sm hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="flex-1 px-4 py-2.5 rounded-full bg-[#007042] hover:bg-[#016241] text-white font-700 text-sm transition-all shadow-md active:scale-95 disabled:opacity-50">
                  {isSubmitting ? "Saving Offering..." : "Save Offering"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Image Cropper Modal (1:1 Square Ratio for Products) */}
      <ImageCropperModal
        isOpen={isCropperOpen}
        imageSrc={cropperSource}
        fileName={cropperFileName}
        aspectRatio={1}
        aspectRatioLabel="1:1 (Square)"
        title="Crop Offering Photo (1:1)"
        onCropComplete={handleCropComplete}
        onCancel={handleCropCancel}
      />
    </div>
  );
}
