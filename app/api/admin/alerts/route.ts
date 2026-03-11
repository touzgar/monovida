import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session || session.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  // Auto-generate alerts from real DB state
  const autoAlerts: {
    id: string;
    type: string;
    priority: string;
    title: string;
    message: string;
    href: string;
    read: boolean;
    resolved: boolean;
    createdAt: string;
  }[] = [];

  // Low stock products (< 10)
  const lowStockProducts = await prisma.product.findMany({
    where: { stock: { lte: 10 } },
    orderBy: { stock: "asc" },
    take: 10,
  });
  for (const p of lowStockProducts) {
    autoAlerts.push({
      id: `stock_${p.id}`,
      type: p.stock <= 3 ? "low_stock" : "warning",
      priority: p.stock <= 3 ? "high" : "medium",
      title: p.stock === 0
        ? `Rupture de stock : ${p.name}`
        : `Stock faible : ${p.name}`,
      message: p.stock === 0
        ? `Ce produit est en rupture totale. Réapprovisionnement urgent.`
        : `Il reste ${p.stock} unité${p.stock > 1 ? "s" : ""} en stock. Seuil critique atteint.`,
      href: "/admin/products",
      read: false,
      resolved: false,
      createdAt: p.updatedAt.toISOString(),
    });
  }

  // Recent pending orders (last 24h)
  const yesterday = new Date();
  yesterday.setHours(yesterday.getHours() - 24);
  const pendingOrders = await prisma.order.findMany({
    where: { status: "PENDING", createdAt: { gte: yesterday } },
    include: { user: { select: { name: true, email: true } } },
    orderBy: { createdAt: "desc" },
    take: 5,
  });
  for (const o of pendingOrders) {
    autoAlerts.push({
      id: `order_${o.id}`,
      type: "new_order",
      priority: "medium",
      title: `Nouvelle commande #${o.id.slice(-6).toUpperCase()} — ${o.total.toFixed(2)} €`,
      message: `${o.user.name ?? o.user.email ?? "Client inconnu"} attend une confirmation.`,
      href: "/admin/orders",
      read: false,
      resolved: false,
      createdAt: o.createdAt.toISOString(),
    });
  }

  // Persisted notifications from DB
  const dbNotifications = await prisma.notification.findMany({
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  const all = [
    ...autoAlerts,
    ...dbNotifications.map((n) => ({
      id: n.id,
      type: n.type,
      priority: n.priority,
      title: n.title,
      message: n.message,
      href: n.href,
      read: n.read,
      resolved: n.resolved,
      createdAt: n.createdAt.toISOString(),
    })),
  ];

  return NextResponse.json(all);
}

export async function PATCH(req: Request) {
  const session = await auth();
  if (!session || session.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id, read, resolved } = await req.json();
  if (!id || id.startsWith("stock_") || id.startsWith("order_")) {
    // Auto-generated alerts can't be persisted — acknowledge only
    return NextResponse.json({ ok: true });
  }
  const updated = await prisma.notification.update({
    where: { id },
    data: { ...(read !== undefined ? { read } : {}), ...(resolved !== undefined ? { resolved } : {}) },
  });
  return NextResponse.json(updated);
}

export async function DELETE(req: Request) {
  const session = await auth();
  if (!session || session.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id } = await req.json();
  if (!id || id.startsWith("stock_") || id.startsWith("order_")) {
    return NextResponse.json({ ok: true });
  }
  await prisma.notification.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
