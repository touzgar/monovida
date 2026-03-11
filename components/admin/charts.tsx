"use client";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const STATUS_COLORS: Record<string, string> = {
  DELIVERED: "#34d399",
  SHIPPED: "#60a5fa",
  PROCESSING: "#C9A96E",
  PENDING: "#f472b6",
  CANCELLED: "#f87171",
};
const PIE_COLORS = ["#C9A96E", "#60a5fa", "#34d399", "#f472b6", "#a78bfa"];

export type MonthlyDataPoint = { month: string; revenue: number; orders: number };
export type CategoryDataPoint = { category: string; sales: number; revenue: number };
export type StatusDataPoint = { name: string; value: number };

// ─── Revenue Area Chart ──────────────────────────────────────────────────────

export function RevenueChart({ data }: { data: MonthlyDataPoint[] }) {
  return (
    <div className="bg-white rounded-xl border border-[#E8E4DC] p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-[#1C1B18] text-sm">Revenus mensuels</h3>
          <p className="text-xs text-[#8C8680] mt-0.5">6 derniers mois</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-[#8C8680]">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C9A96E]" />
            Revenus (€)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-400" />
            Commandes
          </span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: -10 }}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#C9A96E" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#C9A96E" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#F2F1EE" vertical={false} />
          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#8C8680" }} />
          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#8C8680" }} />
          <Tooltip
            contentStyle={{ background: "#1C1B18", border: "none", borderRadius: 8, color: "#FAFAF7", fontSize: 12 }}
            formatter={(val: unknown, name: unknown) =>
              name === "revenue" ? [`${(val as number).toLocaleString("fr-FR")} €`, "Revenus"] : [val as number, "Commandes"]
            }
          />
          <Area type="monotone" dataKey="revenue" stroke="#C9A96E" strokeWidth={2.5} fill="url(#colorRevenue)" dot={{ r: 3, fill: "#C9A96E", strokeWidth: 0 }} activeDot={{ r: 5 }} />
          <Area type="monotone" dataKey="orders" stroke="#60a5fa" strokeWidth={2} fill="url(#colorOrders)" dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

// ─── Sales by Category Bar Chart ─────────────────────────────────────────────

export function CategoryBarChart({ data }: { data: CategoryDataPoint[] }) {
  return (
    <div className="bg-white rounded-xl border border-[#E8E4DC] p-5">
      <div className="mb-4">
        <h3 className="font-semibold text-[#1C1B18] text-sm">Ventes par catégorie</h3>
        <p className="text-xs text-[#8C8680] mt-0.5">Ce mois-ci</p>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: -10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F2F1EE" vertical={false} />
          <XAxis dataKey="category" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#8C8680" }} />
          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#8C8680" }} />
          <Tooltip
            contentStyle={{ background: "#1C1B18", border: "none", borderRadius: 8, color: "#FAFAF7", fontSize: 12 }}
            formatter={(val: unknown) => [`${val as number} ventes`, "Ventes"]}
          />
          <Bar dataKey="sales" fill="#C9A96E" radius={[5, 5, 0, 0]} maxBarSize={40} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ─── Revenue Donut Chart ──────────────────────────────────────────────────────

export function RevenuePieChart({ data }: { data: CategoryDataPoint[] }) {
  return (
    <div className="bg-white rounded-xl border border-[#E8E4DC] p-5">
      <div className="mb-4">
        <h3 className="font-semibold text-[#1C1B18] text-sm">Répartition CA</h3>
        <p className="text-xs text-[#8C8680] mt-0.5">Par catégorie</p>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="revenue" nameKey="category" strokeWidth={0}>
            {data.map((entry, index) => (
              <Cell key={entry.category} fill={PIE_COLORS[index % PIE_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ background: "#1C1B18", border: "none", borderRadius: 8, color: "#FAFAF7", fontSize: 12 }}
            formatter={(val: unknown) => [`${(val as number).toLocaleString("fr-FR")} €`, "Revenus"]}
          />
          <Legend iconType="circle" iconSize={8} formatter={(value) => <span style={{ fontSize: 11, color: "#8C8680" }}>{value}</span>} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

// ─── Order Status Donut ───────────────────────────────────────────────────────

export function OrderStatusChart({ data }: { data: StatusDataPoint[] }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const enriched = data.map((d) => ({ ...d, color: STATUS_COLORS[d.name] ?? "#8C8680" }));
  return (
    <div className="bg-white rounded-xl border border-[#E8E4DC] p-5">
      <div className="mb-4">
        <h3 className="font-semibold text-[#1C1B18] text-sm">Statut commandes</h3>
        <p className="text-xs text-[#8C8680] mt-0.5">Total : {total} commande{total !== 1 ? "s" : ""}</p>
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie data={enriched} cx="50%" cy="50%" innerRadius={50} outerRadius={72} dataKey="value" strokeWidth={0}>
            {enriched.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ background: "#1C1B18", border: "none", borderRadius: 8, color: "#FAFAF7", fontSize: 12 }} />

          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(value) => (
              <span style={{ fontSize: 11, color: "#8C8680" }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
