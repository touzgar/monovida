"use client";

import { useState, useEffect } from "react";
import {
  Bell,
  AlertTriangle,
  Package,
  ShoppingCart,
  Info,
  CheckCircle2,
  Trash2,
  Filter,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";

type AlertType = "low_stock" | "new_order" | "info" | "warning";
type AlertPriority = "high" | "medium" | "low";

interface Alert {
  id: string;
  type: AlertType;
  priority: AlertPriority;
  title: string;
  message: string;
  href: string;
  read: boolean;
  resolved: boolean;
  createdAt: string;
}

const TYPE_CONFIG: Record<AlertType, { icon: React.ElementType; bg: string; iconColor: string; border: string }> = {
  low_stock: { icon: Package, bg: "bg-amber-50", iconColor: "text-amber-500", border: "border-amber-200" },
  new_order: { icon: ShoppingCart, bg: "bg-blue-50", iconColor: "text-blue-500", border: "border-blue-200" },
  info: { icon: Info, bg: "bg-[#C9A96E]/10", iconColor: "text-[#C9A96E]", border: "border-[#C9A96E]/20" },
  warning: { icon: AlertTriangle, bg: "bg-orange-50", iconColor: "text-orange-500", border: "border-orange-200" },
};

const PRIORITY_CONFIG: Record<AlertPriority, { label: string; bg: string; text: string }> = {
  high: { label: "Critique", bg: "bg-red-50", text: "text-red-600" },
  medium: { label: "Moyen", bg: "bg-amber-50", text: "text-amber-600" },
  low: { label: "Info", bg: "bg-[#F2F1EE]", text: "text-[#8C8680]" },
};

const FILTER_OPTIONS = [
  { value: "all", label: "Toutes" },
  { value: "unresolved", label: "Non résolues" },
  { value: "low_stock", label: "Stock" },
  { value: "new_order", label: "Commandes" },
  { value: "info", label: "Infos" },
];

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "À l'instant";
  if (mins < 60) return `Il y a ${mins} min`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `Il y a ${hrs}h`;
  return `Il y a ${Math.floor(hrs / 24)} j`;
}

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("unresolved");

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/alerts");
      const data = await res.json();
      setAlerts(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/admin/alerts");
        const data = await res.json();
        if (active) setAlerts(Array.isArray(data) ? data : []);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  const resolve = async (id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, resolved: true } : a)));
    await fetch("/api/admin/alerts", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, resolved: true }) });
  };

  const remove = async (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
    await fetch("/api/admin/alerts", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
  };

  const resolveAll = () => {
    alerts.filter((a) => !a.resolved).forEach((a) => resolve(a.id));
  };

  const filtered = alerts.filter((a) => {
    if (filter === "all") return true;
    if (filter === "unresolved") return !a.resolved;
    return a.type === filter;
  });

  const unresolvedCount = alerts.filter((a) => !a.resolved).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1B18] tracking-tight flex items-center gap-2.5">
            Alertes & Notifications
            {unresolvedCount > 0 && (
              <span className="text-sm font-bold bg-red-500 text-white px-2.5 py-0.5 rounded-full">{unresolvedCount}</span>
            )}
          </h1>
          <p className="text-sm text-[#8C8680] mt-0.5">
            Surveillance en temps réel — {unresolvedCount} alerte{unresolvedCount !== 1 ? "s" : ""} non résolue{unresolvedCount !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={resolveAll} className="flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-[#F2F1EE] border border-[#E8E4DC] text-sm font-semibold text-[#8C8680] hover:text-[#1C1B18] rounded-lg transition-colors">
            <CheckCircle2 size={14} />
            Tout résoudre
          </button>
          <button onClick={load} disabled={loading} className="p-2.5 hover:bg-white border border-[#E8E4DC] rounded-lg transition-colors disabled:opacity-50">
            <RefreshCw size={15} className={`text-[#8C8680] ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Non résolues", value: alerts.filter((a) => !a.resolved).length, icon: Bell, color: "text-red-500", bg: "bg-red-50" },
          { label: "Stock critique", value: alerts.filter((a) => a.type === "low_stock" && !a.resolved).length, icon: Package, color: "text-amber-500", bg: "bg-amber-50" },
          { label: "Nouvelles commandes", value: alerts.filter((a) => a.type === "new_order" && !a.resolved).length, icon: ShoppingCart, color: "text-blue-500", bg: "bg-blue-50" },
          { label: "Total alertes", value: alerts.length, icon: Info, color: "text-[#C9A96E]", bg: "bg-[#C9A96E]/10" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white rounded-xl border border-[#E8E4DC] p-4">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${s.bg}`}>
                <Icon size={16} className={s.color} />
              </div>
              <p className="text-2xl font-bold text-[#1C1B18]">{s.value}</p>
              <p className="text-xs text-[#8C8680] mt-0.5">{s.label}</p>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-[#E8E4DC] flex-wrap">
        <Filter size={14} className="text-[#8C8680] ml-1" />
        {FILTER_OPTIONS.map((f) => (
          <button key={f.value} onClick={() => setFilter(f.value)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${filter === f.value ? "bg-[#C9A96E] text-white" : "bg-[#F2F1EE] text-[#8C8680] hover:text-[#1C1B18]"}`}>
            {f.label}
          </button>
        ))}
      </div>

      {/* Alerts list */}
      {loading ? (
        <div className="space-y-2.5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 bg-white rounded-xl border border-[#E8E4DC] animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.length === 0 ? (
            <div className="bg-white rounded-xl border border-[#E8E4DC] py-16 text-center">
              <CheckCircle2 size={36} className="text-emerald-300 mx-auto mb-3" />
              <p className="font-semibold text-[#1C1B18]">Aucune alerte</p>
              <p className="text-sm text-[#8C8680] mt-1">Tout est en ordre 🎉</p>
            </div>
          ) : (
            filtered.map((alert) => {
              const cfg = TYPE_CONFIG[alert.type] ?? TYPE_CONFIG.info;
              const pri = PRIORITY_CONFIG[alert.priority] ?? PRIORITY_CONFIG.low;
              const Icon = cfg.icon;
              return (
                <div key={alert.id} className={`flex items-start gap-4 bg-white rounded-xl border p-4 transition-all duration-200 ${alert.resolved ? "opacity-50 border-[#E8E4DC]" : `border-l-4 ${cfg.border} shadow-sm`}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${cfg.bg}`}>
                    <Icon size={18} className={cfg.iconColor} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <p className={`font-semibold text-sm leading-snug ${alert.resolved ? "line-through text-[#8C8680]" : "text-[#1C1B18]"}`}>{alert.title}</p>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${pri.bg} ${pri.text}`}>{pri.label}</span>
                    </div>
                    <p className="text-xs text-[#8C8680] mt-1 leading-relaxed">{alert.message}</p>
                    <div className="flex items-center gap-3 mt-2.5 flex-wrap">
                      <p className="text-[10px] text-[#8C8680]/60">{timeAgo(alert.createdAt)}</p>
                      {!alert.resolved && (
                        <Link href={alert.href} className="text-xs font-semibold text-[#C9A96E] hover:text-[#B8924A] transition-colors">Voir →</Link>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0 pt-0.5">
                    {!alert.resolved && (
                      <button onClick={() => resolve(alert.id)} className="p-1.5 hover:bg-emerald-50 rounded-lg transition-colors group" title="Résoudre">
                        <CheckCircle2 size={15} className="text-[#8C8680] group-hover:text-emerald-500" />
                      </button>
                    )}
                    <button onClick={() => remove(alert.id)} className="p-1.5 hover:bg-red-50 rounded-lg transition-colors group" title="Supprimer">
                      <Trash2 size={15} className="text-[#8C8680] group-hover:text-red-500" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

