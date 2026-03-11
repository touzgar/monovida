"use client";

import { useState, useEffect } from "react";
import { Tag, Plus, Pencil, Trash2, GripVertical, Leaf, Droplets, Cookie, FlameKindling, Apple, Package, RefreshCw } from "lucide-react";

interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  icon?: string | null;
  color?: string | null;
  productCount?: number;
}

const ICON_MAP: Record<string, React.ElementType> = {
  leaf: Leaf, droplets: Droplets, cookie: Cookie, flame: FlameKindling, apple: Apple, package: Package,
};

const COLOR_OPTIONS = [
  { value: "amber", label: "Doré", bg: "bg-amber-50", text: "text-amber-600" },
  { value: "rose", label: "Rose", bg: "bg-rose-50", text: "text-rose-600" },
  { value: "emerald", label: "Vert", bg: "bg-emerald-50", text: "text-emerald-600" },
  { value: "blue", label: "Bleu", bg: "bg-blue-50", text: "text-blue-600" },
  { value: "purple", label: "Violet", bg: "bg-purple-50", text: "text-purple-600" },
];
const ICON_OPTIONS = [
  { value: "leaf", label: "Feuille" }, { value: "droplets", label: "Gouttes" },
  { value: "cookie", label: "Biscuit" }, { value: "flame", label: "Flamme" },
  { value: "apple", label: "Pomme" }, { value: "package", label: "Colis" },
];

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newMode, setNewMode] = useState(false);
  const [formData, setFormData] = useState<Partial<Category>>({});
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/categories");
      const data = await res.json();
      setCategories(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/admin/categories");
        const data = await res.json();
        if (active) setCategories(Array.isArray(data) ? data : []);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  const startEdit = (cat: Category) => { setEditingId(cat.id); setFormData({ ...cat }); setNewMode(false); };
  const startNew = () => { setNewMode(true); setEditingId(null); setFormData({ icon: "leaf", color: "amber" }); };
  const cancelEdit = () => { setEditingId(null); setNewMode(false); setFormData({}); };

  const handleSave = async () => {
    if (!formData.name || !formData.slug) return;
    setSaving(true);
    try {
      if (newMode) {
        await fetch("/api/admin/categories", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(formData) });
      } else {
        await fetch("/api/admin/categories", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...formData, id: editingId }) });
      }
      await load();
      cancelEdit();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await fetch("/api/admin/categories", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    setDeleteConfirm(null);
    await load();
  };

  const colorConfig = (color?: string | null) => COLOR_OPTIONS.find((c) => c.value === color) ?? COLOR_OPTIONS[0];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1B18] tracking-tight">Catégories</h1>
          <p className="text-sm text-[#8C8680] mt-0.5">{categories.length} catégorie{categories.length !== 1 ? "s" : ""}</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={load} disabled={loading} className="p-2.5 hover:bg-white border border-[#E8E4DC] rounded-lg transition-colors disabled:opacity-50">
            <RefreshCw size={15} className={`text-[#8C8680] ${loading ? "animate-spin" : ""}`} />
          </button>
          <button onClick={startNew} className="flex items-center gap-2 px-4 py-2.5 bg-[#C9A96E] hover:bg-[#B8924A] text-white text-sm font-semibold rounded-lg transition-colors">
            <Plus size={15} />
            Nouvelle catégorie
          </button>
        </div>
      </div>

      {newMode && (
        <div className="bg-white rounded-xl border-2 border-[#C9A96E] p-5 shadow-sm">
          <h3 className="font-bold text-[#1C1B18] mb-4 flex items-center gap-2"><Plus size={16} className="text-[#C9A96E]" />Nouvelle catégorie</h3>
          <CategoryForm data={formData} onChange={setFormData} onSave={handleSave} onCancel={cancelEdit} saving={saving} />
        </div>
      )}

      {loading ? (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-40 bg-white rounded-xl border border-[#E8E4DC] animate-pulse" />)}
        </div>
      ) : categories.length === 0 ? (
        <div className="bg-white rounded-xl border border-[#E8E4DC] py-16 text-center">
          <Tag size={36} className="text-[#E8E4DC] mx-auto mb-3" />
          <p className="font-semibold text-[#1C1B18]">Aucune catégorie</p>
          <p className="text-sm text-[#8C8680] mt-1">Créez votre première catégorie.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {categories.map((cat) => {
            const col = colorConfig(cat.color);
            const IconEl = ICON_MAP[cat.icon ?? "package"] ?? Tag;
            const isEditing = editingId === cat.id;
            return (
              <div key={cat.id} className={`bg-white rounded-xl border transition-all duration-200 ${isEditing ? "border-[#C9A96E] shadow-md" : "border-[#E8E4DC] hover:shadow-sm"}`}>
                {isEditing ? (
                  <div className="p-5">
                    <h3 className="font-bold text-[#1C1B18] mb-4 flex items-center gap-2"><Pencil size={14} className="text-[#C9A96E]" />Modifier</h3>
                    <CategoryForm data={formData} onChange={setFormData} onSave={handleSave} onCancel={cancelEdit} saving={saving} />
                  </div>
                ) : (
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${col.bg}`}><IconEl size={20} className={col.text} /></div>
                      <div className="flex items-center gap-1">
                        <button onClick={() => startEdit(cat)} className="p-1.5 hover:bg-[#C9A96E]/10 rounded-lg transition-colors group"><Pencil size={13} className="text-[#8C8680] group-hover:text-[#C9A96E]" /></button>
                        {deleteConfirm === cat.id ? (
                          <div className="flex gap-1">
                            <button onClick={() => handleDelete(cat.id)} className="px-2 py-1 text-[10px] font-bold bg-red-500 text-white rounded-md">Oui</button>
                            <button onClick={() => setDeleteConfirm(null)} className="px-2 py-1 text-[10px] font-bold bg-[#F2F1EE] text-[#8C8680] rounded-md">Non</button>
                          </div>
                        ) : (
                          <button onClick={() => setDeleteConfirm(cat.id)} className="p-1.5 hover:bg-red-50 rounded-lg transition-colors group"><Trash2 size={13} className="text-[#8C8680] group-hover:text-red-500" /></button>
                        )}
                        <GripVertical size={13} className="text-[#8C8680]/30 cursor-grab ml-0.5" />
                      </div>
                    </div>
                    <h3 className="font-bold text-[#1C1B18]">{cat.name}</h3>
                    <p className="text-xs text-[#8C8680] mt-1 leading-relaxed line-clamp-2">{cat.description}</p>
                    <div className="flex items-center justify-between mt-4">
                      <code className="text-[10px] text-[#8C8680] bg-[#F2F1EE] px-2 py-0.5 rounded">/{cat.slug}</code>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${col.bg} ${col.text}`}>{cat.productCount ?? 0} produit{(cat.productCount ?? 0) !== 1 ? "s" : ""}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function CategoryForm({ data, onChange, onSave, onCancel, saving }: {
  data: Partial<Category>; onChange: (d: Partial<Category>) => void; onSave: () => void; onCancel: () => void; saving: boolean;
}) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <label className="block text-xs font-semibold text-[#1C1B18] uppercase tracking-wider mb-1">Nom *</label>
          <input value={data.name ?? ""} onChange={(e) => onChange({ ...data, name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") })} placeholder="Miels & Nectars" className="w-full px-3 py-2 border border-[#E8E4DC] rounded-lg text-sm text-[#1C1B18] placeholder:text-[#8C8680] focus:outline-none focus:border-[#C9A96E] transition-colors" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#1C1B18] uppercase tracking-wider mb-1">Slug</label>
          <input value={data.slug ?? ""} onChange={(e) => onChange({ ...data, slug: e.target.value })} placeholder="miels" className="w-full px-3 py-2 border border-[#E8E4DC] rounded-lg text-sm text-[#1C1B18] font-mono placeholder:text-[#8C8680] bg-[#F2F1EE] focus:outline-none focus:border-[#C9A96E] transition-colors" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#1C1B18] uppercase tracking-wider mb-1">Icône</label>
          <select value={data.icon ?? "leaf"} onChange={(e) => onChange({ ...data, icon: e.target.value })} className="w-full px-3 py-2 border border-[#E8E4DC] rounded-lg text-sm text-[#1C1B18] bg-white focus:outline-none focus:border-[#C9A96E] transition-colors">
            {ICON_OPTIONS.map((i) => <option key={i.value} value={i.value}>{i.label}</option>)}
          </select>
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-semibold text-[#1C1B18] uppercase tracking-wider mb-1">Couleur</label>
          <div className="flex gap-2 flex-wrap">
            {COLOR_OPTIONS.map((c) => (
              <button key={c.value} type="button" onClick={() => onChange({ ...data, color: c.value })} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${data.color === c.value ? "bg-[#C9A96E] text-white ring-2 ring-[#C9A96E]/40" : "bg-[#F2F1EE] text-[#8C8680] hover:bg-[#E8E4DC]"}`}>
                {c.label}
              </button>
            ))}
          </div>
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-semibold text-[#1C1B18] uppercase tracking-wider mb-1">Description</label>
          <textarea value={data.description ?? ""} onChange={(e) => onChange({ ...data, description: e.target.value })} rows={2} placeholder="Description courte..." className="w-full px-3 py-2 border border-[#E8E4DC] rounded-lg text-sm text-[#1C1B18] placeholder:text-[#8C8680] focus:outline-none focus:border-[#C9A96E] resize-none transition-colors" />
        </div>
      </div>
      <div className="flex gap-2 justify-end pt-1">
        <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-semibold text-[#8C8680] hover:text-[#1C1B18] bg-[#F2F1EE] hover:bg-[#E8E4DC] rounded-lg transition-colors">Annuler</button>
        <button type="button" onClick={onSave} disabled={saving} className="px-5 py-2 bg-[#C9A96E] hover:bg-[#B8924A] text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-60">
          {saving ? "Enregistrement…" : "Enregistrer"}
        </button>
      </div>
    </div>
  );
}
