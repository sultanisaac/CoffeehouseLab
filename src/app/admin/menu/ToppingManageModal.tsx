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
    if (!confirm("Permanently delete this customization? (Ensure no active offerings are assigned to it)")) return;
    
    try {
      const res = await fetch(`/api/toppings/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete customization");
      
      const newToppings = localToppings.filter(t => t.id !== id);
      setLocalToppings(newToppings);
      onToppingsChange(newToppings);
      toast.success("Customization deleted");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) {
      toast.error("Customization name is required");
      return;
    }

    try {
      const isNew = !editingId;
      const payload = { ...formData };
      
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

      if (!res.ok) throw new Error("Failed to save customization");

      const { topping } = await res.json();
      
      let newToppings;
      if (!isNew) {
        newToppings = localToppings.map(t => t.id === topping.id ? topping : t);
      } else {
        newToppings = [...localToppings, topping];
      }
      
      setLocalToppings(newToppings);
      onToppingsChange(newToppings);
      toast.success("Customization saved");
      resetForm();
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#EDEEEE]">
          <div>
            <h2 className="text-xl font-800 text-[#1E3932] tracking-tight">Manage Customizations & Add-ons</h2>
            <p className="text-xs text-gray-500 font-500 mt-0.5">Configure milk alternatives, single-origin shots, and botanical infusions</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1 overflow-hidden">
          {/* Form */}
          <form onSubmit={handleSubmit} className="mb-4 shrink-0 bg-[#F7F7F7] p-4 rounded-2xl border border-[#EDEEEE]">
            <h3 className="text-xs font-700 uppercase tracking-wider text-[#1E3932] mb-3">{editingId ? "Edit Customization" : "Add New Customization"}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
              <div>
                <label className="block text-xs font-700 text-[#1E3932] mb-1">Name (e.g. Oat Milk)</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#EDEEEE] focus:ring-1 focus:ring-[#007042] focus:border-[#007042] outline-none text-sm font-500 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-700 text-[#1E3932] mb-1">Additional Price (IDR)</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 rounded-xl border border-[#EDEEEE] focus:ring-1 focus:ring-[#007042] focus:border-[#007042] outline-none text-sm font-500 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-700 text-[#1E3932] mb-1">Emoji (e.g. 🥛)</label>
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
                {editingId ? "Save Changes" : "Add Customization"}
              </button>
            </div>
          </form>

          {/* List */}
          <div className="space-y-2.5 overflow-y-auto flex-1 pr-1 custom-scrollbar">
            {localToppings.map((top) => (
              <div
                key={top.id}
                className="flex items-center justify-between p-3.5 bg-white border border-[#EDEEEE] rounded-2xl shadow-xs hover:border-[#007042]/30 transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{top.emoji}</span>
                  <div>
                    <div className="font-700 text-[#1E3932] text-sm">{top.name}</div>
                    <div className="text-xs font-700 text-[#007042]">+{top.price.toLocaleString("id-ID")} IDR</div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button type="button" onClick={() => handleEdit(top)} className="p-2 text-[#007042] hover:bg-[#007042]/10 rounded-xl transition-colors" title="Edit Customization">
                    <Edit2 size={16} />
                  </button>
                  <button type="button" onClick={() => handleDelete(top.id)} className="p-2 text-[#7A003C] hover:bg-red-50 rounded-xl transition-colors" title="Delete Customization">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
            {localToppings.length === 0 && (
              <div className="text-center py-10 text-gray-400 text-xs font-500">
                No customizations created yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
