import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session || session.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id } = await params;
  if (id === session.user?.id) {
    return NextResponse.json({ error: "Cannot delete yourself" }, { status: 400 });
  }
  // Delete user's orders cascade, then user
  await prisma.user.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
