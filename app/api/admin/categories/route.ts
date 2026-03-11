import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session || session.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
  });

  // Enrich with product count per category (match by name)
  const productCounts = await prisma.product.groupBy({
    by: ["category"],
    _count: { _all: true },
  });
  const countMap = new Map(productCounts.map((c) => [c.category, c._count._all]));

  const result = categories.map((cat) => ({
    ...cat,
    productCount: countMap.get(cat.name) ?? 0,
  }));

  return NextResponse.json(result);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session || session.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json();
  const { name, slug, description, icon, color } = body;
  if (!name || !slug) {
    return NextResponse.json({ error: "name and slug are required" }, { status: 400 });
  }
  const category = await prisma.category.create({
    data: { name, slug, description, icon: icon ?? "package", color: color ?? "amber" },
  });
  return NextResponse.json(category, { status: 201 });
}

export async function PUT(req: Request) {
  const session = await auth();
  if (!session || session.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json();
  const { id, name, slug, description, icon, color } = body;
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });
  const category = await prisma.category.update({
    where: { id },
    data: { name, slug, description, icon, color },
  });
  return NextResponse.json(category);
}

export async function DELETE(req: Request) {
  const session = await auth();
  if (!session || session.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id } = await req.json();
  await prisma.category.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
