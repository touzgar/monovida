"use client";

import { useEffect, useState } from "react";
import {
  TrendingUp,
  ShoppingBag,
  CheckCircle2,
  Clock,
  BarChart2,
  Package,
} from "lucide-react";

interface StatsData {
  total: number;
  delivered: number;
  pending: number;
  totalSpent: number;
  avgOrderValue: number;
  statusBreakdown: Record<string, number>;
  monthlySpend: { month: string; total: number }[];
}

const STATUS_LABELS: Record<string, string> = {
  PENDING: "En attente",
  PROCESSING: "En traitement",
  SHIPPED: "Expédiée",
  DELIVERED: "Livrée",
  CANCELLED: "Annulée",
};

const STATUS_COLORS: Record<string, string> = {
  PENDING: "bg-amber-400",
  PROCESSING: "bg-blue-400",
  SHIPPED: "bg-purple-400",
  DELIVERED: "bg-green-400",
  CANCELLED: "bg-red-400",
};

export default function StatsPage() {
  const [stats, setStats] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/account/orders?limit=100")
      .then((r) => r.json())
      .then((data) => {
        const orders = data.orders ?? [];
        const total = data.total ?? 0;
        const delivered = orders.filter((o: { status: string }) => o.status === "DELIVERED").length;
        const pending = orders.filter((o: { status: string }) => ["PENDING", "PROCESSING"].includes(o.status)).length;
        const totalSpent = orders.reduce((acc: number, o: { total: number }) => acc + o.total, 0);
        const avgOrderValue = total > 0 ? totalSpent / total : 0;

        // Status breakdown
        const statusBreakdown: Record<string, number> = {};
        orders.forEach((o: { status: string }) => {
          statusBreakdown[o.status] = (statusBreakdown[o.status] ?? 0) + 1;
        });

        // Monthly spend (last 6 months)
        const monthlyMap: Record<string, number> = {};
        orders.forEach((o: { createdAt: string; total: number }) => {
          const d = new Date(o.createdAt);
          const key = d.toLocaleDateString("fr-FR", { month: "short", year: "2-digit" });
          monthlyMap[key] = (monthlyMap[key] ?? 0) + o.total;
        });
        const monthlySpend = Object.entries(monthlyMap)
          .slice(-6)
          .map(([month, total]) => ({ month, total }));

        setStats({ total, delivered, pending, totalSpent, avgOrderValue, statusBreakdown, monthlySpend });
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-5">
        <div className="h-8 w-48 bg-[#E8E4DC] dark:bg-[#242320] rounded animate-pulse" />
        <div className="grid grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 bg-white dark:bg-[#1C1B18] rounded-xl border border-[#E8E4DC] dark:border-[#2E2D2A] animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (!stats) return null;

  const maxMonthly = Math.max(...stats.monthlySpend.map((m) => m.total), 1);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#1C1B18] dark:text-[#F0EDE8] tracking-tight">Mes statistiques</h1>
        <p className="text-sm text-[#8C8680] dark:text-[#6B6862] mt-0.5">Aperçu de votre activité d&apos;achat</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total commandes", value: stats.total, icon: ShoppingBag, color: "text-[#C9A96E]", bg: "bg-[#C9A96E]/10", suffix: "" },
          { label: "Livrées", value: stats.delivered, icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50", suffix: "" },
          { label: "En cours", value: stats.pending, icon: Clock, color: "text-blue-600", bg: "bg-blue-50", suffix: "" },
          { label: "Total dépensé", value: stats.totalSpent.toLocaleString("fr-FR"), icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-50", suffix: " €" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white dark:bg-[#1C1B18] rounded-xl border border-[#E8E4DC] dark:border-[#2E2D2A] p-5 flex items-center gap-3">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${s.bg}`}>
                <Icon size={20} className={s.color} />
              </div>
              <div>
                <p className="text-xl font-bold text-[#1C1B18] dark:text-[#F0EDE8] leading-none">
                  {s.value}{s.suffix}
                </p>
                <p className="text-[10px] text-[#8C8680] dark:text-[#6B6862] mt-1 uppercase tracking-wider">{s.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Monthly spend chart */}
        <div className="bg-white dark:bg-[#1C1B18] rounded-xl border border-[#E8E4DC] dark:border-[#2E2D2A] p-5">
          <div className="flex items-center gap-2 mb-5">
            <BarChart2 size={16} className="text-[#C9A96E]" />
            <h3 className="font-bold text-[#1C1B18] dark:text-[#F0EDE8] text-sm">Dépenses mensuelles</h3>
          </div>
          {stats.monthlySpend.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <Package size={28} className="text-[#E8E4DC] dark:text-[#2E2D2A] mb-2" />
              <p className="text-sm text-[#8C8680] dark:text-[#6B6862]">Pas encore de données</p>
            </div>
          ) : (
            <div className="flex items-end gap-2 h-40">
              {stats.monthlySpend.map((m) => {
                const pct = (m.total / maxMonthly) * 100;
                return (
                  <div key={m.month} className="flex-1 flex flex-col items-center gap-1.5">
                    <span className="text-[9px] text-[#8C8680] dark:text-[#6B6862] font-semibold">
                      {m.total > 0 ? `${Math.round(m.total)}€` : ""}
                    </span>
                    <div className="w-full bg-[#F2F1EE] dark:bg-[#242320] rounded-t-md relative overflow-hidden" style={{ height: "100px" }}>
                      <div
                        className="absolute bottom-0 left-0 right-0 bg-[#C9A96E] rounded-t-md transition-all duration-700"
                        style={{ height: `${pct}%` }}
                      />
                    </div>
                    <span className="text-[9px] text-[#8C8680] dark:text-[#6B6862] font-medium text-center leading-tight">
                      {m.month}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Status breakdown */}
        <div className="bg-white dark:bg-[#1C1B18] rounded-xl border border-[#E8E4DC] dark:border-[#2E2D2A] p-5">
          <div className="flex items-center gap-2 mb-5">
            <Package size={16} className="text-[#C9A96E]" />
            <h3 className="font-bold text-[#1C1B18] dark:text-[#F0EDE8] text-sm">Répartition par statut</h3>
          </div>
          {Object.keys(stats.statusBreakdown).length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <Package size={28} className="text-[#E8E4DC] dark:text-[#2E2D2A] mb-2" />
              <p className="text-sm text-[#8C8680] dark:text-[#6B6862]">Aucune commande</p>
            </div>
          ) : (
            <div className="space-y-3">
              {Object.entries(stats.statusBreakdown).map(([status, count]) => {
                const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
                return (
                  <div key={status}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[#6B6560] dark:text-[#6B6862] font-medium">
                        {STATUS_LABELS[status] ?? status}
                      </span>
                      <span className="text-xs font-bold text-[#1C1B18] dark:text-[#F0EDE8]">{count} ({pct}%)</span>
                    </div>
                    <div className="h-2 bg-[#F2F1EE] dark:bg-[#242320] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${STATUS_COLORS[status] ?? "bg-gray-400"}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Average */}
          {stats.total > 0 && (
            <div className="mt-5 pt-4 border-t border-[#E8E4DC] dark:border-[#2E2D2A] flex items-center justify-between">
              <span className="text-xs text-[#8C8680] dark:text-[#6B6862]">Panier moyen</span>
              <span className="text-base font-bold text-[#C9A96E]">
                {stats.avgOrderValue.toLocaleString("fr-FR", { maximumFractionDigits: 2 })} €
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
