"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ShoppingBag,
  Clock,
  Package,
  Truck,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface OrderItem {
  id: string;
  quantity: number;
  price: number;
  product: { id: string; name: string; image?: string | null; price: number };
}

interface Order {
  id: string;
  status: string;
  total: number;
  createdAt: string;
  shippingName?: string | null;
  shippingAddress?: string | null;
  shippingCity?: string | null;
  items: OrderItem[];
}

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; border: string; icon: React.ElementType }> = {
  PENDING: { label: "En attente", color: "text-amber-700", bg: "bg-amber-50", border: "border-amber-200", icon: Clock },
  PROCESSING: { label: "En traitement", color: "text-blue-700", bg: "bg-blue-50", border: "border-blue-200", icon: Package },
  SHIPPED: { label: "Expédiée", color: "text-purple-700", bg: "bg-purple-50", border: "border-purple-200", icon: Truck },
  DELIVERED: { label: "Livrée", color: "text-green-700", bg: "bg-green-50", border: "border-green-200", icon: CheckCircle2 },
  CANCELLED: { label: "Annulée", color: "text-red-600", bg: "bg-red-50", border: "border-red-200", icon: XCircle },
};

const STATUSES = ["", "PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const LIMIT = 8;

  const load = async (s = statusFilter, p = page) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(p), limit: String(LIMIT), ...(s ? { status: s } : {}) });
      const res = await fetch(`/api/account/orders?${params}`);
      const data = await res.json();
      setOrders(data.orders ?? []);
      setTotal(data.total ?? 0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleFilter = (s: string) => { setStatusFilter(s); setPage(1); load(s, 1); };
  const handlePage = (p: number) => { setPage(p); load(statusFilter, p); };
  const totalPages = Math.ceil(total / LIMIT);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1B18] dark:text-[#F0EDE8] tracking-tight">Mes commandes</h1>
          <p className="text-sm text-[#8C8680] dark:text-[#6B6862] mt-0.5">{total} commande{total !== 1 ? "s" : ""} au total</p>
        </div>
      </div>

      {/* Status filters */}
      <div className="bg-white dark:bg-[#1C1B18] rounded-xl border border-[#E8E4DC] dark:border-[#2E2D2A] p-3 flex flex-wrap gap-2">
        {STATUSES.map((s) => {
          const cfg = s ? STATUS_CONFIG[s] : null;
          return (
            <button
              key={s}
              onClick={() => handleFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                statusFilter === s
                  ? "bg-[#1C1B18] text-white dark:bg-[#F0EDE8] dark:text-[#1C1B18]"
                  : "bg-[#F2F1EE] dark:bg-[#242320] text-[#8C8680] dark:text-[#6B6862] hover:text-[#1C1B18] dark:hover:text-[#F0EDE8]"
              }`}
            >
              {s === "" ? "Toutes" : cfg?.label}
            </button>
          );
        })}
      </div>

      {/* Orders list */}
      <div className="space-y-3">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-24 bg-white dark:bg-[#1C1B18] rounded-xl border border-[#E8E4DC] dark:border-[#2E2D2A] animate-pulse" />
          ))
        ) : orders.length === 0 ? (
          <div className="bg-white dark:bg-[#1C1B18] rounded-xl border border-[#E8E4DC] dark:border-[#2E2D2A] py-20 text-center">
            <ShoppingBag size={36} className="mx-auto text-[#E8E4DC] dark:text-[#2E2D2A] mb-3" />
            <p className="text-[#8C8680] dark:text-[#6B6862] font-medium">Aucune commande trouvée</p>
          </div>
        ) : (
          orders.map((order) => {
            const cfg = STATUS_CONFIG[order.status] ?? STATUS_CONFIG.PENDING;
            const StatusIcon = cfg.icon;
            const isExpanded = expandedId === order.id;

            return (
              <div key={order.id} className="bg-white dark:bg-[#1C1B18] rounded-xl border border-[#E8E4DC] dark:border-[#2E2D2A] overflow-hidden">
                {/* Order header */}
                <button
                  onClick={() => setExpandedId(isExpanded ? null : order.id)}
                  className="w-full flex items-center gap-4 px-5 py-4 hover:bg-[#FAFAF7] dark:hover:bg-[#242320] transition-colors text-left"
                >
                  {/* Images strip */}
                  <div className="flex -space-x-2 shrink-0">
                    {order.items.slice(0, 3).map((item) => (
                      <div key={item.id} className="relative w-9 h-9 rounded-lg border-2 border-white dark:border-[#1C1B18] bg-[#F2F1EE] dark:bg-[#242320] overflow-hidden">
                        {item.product.image ? (
                          <Image src={item.product.image} alt={item.product.name} fill className="object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Package size={12} className="text-[#C4C0B8]" />
                          </div>
                        )}
                      </div>
                    ))}
                    {order.items.length > 3 && (
                      <div className="w-9 h-9 rounded-lg border-2 border-white dark:border-[#1C1B18] bg-[#E8E4DC] dark:bg-[#2E2D2A] flex items-center justify-center text-[10px] font-bold text-[#8C8680] dark:text-[#6B6862]">
                        +{order.items.length - 3}
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0 text-left">
                    <p className="text-xs font-bold text-[#1C1B18] dark:text-[#F0EDE8]">
                      Commande #{order.id.slice(-8).toUpperCase()}
                    </p>
                    <p className="text-[10px] text-[#8C8680] dark:text-[#6B6862] mt-0.5">
                      {order.items.length} article{order.items.length !== 1 ? "s" : ""} ·{" "}
                      {new Date(order.createdAt).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <span className={`inline-flex items-center gap-1 text-[9px] font-bold px-2.5 py-1 rounded-full border ${cfg.bg} ${cfg.color} ${cfg.border} shrink-0`}>
                    <StatusIcon size={9} />
                    {cfg.label}
                  </span>

                  <span className="text-base font-bold text-[#1C1B18] dark:text-[#F0EDE8] shrink-0">
                    {order.total.toLocaleString("fr-FR")} €
                  </span>

                  <ChevronRight
                    size={14}
                    className={`text-[#C4C0B8] dark:text-[#6B6862] shrink-0 transition-transform duration-200 ${isExpanded ? "rotate-90" : ""}`}
                  />
                </button>

                {/* Expanded details */}
                {isExpanded && (
                  <div className="border-t border-[#E8E4DC] dark:border-[#2E2D2A] px-5 py-4 bg-[#FAFAF7] dark:bg-[#111110]">
                    <div className="space-y-3">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex items-center gap-3">
                          <div className="relative w-12 h-14 rounded-lg bg-[#F2F1EE] dark:bg-[#242320] overflow-hidden shrink-0">
                            {item.product.image ? (
                              <Image src={item.product.image} alt={item.product.name} fill className="object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <Package size={14} className="text-[#C4C0B8]" />
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-[#1C1B18] dark:text-[#F0EDE8] truncate">{item.product.name}</p>
                            <p className="text-xs text-[#8C8680] dark:text-[#6B6862]">Quantité : {item.quantity}</p>
                          </div>
                          <span className="text-sm font-bold text-[#1C1B18] dark:text-[#F0EDE8] shrink-0">
                            {(item.price * item.quantity).toLocaleString("fr-FR")} €
                          </span>
                        </div>
                      ))}
                    </div>

                    {order.shippingAddress && (
                      <div className="mt-4 pt-3 border-t border-[#E8E4DC]">
                        <p className="text-[10px] text-[#8C8680] dark:text-[#6B6862] uppercase tracking-wider font-semibold mb-1">Adresse de livraison</p>
                        <p className="text-xs text-[#1C1B18] dark:text-[#F0EDE8]">
                          {order.shippingName && <span className="font-semibold">{order.shippingName} — </span>}
                          {order.shippingAddress}{order.shippingCity ? `, ${order.shippingCity}` : ""}
                        </p>
                      </div>
                    )}

                    <div className="flex justify-between items-center mt-4 pt-3 border-t border-[#E8E4DC] dark:border-[#2E2D2A]">
                      <span className="text-xs text-[#8C8680] dark:text-[#6B6862]">Total commande</span>
                      <span className="font-bold text-[#1C1B18] dark:text-[#F0EDE8]">{order.total.toLocaleString("fr-FR")} €</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 bg-white dark:bg-[#1C1B18] rounded-xl border border-[#E8E4DC] dark:border-[#2E2D2A] p-3">
          <button onClick={() => handlePage(page - 1)} disabled={page === 1} className="p-2 rounded-lg hover:bg-[#F2F1EE] dark:hover:bg-[#242320] disabled:opacity-30 transition-colors">
            <ChevronLeft size={14} className="text-[#8C8680] dark:text-[#6B6862]" />
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button key={i} onClick={() => handlePage(i + 1)} className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors ${page === i + 1 ? "bg-[#1C1B18] text-white dark:bg-[#F0EDE8] dark:text-[#1C1B18]" : "text-[#8C8680] dark:text-[#6B6862] hover:bg-[#F2F1EE] dark:hover:bg-[#242320]"}`}>
              {i + 1}
            </button>
          ))}
          <button onClick={() => handlePage(page + 1)} disabled={page === totalPages} className="p-2 rounded-lg hover:bg-[#F2F1EE] dark:hover:bg-[#242320] disabled:opacity-30 transition-colors">
            <ChevronRight size={14} className="text-[#8C8680] dark:text-[#6B6862]" />
          </button>
        </div>
      )}
    </div>
  );
}
