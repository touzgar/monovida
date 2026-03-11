"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";
import {
  ShoppingBag,
  TrendingUp,
  Clock,
  ChevronRight,
  Package,
  CheckCircle2,
  XCircle,
  Truck,
} from "lucide-react";

interface Order {
  id: string;
  status: string;
  total: number;
  createdAt: string;
  items: { id: string; quantity: number; product: { name: string; image?: string | null } }[];
}

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; icon: React.ElementType }> = {
  PENDING: { label: "En attente", color: "text-amber-600", bg: "bg-amber-50", icon: Clock },
  PROCESSING: { label: "En traitement", color: "text-blue-600", bg: "bg-blue-50", icon: Package },
  SHIPPED: { label: "Expédiée", color: "text-purple-600", bg: "bg-purple-50", icon: Truck },
  DELIVERED: { label: "Livrée", color: "text-green-600", bg: "bg-green-50", icon: CheckCircle2 },
  CANCELLED: { label: "Annulée", color: "text-red-500", bg: "bg-red-50", icon: XCircle },
};

export default function AccountPage() {
  const { data: session } = useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/account/orders?limit=5")
      .then((r) => r.json())
      .then((d) => {
        setOrders(d.orders ?? []);
        setTotal(d.total ?? 0);
      })
      .finally(() => setLoading(false));
  }, []);

  const totalSpent = orders.reduce((acc, o) => acc + o.total, 0);
  const delivered = orders.filter((o) => o.status === "DELIVERED").length;

  return (
    <div className="space-y-5">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-[#1C1B18] to-[#3A3830] rounded-xl p-6 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 80% 50%, #C9A96E 0%, transparent 60%)" }} />
        <p className="text-[#C9A96E] text-xs tracking-[0.3em] uppercase font-medium mb-1">Bienvenue</p>
        <h1 className="text-2xl font-bold mb-1">{session?.user?.name ?? "Cher client"}</h1>
        <p className="text-white/50 text-sm">{session?.user?.email}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Commandes", value: total, icon: ShoppingBag, color: "text-[#C9A96E]", bg: "bg-[#C9A96E]/10" },
          { label: "Livrées", value: delivered, icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50" },
          { label: "Total dépensé", value: `${totalSpent.toLocaleString("fr-FR")} €`, icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-50" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white dark:bg-[#1C1B18] rounded-xl border border-[#E8E4DC] dark:border-[#2E2D2A] p-4 flex flex-col items-center gap-2 text-center">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.bg}`}>
                <Icon size={18} className={s.color} />
              </div>
              <div>
                <p className="text-xl font-bold text-[#1C1B18] dark:text-[#F0EDE8]">{s.value}</p>
                <p className="text-[10px] text-[#8C8680] dark:text-[#6B6862] uppercase tracking-wider">{s.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent orders */}
      <div className="bg-white dark:bg-[#1C1B18] rounded-xl border border-[#E8E4DC] dark:border-[#2E2D2A]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8E4DC] dark:border-[#2E2D2A]">
          <h2 className="font-bold text-[#1C1B18] dark:text-[#F0EDE8] text-sm">Commandes récentes</h2>
          <Link href="/account/orders" className="flex items-center gap-1 text-xs text-[#C9A96E] font-semibold hover:underline">
            Tout voir <ChevronRight size={12} />
          </Link>
        </div>

        {loading ? (
          <div className="p-5 space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-16 bg-[#F2F1EE] dark:bg-[#242320] rounded-lg animate-pulse" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="py-16 text-center">
            <ShoppingBag size={32} className="mx-auto text-[#E8E4DC] mb-3" />
            <p className="text-[#8C8680] text-sm">Aucune commande pour le moment</p>
            <Link href="/#shop" className="text-xs text-[#C9A96E] font-semibold mt-2 inline-block hover:underline">
              Découvrir nos produits →
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-[#E8E4DC]/50">
            {orders.map((order) => {
              const cfg = STATUS_CONFIG[order.status] ?? STATUS_CONFIG.PENDING;
              const StatusIcon = cfg.icon;
              const firstImg = order.items[0]?.product?.image;
              return (
                <div key={order.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-[#FAFAF7] dark:hover:bg-[#242320] transition-colors">
                  <div className="relative w-10 h-10 rounded-lg bg-[#F2F1EE] dark:bg-[#242320] overflow-hidden shrink-0">
                    {firstImg ? (
                      <Image src={firstImg} alt="" fill className="object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package size={16} className="text-[#C4C0B8]" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-[#1C1B18] dark:text-[#F0EDE8] truncate">
                      Commande #{order.id.slice(-8).toUpperCase()}
                    </p>
                    <p className="text-[10px] text-[#8C8680] dark:text-[#6B6862]">
                      {order.items.length} article{order.items.length !== 1 ? "s" : ""} ·{" "}
                      {new Date(order.createdAt).toLocaleDateString("fr-FR")}
                    </p>
                  </div>
                  <span className={`inline-flex items-center gap-1 text-[9px] font-bold px-2 py-1 rounded-full ${cfg.bg} ${cfg.color}`}>
                    <StatusIcon size={9} />
                    {cfg.label}
                  </span>
                  <span className="text-sm font-bold text-[#1C1B18] dark:text-[#F0EDE8] shrink-0">
                    {order.total.toLocaleString("fr-FR")} €
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick links */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Link href="/account/orders" className="bg-white dark:bg-[#1C1B18] border border-[#E8E4DC] dark:border-[#2E2D2A] rounded-xl p-5 flex items-center gap-4 hover:border-[#C9A96E] transition-colors group">
          <div className="w-10 h-10 bg-[#C9A96E]/10 rounded-xl flex items-center justify-center">
            <ShoppingBag size={18} className="text-[#C9A96E]" />
          </div>
          <div>
            <p className="font-bold text-[#1C1B18] dark:text-[#F0EDE8] text-sm">Mes commandes</p>
            <p className="text-xs text-[#8C8680] dark:text-[#6B6862]">Suivre et gérer vos achats</p>
          </div>
          <ChevronRight size={16} className="ml-auto text-[#C4C0B8] group-hover:text-[#C9A96E] transition-colors" />
        </Link>
        <Link href="/account/settings" className="bg-white dark:bg-[#1C1B18] border border-[#E8E4DC] dark:border-[#2E2D2A] rounded-xl p-5 flex items-center gap-4 hover:border-[#C9A96E] transition-colors group">
          <div className="w-10 h-10 bg-[#1C1B18]/5 dark:bg-[#F0EDE8]/5 rounded-xl flex items-center justify-center">
            <Package size={18} className="text-[#1C1B18] dark:text-[#F0EDE8]" />
          </div>
          <div>
            <p className="font-bold text-[#1C1B18] dark:text-[#F0EDE8] text-sm">Paramètres</p>
            <p className="text-xs text-[#8C8680] dark:text-[#6B6862]">Adresse, sécurité, préférences</p>
          </div>
          <ChevronRight size={16} className="ml-auto text-[#C4C0B8] group-hover:text-[#C9A96E] transition-colors" />
        </Link>
      </div>
    </div>
  );
}
