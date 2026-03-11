"use client";

import { useState, useEffect } from "react";
import {
  ShoppingCart,
  Search,
  RefreshCw,
  Clock,
  Truck,
  CheckCircle2,
  XCircle,
  Loader2,
  ChevronDown,
  Filter,
} from "lucide-react";

interface OrderItem {
  id: string;
  quantity: number;
  price: number;
  product: { name: string; image?: string | null };
}

interface Order {
  id: string;
  status: string;
  total: number;
  createdAt: string;
  shippingName?: string | null;
  shippingCity?: string | null;
  shippingCountry?: string | null;
  user: { name?: string | null; email?: string | null };
  items: OrderItem[];
}

const STATUS_OPTIONS = [
  { value: "all", label: "Tous les statuts" },
  { value: "PENDING", label: "En attente" },
  { value: "PROCESSING", label: "En cours" },
  { value: "SHIPPED", label: "Expédié" },
  { value: "DELIVERED", label: "Livré" },
  { value: "CANCELLED", label: "Annulé" },
];

const statusConfig: Record<string, { label: string; icon: React.ElementType; color: string; bg: string; border: string }> = {
  PENDING: { label: "En attente", icon: Clock, color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200" },
  PROCESSING: { label: "En cours", icon: Loader2, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-200" },
  SHIPPED: { label: "Expédié", icon: Truck, color: "text-purple-600", bg: "bg-purple-50", border: "border-purple-200" },
  DELIVERED: { label: "Livré", icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200" },
  CANCELLED: { label: "Annulé", icon: XCircle, color: "text-red-500", bg: "bg-red-50", border: "border-red-200" },
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchOrders = async () => {
    setLoading(true);
    const res = await fetch("/api/admin/orders");
    const data = await res.json();
    setOrders(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      const res = await fetch("/api/admin/orders");
      const data = await res.json();
      if (active) {
        setOrders(Array.isArray(data) ? data : []);
        setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  const handleStatusChange = async (orderId: string, status: string) => {
    setUpdatingId(orderId);
    await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: orderId, status }),
    });
    await fetchOrders();
    setUpdatingId(null);
  };

  const filtered = orders.filter((o) => {
    const matchSearch =
      (o.user?.name ?? "").toLowerCase().includes(search.toLowerCase()) ||
      (o.user?.email ?? "").toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const statusCounts = STATUS_OPTIONS.slice(1).reduce(
    (acc, s) => ({
      ...acc,
      [s.value]: orders.filter((o) => o.status === s.value).length,
    }),
    {} as Record<string, number>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1B18] tracking-tight">Commandes</h1>
          <p className="text-sm text-[#8C8680] mt-0.5">
            {orders.length} commande{orders.length !== 1 ? "s" : ""} au total
          </p>
        </div>
        <button
          onClick={fetchOrders}
          className="p-2.5 hover:bg-white border border-[#E8E4DC] rounded-lg transition-colors"
        >
          <RefreshCw size={15} className="text-[#8C8680]" />
        </button>
      </div>

      {/* Status summary pills */}
      <div className="flex flex-wrap gap-2">
        {STATUS_OPTIONS.slice(1).map((s) => {
          const cfg = statusConfig[s.value];
          const StatusIcon = cfg.icon;
          return (
            <button
              key={s.value}
              onClick={() => setStatusFilter(statusFilter === s.value ? "all" : s.value)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                statusFilter === s.value
                  ? `${cfg.bg} ${cfg.color} ${cfg.border}`
                  : "bg-white border-[#E8E4DC] text-[#8C8680] hover:border-[#C9A96E] hover:text-[#C9A96E]"
              }`}
            >
              <StatusIcon size={12} />
              {s.label}
              <span className={`font-bold ${statusFilter === s.value ? cfg.color : "text-[#1C1B18]"}`}>
                {statusCounts[s.value] ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search & filter */}
      <div className="flex gap-3 bg-white p-4 rounded-xl border border-[#E8E4DC]">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8680]" />
          <input
            type="text"
            placeholder="Rechercher par client, email ou #ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-[#F2F1EE] border border-transparent rounded-lg text-sm text-[#1C1B18] placeholder:text-[#8C8680] focus:outline-none focus:border-[#C9A96E] transition-colors"
          />
        </div>
        <div className="flex items-center gap-1.5 px-3 py-2 bg-[#F2F1EE] rounded-lg text-xs text-[#8C8680]">
          <Filter size={13} />
          <span>{filtered.length} résultat{filtered.length !== 1 ? "s" : ""}</span>
        </div>
      </div>

      {/* Orders table */}
      <div className="bg-white rounded-xl border border-[#E8E4DC] overflow-hidden">
        {loading ? (
          <div className="py-16 text-center">
            <ShoppingCart size={32} className="text-[#E8E4DC] mx-auto mb-3" />
            <p className="text-sm text-[#8C8680]">Chargement des commandes...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center">
            <ShoppingCart size={32} className="text-[#E8E4DC] mx-auto mb-3" />
            <p className="text-sm text-[#8C8680]">Aucune commande trouvée</p>
          </div>
        ) : (
          <div className="divide-y divide-[#E8E4DC]/60">
            {filtered.map((order) => {
              const cfg = statusConfig[order.status] ?? statusConfig.PENDING;
              const StatusIcon = cfg.icon;
              const isExpanded = expandedId === order.id;

              return (
                <div key={order.id}>
                  {/* Row */}
                  <div
                    className="flex items-center gap-4 px-5 py-4 hover:bg-[#FAFAF7] cursor-pointer transition-colors"
                    onClick={() => setExpandedId(isExpanded ? null : order.id)}
                  >
                    {/* Status */}
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${cfg.bg}`}>
                      <StatusIcon size={15} className={cfg.color} />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-semibold text-sm text-[#1C1B18]">
                          {order.user?.name ?? order.user?.email ?? "Client inconnu"}
                        </p>
                        <code className="text-[10px] text-[#8C8680] bg-[#F2F1EE] px-1.5 py-0.5 rounded">
                          #{order.id.slice(-8).toUpperCase()}
                        </code>
                      </div>
                      <p className="text-xs text-[#8C8680] mt-0.5">
                        {new Date(order.createdAt).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                        {order.shippingCity && ` · ${order.shippingCity}`}
                      </p>
                    </div>

                    {/* Items count */}
                    <div className="hidden sm:block text-center shrink-0">
                      <p className="text-sm font-bold text-[#1C1B18]">{order.items.length}</p>
                      <p className="text-[10px] text-[#8C8680]">article{order.items.length !== 1 ? "s" : ""}</p>
                    </div>

                    {/* Total */}
                    <div className="text-right shrink-0">
                      <p className="font-bold text-[#1C1B18]">
                        {order.total.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
                      </p>
                    </div>

                    {/* Status badge + chevron */}
                    <div className="flex items-center gap-2 shrink-0">
                      <span className={`hidden md:inline text-[10px] font-bold px-2.5 py-1 rounded-full ${cfg.bg} ${cfg.color}`}>
                        {cfg.label}
                      </span>
                      <ChevronDown
                        size={15}
                        className={`text-[#8C8680] transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                      />
                    </div>
                  </div>

                  {/* Expanded detail */}
                  {isExpanded && (
                    <div className="px-5 pb-5 bg-[#FAFAF7] border-t border-[#E8E4DC]/60">
                      <div className="pt-4 grid md:grid-cols-2 gap-5">
                        {/* Items */}
                        <div>
                          <p className="text-xs font-bold text-[#1C1B18] uppercase tracking-wider mb-3">
                            Articles commandés
                          </p>
                          <div className="space-y-2">
                            {order.items.map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center justify-between bg-white rounded-lg px-3 py-2.5 border border-[#E8E4DC]"
                              >
                                <div>
                                  <p className="text-sm font-semibold text-[#1C1B18]">
                                    {item.product.name}
                                  </p>
                                  <p className="text-xs text-[#8C8680]">x{item.quantity}</p>
                                </div>
                                <p className="text-sm font-bold text-[#1C1B18]">
                                  {(item.price * item.quantity).toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Actions */}
                        <div>
                          <p className="text-xs font-bold text-[#1C1B18] uppercase tracking-wider mb-3">
                            Mettre à jour le statut
                          </p>
                          <div className="grid grid-cols-2 gap-2">
                            {STATUS_OPTIONS.slice(1).map((s) => {
                              const c = statusConfig[s.value];
                              const SIcon = c.icon;
                              const isActive = order.status === s.value;
                              const isUpdating = updatingId === order.id;
                              return (
                                <button
                                  key={s.value}
                                  disabled={isActive || isUpdating}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleStatusChange(order.id, s.value);
                                  }}
                                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold border transition-all ${
                                    isActive
                                      ? `${c.bg} ${c.color} ${c.border} cursor-default`
                                      : "bg-white border-[#E8E4DC] text-[#8C8680] hover:border-[#C9A96E] hover:text-[#C9A96E] hover:bg-[#FAFAF7]"
                                  }`}
                                >
                                  {isUpdating ? (
                                    <Loader2 size={12} className="animate-spin" />
                                  ) : (
                                    <SIcon size={12} />
                                  )}
                                  {s.label}
                                  {isActive && <span className="ml-auto text-[10px]">✓</span>}
                                </button>
                              );
                            })}
                          </div>

                          {/* Shipping info */}
                          {(order.shippingName || order.shippingCity) && (
                            <div className="mt-4 bg-white rounded-lg p-3 border border-[#E8E4DC]">
                              <p className="text-xs font-bold text-[#1C1B18] uppercase tracking-wider mb-2">
                                Adresse de livraison
                              </p>
                              <p className="text-xs text-[#8C8680] leading-relaxed">
                                {order.shippingName && <span className="block font-semibold text-[#1C1B18]">{order.shippingName}</span>}

                                {order.shippingCity && (
                                  <span className="block">
                                    {order.shippingCity}
                                    {order.shippingCountry ? `, ${order.shippingCountry}` : ""}
                                  </span>
                                )}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
