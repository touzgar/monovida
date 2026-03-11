"use client";

import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Package,
  RefreshCw,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import Image from "next/image";
import ProductModal from "@/components/admin/product-modal";

interface Product {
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
  createdAt: string;
}

const badgeColors: Record<string, string> = {
  new: "bg-blue-50 text-blue-600",
  sale: "bg-red-50 text-red-600",
  "best-seller": "bg-[#C9A96E]/10 text-[#C9A96E]",
};

function SortIcon({
  field,
  sortField,
  sortDir,
}: {
  field: "name" | "price" | "stock" | "createdAt";
  sortField: "name" | "price" | "stock" | "createdAt";
  sortDir: "asc" | "desc";
}) {
  if (sortField !== field) return <ChevronDown size={12} className="text-[#8C8680]/30" />;
  return sortDir === "asc" ? (
    <ChevronUp size={12} className="text-[#C9A96E]" />
  ) : (
    <ChevronDown size={12} className="text-[#C9A96E]" />
  );
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [sortField, setSortField] = useState<"name" | "price" | "stock" | "createdAt">("createdAt");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    const res = await fetch("/api/admin/products");
    const data = await res.json();
    setProducts(data);
    setLoading(false);
  };

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      const res = await fetch("/api/admin/products");
      const data = await res.json();
      if (active) {
        setProducts(data);
        setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  const handleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    setDeleteConfirm(null);
    fetchProducts();
  };

  const categories = ["all", ...Array.from(new Set(products.map((p) => p.category)))];

  const filtered = products
    .filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchCat = categoryFilter === "all" || p.category === categoryFilter;
      return matchSearch && matchCat;
    })
    .sort((a, b) => {
      const factor = sortDir === "asc" ? 1 : -1;
      if (sortField === "name") return a.name.localeCompare(b.name) * factor;
      if (sortField === "price") return (a.price - b.price) * factor;
      if (sortField === "stock") return (a.stock - b.stock) * factor;
      return (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()) * factor;
    });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1B18] tracking-tight">Produits</h1>
          <p className="text-sm text-[#8C8680] mt-0.5">
            {products.length} produit{products.length !== 1 ? "s" : ""} au total
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={fetchProducts}
            className="p-2.5 hover:bg-white border border-[#E8E4DC] rounded-lg transition-colors"
            title="Actualiser"
          >
            <RefreshCw size={15} className="text-[#8C8680]" />
          </button>
          <button
            onClick={() => {
              setEditProduct(null);
              setModalOpen(true);
            }}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#C9A96E] hover:bg-[#B8924A] text-white text-sm font-semibold rounded-lg transition-colors"
          >
            <Plus size={15} />
            Nouveau produit
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 bg-white p-4 rounded-xl border border-[#E8E4DC]">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8680]" />
          <input
            type="text"
            placeholder="Rechercher un produit..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-[#F2F1EE] border border-transparent rounded-lg text-sm text-[#1C1B18] placeholder:text-[#8C8680] focus:outline-none focus:border-[#C9A96E] transition-colors"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                categoryFilter === cat
                  ? "bg-[#C9A96E] text-white"
                  : "bg-[#F2F1EE] text-[#8C8680] hover:text-[#1C1B18]"
              }`}
            >
              {cat === "all" ? "Tous" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-[#E8E4DC] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E8E4DC] bg-[#FAFAF7]">
                <th className="text-left px-5 py-3.5">
                  <button
                    onClick={() => handleSort("name")}
                    className="flex items-center gap-1 text-xs font-bold text-[#8C8680] uppercase tracking-wider hover:text-[#1C1B18] transition-colors"
                  >
                    Produit <SortIcon field="name" sortField={sortField} sortDir={sortDir} />
                  </button>
                </th>
                <th className="text-left px-4 py-3.5 text-xs font-bold text-[#8C8680] uppercase tracking-wider">
                  Catégorie
                </th>
                <th className="text-left px-4 py-3.5">
                  <button
                    onClick={() => handleSort("price")}
                    className="flex items-center gap-1 text-xs font-bold text-[#8C8680] uppercase tracking-wider hover:text-[#1C1B18] transition-colors"
                  >
                    Prix <SortIcon field="price" sortField={sortField} sortDir={sortDir} />
                  </button>
                </th>
                <th className="text-left px-4 py-3.5">
                  <button
                    onClick={() => handleSort("stock")}
                    className="flex items-center gap-1 text-xs font-bold text-[#8C8680] uppercase tracking-wider hover:text-[#1C1B18] transition-colors"
                  >
                    Stock <SortIcon field="stock" sortField={sortField} sortDir={sortDir} />
                  </button>
                </th>
                <th className="text-left px-4 py-3.5 text-xs font-bold text-[#8C8680] uppercase tracking-wider">
                  Badge
                </th>
                <th className="text-right px-5 py-3.5 text-xs font-bold text-[#8C8680] uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E4DC]/60">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center">
                    <Package size={32} className="text-[#E8E4DC] mx-auto mb-3" />
                    <p className="text-sm text-[#8C8680]">Chargement...</p>
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center">
                    <Package size={32} className="text-[#E8E4DC] mx-auto mb-3" />
                    <p className="text-sm text-[#8C8680]">Aucun produit trouvé</p>
                  </td>
                </tr>
              ) : (
                filtered.map((product) => (
                  <tr key={product.id} className="hover:bg-[#FAFAF7] transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#F2F1EE] overflow-hidden shrink-0 border border-[#E8E4DC]">
                          {product.image ? (
                            <Image
                              src={product.image}
                              alt={product.name}
                              width={40}
                              height={40}
                              className="object-cover w-full h-full"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Package size={16} className="text-[#8C8680]/40" />
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-[#1C1B18]">{product.name}</p>
                          <p className="text-xs text-[#8C8680]">{product.weight ?? "—"}</p>
                        </div>
                        {product.featured && (
                          <span className="text-[9px] font-bold px-1.5 py-0.5 bg-[#C9A96E]/10 text-[#C9A96E] rounded-full uppercase tracking-wider">
                            ★ Vedette
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="text-xs font-semibold px-2.5 py-1 bg-[#F2F1EE] text-[#8C8680] rounded-full">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-bold text-[#1C1B18]">
                      {product.price.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          product.stock === 0
                            ? "bg-red-50 text-red-600"
                            : product.stock <= 5
                              ? "bg-amber-50 text-amber-600"
                              : "bg-emerald-50 text-emerald-600"
                        }`}
                      >
                        {product.stock === 0 ? "Rupture" : product.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      {product.badge ? (
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide ${
                            badgeColors[product.badge] ?? "bg-[#F2F1EE] text-[#8C8680]"
                          }`}
                        >
                          {product.badge}
                        </span>
                      ) : (
                        <span className="text-[#8C8680]/40 text-xs">—</span>
                      )}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => {
                            setEditProduct(product);
                            setModalOpen(true);
                          }}
                          className="p-1.5 hover:bg-[#C9A96E]/10 rounded-lg transition-colors group"
                          title="Modifier"
                        >
                          <Pencil size={14} className="text-[#8C8680] group-hover:text-[#C9A96E]" />
                        </button>
                        {deleteConfirm === product.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleDelete(product.id)}
                              className="px-2 py-1 text-[10px] font-bold bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
                            >
                              Confirmer
                            </button>
                            <button
                              onClick={() => setDeleteConfirm(null)}
                              className="px-2 py-1 text-[10px] font-bold bg-[#F2F1EE] text-[#8C8680] rounded-md hover:bg-[#E8E4DC] transition-colors"
                            >
                              Annuler
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setDeleteConfirm(product.id)}
                            className="p-1.5 hover:bg-red-50 rounded-lg transition-colors group"
                            title="Supprimer"
                          >
                            <Trash2 size={14} className="text-[#8C8680] group-hover:text-red-500" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ProductModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={fetchProducts}
        product={editProduct}
      />
    </div>
  );
}
