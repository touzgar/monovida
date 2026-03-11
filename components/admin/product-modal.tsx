"use client";

import { useState, useEffect } from "react";
import { X, Loader2, Package, Upload } from "lucide-react";
import Image from "next/image";
import { useUploadThing } from "@/lib/uploadthing";

interface ProductModalProps {
  open: boolean;
  onClose: () => void;
  onSave: () => void;
  product?: {
    id: string;
    name: string;
    slug: string;
    description?: string | null;
    price: number;
    image?: string | null;
    category: string;
    weight?: string | null;
    stock: number;
    featured: boolean;
    badge?: string | null;
  } | null;
}

const CATEGORIES = ["Miels", "Confitures", "Pâtes", "Huiles", "Compotes", "Autres"];

export default function ProductModal({ open, onClose, onSave, product }: ProductModalProps) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    price: "",
    image: "",
    category: "Miels",
    weight: "",
    stock: "0",
    featured: false,
    badge: "",
  });

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        slug: product.slug,
        description: product.description ?? "",
        price: product.price.toString(),
        image: product.image ?? "",
        category: product.category,
        weight: product.weight ?? "",
        stock: product.stock.toString(),
        featured: product.featured,
        badge: product.badge ?? "",
      });
    } else {
      setForm({
        name: "",
        slug: "",
        description: "",
        price: "",
        image: "",
        category: "Miels",
        weight: "",
        stock: "0",
        featured: false,
        badge: "",
      });
    }
  }, [product, open]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const [imgUploading, setImgUploading] = useState(false);
  const { startUpload: uploadProductImg } = useUploadThing("productImageUploader", {
    onClientUploadComplete: (res) => {
      const url = res[0]?.ufsUrl ?? res[0]?.url;
      if (url) setForm((prev) => ({ ...prev, image: url }));
      setImgUploading(false);
    },
    onUploadError: () => setImgUploading(false),
  });

  const slugify = (str: string) =>
    str
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "")
      .replace(/-+/g, "-");

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setForm((prev) => ({
      ...prev,
      name,
      slug: slugify(name),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const url = product
        ? `/api/admin/products/${product.id}`
        : "/api/admin/products";
      const method = product ? "PUT" : "POST";
      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      onSave();
      onClose();
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto z-10">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8E4DC] sticky top-0 bg-white z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#C9A96E]/10 rounded-lg flex items-center justify-center">
              <Package size={16} className="text-[#C9A96E]" />
            </div>
            <h2 className="font-bold text-[#1C1B18] text-base">
              {product ? "Modifier le produit" : "Nouveau produit"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-[#F2F1EE] rounded-lg transition-colors"
          >
            <X size={17} className="text-[#8C8680]" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {/* Name */}
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-[#1C1B18] uppercase tracking-wider mb-1.5">
                Nom du produit *
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleNameChange}
                required
                placeholder="Ex: Miel d'Acacia Bio"
                className="w-full px-3 py-2.5 border border-[#E8E4DC] rounded-lg text-sm text-[#1C1B18] placeholder:text-[#8C8680] focus:outline-none focus:border-[#C9A96E] transition-colors"
              />
            </div>

            {/* Slug */}
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-[#1C1B18] uppercase tracking-wider mb-1.5">
                Slug URL *
              </label>
              <input
                name="slug"
                value={form.slug}
                onChange={handleChange}
                required
                placeholder="miel-acacia-bio"
                className="w-full px-3 py-2.5 border border-[#E8E4DC] rounded-lg text-sm text-[#1C1B18] font-mono placeholder:text-[#8C8680] focus:outline-none focus:border-[#C9A96E] bg-[#F2F1EE] transition-colors"
              />
            </div>

            {/* Price */}
            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] uppercase tracking-wider mb-1.5">
                Prix (€) *
              </label>
              <input
                name="price"
                type="number"
                step="0.01"
                min="0"
                value={form.price}
                onChange={handleChange}
                required
                placeholder="18.00"
                className="w-full px-3 py-2.5 border border-[#E8E4DC] rounded-lg text-sm text-[#1C1B18] placeholder:text-[#8C8680] focus:outline-none focus:border-[#C9A96E] transition-colors"
              />
            </div>

            {/* Stock */}
            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] uppercase tracking-wider mb-1.5">
                Stock
              </label>
              <input
                name="stock"
                type="number"
                min="0"
                value={form.stock}
                onChange={handleChange}
                placeholder="0"
                className="w-full px-3 py-2.5 border border-[#E8E4DC] rounded-lg text-sm text-[#1C1B18] placeholder:text-[#8C8680] focus:outline-none focus:border-[#C9A96E] transition-colors"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] uppercase tracking-wider mb-1.5">
                Catégorie *
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full px-3 py-2.5 border border-[#E8E4DC] rounded-lg text-sm text-[#1C1B18] focus:outline-none focus:border-[#C9A96E] bg-white transition-colors"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Weight */}
            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] uppercase tracking-wider mb-1.5">
                Poids / Volume
              </label>
              <input
                name="weight"
                value={form.weight}
                onChange={handleChange}
                placeholder="Ex: 500g, 250ml"
                className="w-full px-3 py-2.5 border border-[#E8E4DC] rounded-lg text-sm text-[#1C1B18] placeholder:text-[#8C8680] focus:outline-none focus:border-[#C9A96E] transition-colors"
              />
            </div>

            {/* Image - Upload + URL */}
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-[#1C1B18] uppercase tracking-wider mb-1.5">
                Image du produit
              </label>
              <div className="flex gap-2 items-start">
                <input
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="https://..."
                  className="flex-1 px-3 py-2.5 border border-[#E8E4DC] rounded-lg text-sm text-[#1C1B18] placeholder:text-[#8C8680] focus:outline-none focus:border-[#C9A96E] transition-colors"
                />
                <label className={`flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors border ${imgUploading ? "border-[#E8E4DC] text-[#8C8680] cursor-not-allowed" : "border-[#C9A96E] text-[#C9A96E] hover:bg-[#C9A96E] hover:text-white"}`}>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    disabled={imgUploading}
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      setImgUploading(true);
                      await uploadProductImg([file]);
                      e.target.value = "";
                    }}
                  />
                  {imgUploading ? <Loader2 size={13} className="animate-spin" /> : <Upload size={13} />}
                  {imgUploading ? "…" : "Upload"}
                </label>
              </div>
              {form.image && (
                <div className="mt-2 relative w-16 h-16 rounded-lg overflow-hidden border border-[#E8E4DC]">
                  <Image src={form.image} alt="preview" fill className="object-cover" />
                </div>
              )}
            </div>

            {/* Badge */}
            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] uppercase tracking-wider mb-1.5">
                Badge
              </label>
              <select
                name="badge"
                value={form.badge}
                onChange={handleChange}
                className="w-full px-3 py-2.5 border border-[#E8E4DC] rounded-lg text-sm text-[#1C1B18] focus:outline-none focus:border-[#C9A96E] bg-white transition-colors"
              >
                <option value="">Aucun</option>
                <option value="new">Nouveau</option>
                <option value="sale">Promo</option>
                <option value="best-seller">Best-seller</option>
              </select>
            </div>

            {/* Featured */}
            <div className="flex items-center gap-3 pt-6">
              <input
                type="checkbox"
                id="featured"
                name="featured"
                checked={form.featured}
                onChange={handleChange}
                className="w-4 h-4 rounded accent-[#C9A96E]"
              />
              <label
                htmlFor="featured"
                className="text-sm font-medium text-[#1C1B18] cursor-pointer"
              >
                Produit mis en avant
              </label>
            </div>

            {/* Description */}
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-[#1C1B18] uppercase tracking-wider mb-1.5">
                Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                placeholder="Description du produit..."
                className="w-full px-3 py-2.5 border border-[#E8E4DC] rounded-lg text-sm text-[#1C1B18] placeholder:text-[#8C8680] focus:outline-none focus:border-[#C9A96E] resize-none transition-colors"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-semibold text-[#8C8680] hover:text-[#1C1B18] hover:bg-[#F2F1EE] rounded-lg transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 bg-[#C9A96E] hover:bg-[#B8924A] text-white text-sm font-semibold rounded-lg transition-colors flex items-center gap-2 disabled:opacity-60"
            >
              {loading && <Loader2 size={14} className="animate-spin" />}
              {product ? "Enregistrer" : "Créer le produit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
