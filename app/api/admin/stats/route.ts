import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const [
    totalProducts,
    totalOrders,
    totalUsers,
    lowStockProducts,
    recentOrders,
    pendingOrders,
    revenueResult,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.user.count(),
    prisma.product.count({ where: { stock: { lte: 5 } } }),
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { user: { select: { name: true, email: true } } },
    }),
    prisma.order.count({ where: { status: "PENDING" } }),
    prisma.order.aggregate({ _sum: { total: true } }),
  ]);

  return NextResponse.json({
    stats: {
      totalProducts,
      totalOrders,
      totalUsers,
      lowStockProducts,
      pendingOrders,
      totalRevenue: revenueResult._sum.total ?? 0,
    },
    recentOrders,
  });
}
