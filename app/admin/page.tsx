import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import {
  Package,
  ShoppingCart,
  Users,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  Clock,
  CheckCircle2,
  Truck,
  XCircle,
  Loader2,
} from "lucide-react";
import StatCard from "@/components/admin/stat-card";
import { RevenueChart, CategoryBarChart } from "@/components/admin/charts";

const statusConfig: Record<
  string,
  { label: string; icon: React.ElementType; color: string; bg: string }
> = {
  PENDING: { label: "En attente", icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
  PROCESSING: { label: "En cours", icon: Loader2, color: "text-blue-600", bg: "bg-blue-50" },
  SHIPPED: { label: "Expédié", icon: Truck, color: "text-purple-600", bg: "bg-purple-50" },
  DELIVERED: { label: "Livré", icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
  CANCELLED: { label: "Annulé", icon: XCircle, color: "text-red-500", bg: "bg-red-50" },
};

export default async function AdminDashboard() {
  const session = await auth();

  // Fetch real stats from DB
  const [
    totalProducts,
    totalOrders,
    totalUsers,
    lowStock,
    recentOrders,
    pendingOrders,
    revenueResult,
    lowStockProducts,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.user.count(),
    prisma.product.count({ where: { stock: { lte: 5 } } }),
    prisma.order.findMany({
      take: 6,
      orderBy: { createdAt: "desc" },
      include: { user: { select: { name: true, email: true } } },
    }),
    prisma.order.count({ where: { status: "PENDING" } }),
    prisma.order.aggregate({ _sum: { total: true } }),
    prisma.product.findMany({
      where: { stock: { lte: 5 } },
      orderBy: { stock: "asc" },
      take: 5,
    }),
  ]);

  const totalRevenue = revenueResult._sum.total ?? 0;

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1B18] tracking-tight">
            Tableau de bord
          </h1>
          <p className="text-sm text-[#8C8680] mt-0.5">
            Bonjour, {session?.user?.name?.split(" ")[0] ?? "Admin"} 👋 — voici votre résumé du jour
          </p>
        </div>
        <Link
          href="/admin/analytics"
          className="hidden sm:flex items-center gap-2 text-xs font-semibold text-[#C9A96E] hover:text-[#B8924A] transition-colors"
        >
          Voir analytique complète <ArrowRight size={13} />
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Chiffre d'affaires"
          value={`${totalRevenue.toLocaleString("fr-FR", { maximumFractionDigits: 0 })} €`}
          icon={TrendingUp}
          color="gold"
          trend={{ direction: "up", text: "+12.4%" }}
          meta="vs mois dernier"
        />
        <StatCard
          title="Commandes totales"
          value={totalOrders}
          icon={ShoppingCart}
          color="blue"
          trend={{ direction: "up", text: "+8 cette semaine" }}
          meta={`${pendingOrders} en attente`}
        />
        <StatCard
          title="Produits actifs"
          value={totalProducts}
          icon={Package}
          color="green"
          trend={lowStock > 0 ? { direction: "down", text: `${lowStock} stock bas` } : undefined}
          meta="en catalogue"
        />
        <StatCard
          title="Clients inscrits"
          value={totalUsers}
          icon={Users}
          color="purple"
          trend={{ direction: "up", text: "+3 ce mois" }}
          meta="comptes actifs"
        />
      </div>

      {/* Charts row — live data available in /admin/analytics */}
      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <RevenueChart data={[]} />
        </div>
        <div>
          <CategoryBarChart data={[]} />
        </div>
      </div>

      {/* Bottom row: Recent orders + Low stock alerts */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Recent orders */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-[#E8E4DC]">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8E4DC]">
            <h3 className="font-semibold text-[#1C1B18] text-sm">Commandes récentes</h3>
            <Link
              href="/admin/orders"
              className="text-xs text-[#C9A96E] font-semibold hover:text-[#B8924A] transition-colors flex items-center gap-1"
            >
              Voir tout <ArrowRight size={11} />
            </Link>
          </div>
          <div className="divide-y divide-[#E8E4DC]/60">
            {recentOrders.length === 0 ? (
              <p className="text-center py-10 text-sm text-[#8C8680]">Aucune commande</p>
            ) : (
              recentOrders.map((order) => {
                const cfg = statusConfig[order.status] ?? statusConfig.PENDING;
                const StatusIcon = cfg.icon;
                return (
                  <div
                    key={order.id}
                    className="flex items-center justify-between px-5 py-3.5 hover:bg-[#FAFAF7] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${cfg.bg}`}
                      >
                        <StatusIcon size={14} className={cfg.color} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#1C1B18] truncate">
                          {order.user?.name ?? order.user?.email ?? "Client"}
                        </p>
                        <p className="text-xs text-[#8C8680]">
                          #{order.id.slice(-6).toUpperCase()}
                          {" · "}
                          {new Date(order.createdAt).toLocaleDateString("fr-FR")}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0 ml-4">
                      <p className="text-sm font-bold text-[#1C1B18]">
                        {order.total.toLocaleString("fr-FR", { maximumFractionDigits: 2 })} €
                      </p>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.color}`}
                      >
                        {cfg.label}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Low stock alerts */}
        <div className="bg-white rounded-xl border border-[#E8E4DC]">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8E4DC]">
            <div className="flex items-center gap-2">
              <AlertTriangle size={14} className="text-amber-500" />
              <h3 className="font-semibold text-[#1C1B18] text-sm">Stock critique</h3>
            </div>
            <Link
              href="/admin/alerts"
              className="text-xs text-[#C9A96E] font-semibold hover:text-[#B8924A] transition-colors"
            >
              Tout voir
            </Link>
          </div>
          <div className="divide-y divide-[#E8E4DC]/60">
            {lowStockProducts.length === 0 ? (
              <div className="py-10 text-center">
                <CheckCircle2 size={28} className="text-emerald-300 mx-auto mb-2" />
                <p className="text-sm text-[#8C8680]">Tous les stocks sont OK</p>
              </div>
            ) : (
              lowStockProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between px-5 py-3.5"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#1C1B18] truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#8C8680]">{product.category}</p>
                  </div>
                  <span
                    className={`shrink-0 ml-3 text-xs font-bold px-2.5 py-1 rounded-full ${
                      product.stock === 0
                        ? "bg-red-100 text-red-600"
                        : "bg-amber-50 text-amber-600"
                    }`}
                  >
                    {product.stock === 0 ? "Rupture" : `${product.stock} restant`}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
