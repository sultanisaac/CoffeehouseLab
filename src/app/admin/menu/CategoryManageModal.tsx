import { useState, useEffect } from "react";
import { DynamicCategory } from "@/lib/redis";
import { X, Edit2, Trash2, Plus, Save, GripVertical } from "lucide-react";
import toast from "react-hot-toast";
import { Reorder, useDragControls } from "framer-motion";

interface CategoryManageModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: DynamicCategory[];
  onCategoriesChange: (newCategories: DynamicCategory[]) => void;
}

const CategoryItem = ({
  cat,
  onEdit,
  onDelete
}: {
  cat: DynamicCategory;
  onEdit: (cat: DynamicCategory) => void;
  onDelete: (id: string) => void;
}) => {
  const dragControls = useDragControls();

  return (
    <Reorder.Item
      value={cat}
      dragListener={false}
      dragControls={dragControls}
      className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl shadow-sm"
    >
      <div className="flex items-center gap-3">
        <div
          onPointerDown={(e) => dragControls.start(e)}
          style={{ touchAction: "none" }}
          className="p-1 -ml-1 cursor-grab active:cursor-grabbing"
        >
          <GripVertical className="text-gray-300" size={20} />
        </div>
        <span className="text-2xl">{cat.emoji}</span>
        <div>
          <div className="font-600 text-[#362321]">{cat.name}</div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" onClick={() => onEdit(cat)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
          <Edit2 size={18} />
        </button>
        <button type="button" onClick={() => onDelete(cat.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
          <Trash2 size={18} />
        </button>
      </div>
    </Reorder.Item>
  );
};

export default function CategoryManageModal({ isOpen, onClose, categories, onCategoriesChange }: CategoryManageModalProps) {
  const [localCategories, setLocalCategories] = useState<DynamicCategory[]>(categories);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<DynamicCategory>({
    id: "",
    name: "",
    emoji: "",
    order: 0,
    bgColor: "",
  });

  useEffect(() => {
    setLocalCategories(categories);
  }, [categories]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resetForm = () => {
    setEditingId(null);
    setFormData({ id: "", name: "", emoji: "", order: 0, bgColor: "" });
  };

  const handleEdit = (cat: DynamicCategory) => {
    setEditingId(cat.id);
    setFormData({ ...cat });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus kategori ini? (Pastikan tidak ada produk yang masih menggunakan kategori ini)")) return;
    
    try {
      const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Gagal menghapus kategori");
      
      const newCats = localCategories.filter(c => c.id !== id);
      setLocalCategories(newCats);
      onCategoriesChange(newCats);
      toast.success("Kategori dihapus");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.id || !formData.name) {
      toast.error("ID dan Nama wajib diisi");
      return;
    }

    try {
      const method = editingId ? "PUT" : "POST";
      const url = editingId ? `/api/categories/${editingId}` : `/api/categories`;
      
      const maxOrder = localCategories.length > 0 ? Math.max(...localCategories.map(c => c.order)) : 0;
      const dataToSubmit = { 
        ...formData, 
        order: editingId ? formData.order : maxOrder + 1 
      };
      
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataToSubmit),
      });

      if (!res.ok) throw new Error("Gagal menyimpan kategori");

      const { category } = await res.json();
      
      let newCats;
      if (editingId) {
        newCats = localCategories.map(c => c.id === category.id ? category : c);
      } else {
        newCats = [...localCategories, category];
      }
      
      const sortedCats = newCats.sort((a, b) => a.order - b.order);
      setLocalCategories(sortedCats);
      onCategoriesChange(sortedCats);
      toast.success("Kategori disimpan");
      resetForm();
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleReorder = async (newOrder: DynamicCategory[]) => {
    setLocalCategories(newOrder);
    
    try {
      const categoryIds = newOrder.map(c => c.id);
      const res = await fetch('/api/categories/reorder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ categoryIds })
      });
      
      if (!res.ok) throw new Error("Gagal menyusun ulang");
      
      const data = await res.json();
      setLocalCategories(data.categories);
      onCategoriesChange(data.categories);
    } catch (error: any) {
      toast.error(error.message);
      setLocalCategories(categories);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-[#FFFFFA] w-full max-w-2xl rounded-2xl shadow-xl flex flex-col max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#C8A36E]/20">
          <h2 className="text-xl font-700 text-[#362321]">Kelola Kategori</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1 overflow-hidden">
          {/* Form */}
          <form onSubmit={handleSubmit} className="mb-4 shrink-0 bg-gray-50 p-4 rounded-xl border border-gray-100">
            <h3 className="text-sm font-600 mb-4">{editingId ? "Edit Kategori" : "Tambah Kategori Baru"}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-500 mb-1">Nama Kategori (misal: Minuman Panas)</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => {
                    const newName = e.target.value;
                    if (!editingId) {
                      setFormData({ 
                        ...formData, 
                        name: newName, 
                        id: newName.toUpperCase().replace(/\s+/g, '_').replace(/[^A-Z0-9_]/g, '')
                      });
                    } else {
                      setFormData({ ...formData, name: newName });
                    }
                  }}
                  className="w-full px-3 py-2 rounded-lg border focus:ring-2 focus:ring-[#C8A36E]/20 focus:border-[#C8A36E] outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-500 mb-1">Emoji (misal: ☕) - Opsional</label>
                <input
                  type="text"
                  value={formData.emoji}
                  onChange={(e) => setFormData({ ...formData, emoji: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border focus:ring-2 focus:ring-[#C8A36E]/20 focus:border-[#C8A36E] outline-none transition-all"
                />
              </div>
            </div>
            
            <div className="flex justify-end gap-2">
              {editingId && (
                <button type="button" onClick={resetForm} className="px-4 py-2 text-sm text-gray-500 hover:bg-gray-100 rounded-lg">
                  Batal
                </button>
              )}
              <button type="submit" className="bg-[#362321] text-white px-4 py-2 rounded-lg text-sm font-500 hover:bg-black flex items-center gap-2">
                {editingId ? <Save size={16} /> : <Plus size={16} />}
                {editingId ? "Simpan Perubahan" : "Tambah Kategori"}
              </button>
            </div>
          </form>

          {/* List */}
          <div className="space-y-3 overflow-y-auto flex-1 pr-2 custom-scrollbar">
            <Reorder.Group axis="y" values={localCategories} onReorder={handleReorder} className="space-y-3">
              {localCategories.map((cat) => (
                <CategoryItem
                  key={cat.id}
                  cat={cat}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </Reorder.Group>
            {localCategories.length === 0 && (
              <div className="text-center py-8 text-gray-500 text-sm">
                Belum ada kategori.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

