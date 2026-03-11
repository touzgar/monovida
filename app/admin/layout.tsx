import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import AdminSidebar from "@/components/admin/sidebar";
import AdminTopbar from "@/components/admin/topbar";

export const metadata: Metadata = {
  title: "Administration — MONOVIDA",
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session || session.user.role !== "ADMIN") {
    redirect("/login?callbackUrl=/admin");
  }

  // Mock alerts for topbar (in production these would come from DB)
  const alerts = [
    {
      id: "1",
      type: "low_stock" as const,
      title: "Stock critique : Miel d'Acacia",
      description: "Il reste 2 unités en stock",
      time: "Il y a 10 min",
      href: "/admin/alerts",
    },
    {
      id: "2",
      type: "new_order" as const,
      title: "Nouvelle commande #1042",
      description: "Sophie Martin — 3 articles · 54 €",
      time: "Il y a 25 min",
      href: "/admin/orders",
    },
    {
      id: "3",
      type: "low_stock" as const,
      title: "Stock faible : Confiture Framboise",
      description: "Il reste 4 unités en stock",
      time: "Il y a 1h",
      href: "/admin/alerts",
    },
    {
      id: "4",
      type: "info" as const,
      title: "Synchronisation Prisma OK",
      description: "Base de données mise à jour avec succès",
      time: "Il y a 3h",
      href: "/admin",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F2F1EE] flex">
      <AdminSidebar />
      <div className="flex-1 flex flex-col lg:ml-64 min-w-0">
        <AdminTopbar
          user={{
            name: session.user.name,
            email: session.user.email,
            image: session.user.image,
          }}
          alertCount={alerts.filter((a) => a.type !== "info").length}
          alerts={alerts}
        />
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
