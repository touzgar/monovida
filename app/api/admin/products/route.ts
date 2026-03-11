import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(products);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json();
  const { name, slug, description, price, image, category, weight, stock, featured, badge } = body;

  if (!name || !slug || !price || !category) {
    return NextResponse.json({ error: "Champs obligatoires manquants" }, { status: 400 });
  }

  const product = await prisma.product.create({
    data: {
      name,
      slug,
      description: description ?? null,
      price: parseFloat(price),
      image: image ?? null,
      category,
      weight: weight ?? null,
      stock: parseInt(stock ?? "0"),
      featured: featured ?? false,
      badge: badge ?? null,
    },
  });
  return NextResponse.json(product, { status: 201 });
}
