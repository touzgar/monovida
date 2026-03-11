import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session || session.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const now = new Date();
  const sixMonthsAgo = new Date(now);
  sixMonthsAgo.setMonth(now.getMonth() - 6);

  // Monthly revenue & orders (last 6 months)
  const orders = await prisma.order.findMany({
    where: { createdAt: { gte: sixMonthsAgo }, status: { not: "CANCELLED" } },
    include: { items: { include: { product: { select: { category: true } } } } },
    orderBy: { createdAt: "asc" },
  });

  // Build monthly buckets
  const monthMap = new Map<string, { month: string; revenue: number; orders: number }>();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now);
    d.setMonth(now.getMonth() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const label = d.toLocaleDateString("fr-FR", { month: "short", year: "2-digit" });
    monthMap.set(key, { month: label, revenue: 0, orders: 0 });
  }
  for (const order of orders) {
    const key = `${order.createdAt.getFullYear()}-${String(order.createdAt.getMonth() + 1).padStart(2, "0")}`;
    const bucket = monthMap.get(key);
    if (bucket) {
      bucket.revenue += order.total;
      bucket.orders += 1;
    }
  }
  const monthlyData = Array.from(monthMap.values());

  // Category breakdown
  const categoryMap = new Map<string, { category: string; sales: number; revenue: number }>();
  for (const order of orders) {
    for (const item of order.items) {
      const cat = item.product.category;
      if (!categoryMap.has(cat)) categoryMap.set(cat, { category: cat, sales: 0, revenue: 0 });
      const c = categoryMap.get(cat)!;
      c.sales += item.quantity;
      c.revenue += item.price * item.quantity;
    }
  }
  const categoryData = Array.from(categoryMap.values()).sort((a, b) => b.revenue - a.revenue);

  // Order status distribution
  const statusCounts = await prisma.order.groupBy({
    by: ["status"],
    _count: { _all: true },
  });
  const statusData = statusCounts.map((s) => ({
    name: s.status,
    value: s._count._all,
  }));

  // KPIs
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = orders.length;
  const avgOrder = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  const totalSold = orders.flatMap((o) => o.items).reduce((sum, i) => sum + i.quantity, 0);

  // New customers this month
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const newCustomers = await prisma.user.count({ where: { createdAt: { gte: startOfMonth } } });

  // Top products (by sold units)
  const productSales = new Map<
    string,
    { name: string; category: string; sales: number; revenue: number }
  >();
  for (const order of orders) {
    for (const item of order.items) {
      const key = item.productId;
      if (!productSales.has(key)) {
        productSales.set(key, {
          name: item.product.category, // overridden below
          category: item.product.category,
          sales: 0,
          revenue: 0,
        });
      }
      const p = productSales.get(key)!;
      p.sales += item.quantity;
      p.revenue += item.price * item.quantity;
    }
  }

  // Enrich product names
  const productIds = Array.from(productSales.keys());
  const products = await prisma.product.findMany({
    where: { id: { in: productIds } },
    select: { id: true, name: true, category: true },
  });
  for (const p of products) {
    const entry = productSales.get(p.id);
    if (entry) { entry.name = p.name; entry.category = p.category; }
  }
  const topProducts = Array.from(productSales.values())
    .sort((a, b) => b.sales - a.sales)
    .slice(0, 5);

  // Monthly breakdown table
  const allOrders = await prisma.order.findMany({
    where: { createdAt: { gte: sixMonthsAgo }, status: { not: "CANCELLED" } },
    select: { createdAt: true, total: true, userId: true },
    orderBy: { createdAt: "desc" },
  });
  const breakdownMap = new Map<
    string,
    { month: string; orders: number; revenue: number; newCustomers: number }
  >();
  for (const [key, bucket] of monthMap.entries()) {
    breakdownMap.set(key, { month: bucket.month, orders: 0, revenue: 0, newCustomers: 0 });
  }
  for (const o of allOrders) {
    const key = `${o.createdAt.getFullYear()}-${String(o.createdAt.getMonth() + 1).padStart(2, "0")}`;
    const b = breakdownMap.get(key);
    if (b) { b.orders += 1; b.revenue += o.total; }
  }
  const monthlyBreakdown = Array.from(breakdownMap.values()).reverse();

  return NextResponse.json({
    monthlyData,
    categoryData,
    statusData,
    topProducts,
    monthlyBreakdown,
    kpis: {
      totalRevenue,
      avgOrder,
      newCustomers,
      totalSold,
    },
  });
}
