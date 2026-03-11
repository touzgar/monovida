"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Package,
  Tag,
  ShoppingCart,
  BarChart3,
  Bell,
  Users,
  Settings,
  LogOut,
  ChevronRight,
  ExternalLink,
  UserCircle,
} from "lucide-react";

const navItems = [
  { href: "/admin", icon: LayoutDashboard, label: "Tableau de bord", exact: true },
  { href: "/admin/products", icon: Package, label: "Produits" },
  { href: "/admin/categories", icon: Tag, label: "Catégories" },
  { href: "/admin/orders", icon: ShoppingCart, label: "Commandes" },
  { href: "/admin/analytics", icon: BarChart3, label: "Analytique" },
  { href: "/admin/alerts", icon: Bell, label: "Alertes" },
  { href: "/admin/users", icon: Users, label: "Utilisateurs" },
  { href: "/admin/settings", icon: Settings, label: "Paramètres" },
  { href: "/admin/profile", icon: UserCircle, label: "Mon profil" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-full w-64 bg-[#1C1B18] flex-col z-40 select-none">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-white/[0.07]">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 bg-[#C9A96E] flex items-center justify-center shrink-0">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <p className="text-white font-bold tracking-[0.22em] text-sm uppercase leading-none">
              MONOVIDA
            </p>
            <p className="text-[#C9A96E]/50 text-[9px] tracking-[0.35em] uppercase mt-1">
              Administration
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto">
        <p className="px-3 text-[9px] font-bold text-white/20 tracking-[0.25em] uppercase mb-4">
          Menu principal
        </p>
        {navItems.map(({ href, icon: Icon, label, exact }) => {
          const active = exact
            ? pathname === href
            : pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150",
                active
                  ? "bg-[#C9A96E] text-white shadow-sm"
                  : "text-white/40 hover:text-white hover:bg-white/[0.05]"
              )}
            >
              <Icon size={16} strokeWidth={active ? 2 : 1.6} className="shrink-0" />
              <span className="flex-1 tracking-wide">{label}</span>
              {active && <ChevronRight size={13} className="opacity-50" />}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 pb-5 pt-3 border-t border-white/[0.07] space-y-0.5">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/30 hover:text-white/70 hover:bg-white/[0.05] transition-all"
        >
          <ExternalLink size={16} strokeWidth={1.6} />
          <span className="tracking-wide">Voir le site</span>
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/30 hover:text-red-400 hover:bg-red-500/[0.06] transition-all"
        >
          <LogOut size={16} strokeWidth={1.6} />
          <span className="tracking-wide">Déconnexion</span>
        </button>
      </div>
    </aside>
  );
}
