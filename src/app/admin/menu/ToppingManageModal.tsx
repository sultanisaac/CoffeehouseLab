import { useState, useEffect } from "react";
import { Topping } from "@/lib/redis";
import { X, Edit2, Trash2, Plus, Save } from "lucide-react";
import toast from "react-hot-toast";

interface ToppingManageModalProps {
  isOpen: boolean;
  onClose: () => void;
  toppings: Topping[];
  onToppingsChange: (newToppings: Topping[]) => void;
}

export default function ToppingManageModal({ isOpen, onClose, toppings, onToppingsChange }: ToppingManageModalProps) {
  const [localToppings, setLocalToppings] = useState<Topping[]>(toppings);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<Topping>({
    id: "",
    name: "",
    emoji: "",
    price: 0,
  });

  useEffect(() => {
    setLocalToppings(toppings);
  }, [toppings]);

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
    setFormData({ id: "", name: "", emoji: "", price: 0 });
  };

  const handleEdit = (top: Topping) => {
    setEditingId(top.id);
    setFormData({ ...top });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus topping ini? (Pastikan tidak ada produk yang masih menggunakan topping ini)")) return;
    
    try {
      const res = await fetch(`/api/toppings/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Gagal menghapus topping");
      
      const newToppings = localToppings.filter(t => t.id !== id);
      setLocalToppings(newToppings);
      onToppingsChange(newToppings);
      toast.success("Topping dihapus");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) {
      toast.error("Nama wajib diisi");
      return;
    }

    try {
      const isNew = !editingId;
      const payload = { ...formData };
      
      // Auto-generate ID for new toppings behind the scenes
      if (isNew && !payload.id) {
        payload.id = `top_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      }

      const method = isNew ? "POST" : "PUT";
      const url = isNew ? `/api/toppings` : `/api/toppings/${editingId}`;
      
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Gagal menyimpan topping");

      const { topping } = await res.json();
      
      let newToppings;
      if (!isNew) {
        newToppings = localToppings.map(t => t.id === topping.id ? topping : t);
      } else {
        newToppings = [...localToppings, topping];
      }
      
      setLocalToppings(newToppings);
      onToppingsChange(newToppings);
      toast.success("Topping disimpan");
      resetForm();
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-[#FFFFFA] w-full max-w-2xl rounded-2xl shadow-xl flex flex-col max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#C8A36E]/20">
          <h2 className="text-xl font-700 text-[#362321]">Kelola Topping</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1 overflow-hidden">
          {/* Form */}
          <form onSubmit={handleSubmit} className="mb-4 shrink-0 bg-gray-50 p-4 rounded-xl border border-gray-100">
            <h3 className="text-sm font-600 mb-4">{editingId ? "Edit Topping" : "Tambah Topping Baru"}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-500 mb-1">Nama (misal: Ekstra Keju)</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border focus:ring-2 focus:ring-[#C8A36E]/20 focus:border-[#C8A36E] outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-500 mb-1">Harga (Angka)</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 rounded-lg border focus:ring-2 focus:ring-[#C8A36E]/20 focus:border-[#C8A36E] outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-500 mb-1">Emoji (misal: 🧀)</label>
                <input
                  type="text"
                  required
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
                {editingId ? "Simpan Perubahan" : "Tambah Topping"}
              </button>
            </div>
          </form>

          {/* List */}
          <div className="space-y-3 overflow-y-auto flex-1 pr-2 custom-scrollbar">
            {localToppings.map((top) => (
              <div key={top.id} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{top.emoji}</span>
                  <div>
                    <div className="font-600 text-[#362321]">{top.name}</div>
                    <div className="text-xs text-gray-500">ID: {top.id} • Harga: Rp {top.price.toLocaleString("id-ID")}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => handleEdit(top)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Edit2 size={18} />
                  </button>
                  <button onClick={() => handleDelete(top.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
            {localToppings.length === 0 && (
              <div className="text-center py-8 text-gray-500 text-sm">
                Belum ada topping.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
