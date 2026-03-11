import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

// Default settings seeded on first GET
const DEFAULTS: Record<string, string> = {
  site_name: "MONOVIDA",
  site_tagline: "L'épicerie fine artisanale",
  site_description:
    "Produits artisanaux de qualité, sourcés directement auprès de producteurs passionnés.",
  contact_email: "contact@monovida.fr",
  contact_phone: "+33 1 23 45 67 89",
  low_stock_threshold: "5",
  currency: "EUR",
  currency_symbol: "€",
  orders_per_page: "20",
  enable_reviews: "true",
  maintenance_mode: "false",
};

export async function GET() {
  const session = await auth();
  if (!session || session.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const existing = await prisma.siteSetting.findMany();
  const map = Object.fromEntries(existing.map((s) => [s.key, s.value]));

  // Merge with defaults (upsert missing ones)
  const result: Record<string, string> = { ...DEFAULTS, ...map };

  return NextResponse.json(result);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session || session.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body: Record<string, string> = await req.json();

  await Promise.all(
    Object.entries(body).map(([key, value]) =>
      prisma.siteSetting.upsert({
        where: { key },
        update: { value },
        create: { key, value },
      })
    )
  );

  return NextResponse.json({ ok: true });
}
