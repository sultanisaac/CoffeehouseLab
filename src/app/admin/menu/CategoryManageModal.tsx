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
      className="flex items-center justify-between p-4 bg-white border border-[#EDEEEE] rounded-2xl shadow-xs hover:border-[#007042]/30 transition-all"
    >
      <div className="flex items-center gap-3">
        <div
          onPointerDown={(e) => dragControls.start(e)}
          style={{ touchAction: "none" }}
          className="p-1 -ml-1 cursor-grab active:cursor-grabbing text-gray-400 hover:text-[#007042]"
        >
          <GripVertical size={20} />
        </div>
        <span className="text-2xl">{cat.emoji}</span>
        <div>
          <div className="font-700 text-[#1E3932] text-sm">{cat.name}</div>
          <div className="text-[10px] text-gray-400 font-600 uppercase tracking-wider">ID: {cat.id}</div>
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        <button type="button" onClick={() => onEdit(cat)} className="p-2 text-[#007042] hover:bg-[#007042]/10 rounded-xl transition-colors" title="Edit Category">
          <Edit2 size={16} />
        </button>
        <button type="button" onClick={() => onDelete(cat.id)} className="p-2 text-[#7A003C] hover:bg-red-50 rounded-xl transition-colors" title="Delete Category">
          <Trash2 size={16} />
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
    if (!confirm("Permanently delete this category? (Ensure no active offerings are assigned to it)")) return;
    
    try {
      const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete category");
      
      const newCats = localCategories.filter(c => c.id !== id);
      setLocalCategories(newCats);
      onCategoriesChange(newCats);
      toast.success("Category deleted");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.id || !formData.name) {
      toast.error("Category ID and Name are required");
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

      if (!res.ok) throw new Error("Failed to save category");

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
      toast.success("Category saved");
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
      
      if (!res.ok) throw new Error("Failed to reorder categories");
      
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
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#EDEEEE]">
          <div>
            <h2 className="text-xl font-800 text-[#1E3932] tracking-tight">Manage Offering Categories</h2>
            <p className="text-xs text-gray-500 font-500 mt-0.5">Organize beverage & bakery categories with drag-and-drop order</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1 overflow-hidden">
          {/* Form */}
          <form onSubmit={handleSubmit} className="mb-4 shrink-0 bg-[#F7F7F7] p-4 rounded-2xl border border-[#EDEEEE]">
            <h3 className="text-xs font-700 uppercase tracking-wider text-[#1E3932] mb-3">{editingId ? "Edit Category" : "Add New Category"}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <div>
                <label className="block text-xs font-700 text-[#1E3932] mb-1">Category Name (e.g. Espresso Reserve)</label>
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
                  className="w-full px-3 py-2 rounded-xl border border-[#EDEEEE] focus:ring-1 focus:ring-[#007042] focus:border-[#007042] outline-none text-sm font-500 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-700 text-[#1E3932] mb-1">Emoji Icon (e.g. ☕) - Optional</label>
                <input
                  type="text"
                  value={formData.emoji}
                  onChange={(e) => setFormData({ ...formData, emoji: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#EDEEEE] focus:ring-1 focus:ring-[#007042] focus:border-[#007042] outline-none text-sm font-500 bg-white"
                />
              </div>
            </div>
            
            <div className="flex justify-end gap-2">
              {editingId && (
                <button type="button" onClick={resetForm} className="px-4 py-2 text-xs font-700 text-gray-500 hover:bg-gray-200 rounded-xl transition-colors">
                  Cancel
                </button>
              )}
              <button type="submit" className="bg-[#007042] hover:bg-[#016241] text-white px-4 py-2 rounded-xl text-xs font-700 shadow-sm flex items-center gap-1.5 transition-all">
                {editingId ? <Save size={14} /> : <Plus size={14} />}
                {editingId ? "Save Changes" : "Add Category"}
              </button>
            </div>
          </form>

          {/* List */}
          <div className="space-y-2.5 overflow-y-auto flex-1 pr-1 custom-scrollbar">
            <Reorder.Group axis="y" values={localCategories} onReorder={handleReorder} className="space-y-2.5">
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
              <div className="text-center py-10 text-gray-400 text-xs font-500">
                No categories created yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
