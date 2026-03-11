"use client";

import { useState, useEffect } from "react";
import {
  ShoppingCart,
  Users,
  Package,
  DollarSign,
  ArrowUpRight,
  Calendar,
  RefreshCw,
} from "lucide-react";
import {
  RevenueChart,
  CategoryBarChart,
  RevenuePieChart,
  OrderStatusChart,
  type MonthlyDataPoint,
  type CategoryDataPoint,
  type StatusDataPoint,
} from "@/components/admin/charts";

interface AnalyticsData {
  monthlyData: MonthlyDataPoint[];
  categoryData: CategoryDataPoint[];
  statusData: StatusDataPoint[];
  topProducts: { name: string; category: string; sales: number; revenue: number }[];
  monthlyBreakdown: { month: string; orders: number; revenue: number; newCustomers: number }[];
  kpis: { totalRevenue: number; avgOrder: number; newCustomers: number; totalSold: number };
}

const KPI_CONFIG = [
  { key: "totalRevenue", title: "Chiffre d'affaires", icon: DollarSign, color: "text-[#C9A96E]", bg: "bg-[#C9A96E]/10", format: (v: number) => `${v.toLocaleString("fr-FR")} â‚¬` },
  { key: "avgOrder", title: "Panier moyen", icon: ShoppingCart, color: "text-blue-500", bg: "bg-blue-50", format: (v: number) => `${v.toFixed(2)} â‚¬` },
  { key: "newCustomers", title: "Nouveaux clients", icon: Users, color: "text-purple-500", bg: "bg-purple-50", format: (v: number) => String(v) },
  { key: "totalSold", title: "Articles vendus", icon: Package, color: "text-rose-500", bg: "bg-rose-50", format: (v: number) => String(v) },
];

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/analytics");
      const json = await res.json();
      setData(json);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/admin/analytics");
        const json = await res.json();
        if (active) setData(json);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1B18] tracking-tight">Analytique financiÃ¨re</h1>
          <p className="text-sm text-[#8C8680] mt-0.5 flex items-center gap-1.5">
            <Calendar size={13} />
            DonnÃ©es en temps rÃ©el depuis la base de donnÃ©es
          </p>
        </div>
        <button onClick={load} disabled={loading} className="flex items-center gap-2 bg-white border border-[#E8E4DC] rounded-lg px-4 py-2 text-sm text-[#8C8680] hover:text-[#1C1B18] transition-colors disabled:opacity-50">
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          Actualiser
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-[#E8E4DC] p-4 animate-pulse h-28" />
          ))}
        </div>
      ) : (
        <>
          {/* KPI grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {KPI_CONFIG.map(({ key, title, icon: Icon, color, bg, format }) => {
              const value = data?.kpis[key as keyof typeof data.kpis] ?? 0;
              return (
                <div key={key} className="bg-white rounded-xl border border-[#E8E4DC] p-4 hover:shadow-md transition-all group">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${bg} transition-transform group-hover:scale-105`}>
                      <Icon size={16} className={color} />
                    </div>
                    <ArrowUpRight size={14} className="text-emerald-500 opacity-60" />
                  </div>
                  <p className="text-xl font-bold text-[#1C1B18] leading-none">{format(value)}</p>
                  <p className="text-xs text-[#8C8680] mt-1">{title}</p>
                </div>
              );
            })}
          </div>

          {/* Revenue + Pie charts */}
          <div className="grid lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2">
              <RevenueChart data={data?.monthlyData ?? []} />
            </div>
            <div className="grid grid-rows-2 gap-5">
              <RevenuePieChart data={data?.categoryData ?? []} />
              <OrderStatusChart data={data?.statusData ?? []} />
            </div>
          </div>

          {/* Category bar chart + Top products */}
          <div className="grid lg:grid-cols-2 gap-5">
            <CategoryBarChart data={data?.categoryData ?? []} />

            <div className="bg-white rounded-xl border border-[#E8E4DC]">
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8E4DC]">
                <h3 className="font-semibold text-[#1C1B18] text-sm">Produits les plus vendus</h3>
                <span className="text-xs text-[#8C8680]">6 derniers mois</span>
              </div>
              {(data?.topProducts ?? []).length === 0 ? (
                <div className="px-5 py-10 text-center text-sm text-[#8C8680]">Aucune vente enregistrÃ©e</div>
              ) : (
                <div className="divide-y divide-[#E8E4DC]/60">
                  {(data?.topProducts ?? []).map((p, i) => (
                    <div key={p.name} className="flex items-center gap-3 px-5 py-3.5">
                      <span className="w-6 h-6 rounded-full bg-[#F2F1EE] text-[#8C8680] text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-[#1C1B18] truncate">{p.name}</p>
                        <p className="text-xs text-[#8C8680]">{p.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-[#1C1B18]">{p.revenue.toLocaleString("fr-FR")} â‚¬</p>
                        <p className="text-xs text-[#8C8680]">{p.sales} vendus</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Monthly breakdown */}
          <div className="bg-white rounded-xl border border-[#E8E4DC] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E8E4DC]">
              <h3 className="font-semibold text-[#1C1B18] text-sm">RÃ©capitulatif mensuel</h3>
            </div>
            {(data?.monthlyBreakdown ?? []).length === 0 ? (
              <div className="px-5 py-10 text-center text-sm text-[#8C8680]">Aucune donnÃ©e disponible</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E8E4DC] bg-[#FAFAF7]">
                      {["Mois", "Commandes", "Chiffre d'affaires", "Panier moyen"].map((h) => (
                        <th key={h} className="text-left px-5 py-3 text-xs font-bold text-[#8C8680] uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E4DC]/50">
                    {(data?.monthlyBreakdown ?? []).map((row, i) => (
                      <tr key={row.month} className={`hover:bg-[#FAFAF7] transition-colors ${i === 0 ? "bg-[#C9A96E]/[0.03]" : ""}`}>
                        <td className="px-5 py-3.5 font-semibold text-[#1C1B18]">
                          <span className="flex items-center gap-2">
                            {row.month}
                            {i === 0 && <span className="text-[9px] font-bold px-1.5 py-0.5 bg-[#C9A96E]/10 text-[#C9A96E] rounded-full uppercase">Ce mois</span>}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-[#1C1B18] font-medium">{row.orders}</td>
                        <td className="px-5 py-3.5 font-bold text-[#1C1B18]">{row.revenue.toLocaleString("fr-FR")} â‚¬</td>
                        <td className="px-5 py-3.5 text-[#1C1B18]">{row.orders > 0 ? (row.revenue / row.orders).toFixed(2) : "0.00"} â‚¬</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
