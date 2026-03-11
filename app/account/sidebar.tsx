"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  ShoppingBag,
  Settings,
  LogOut,
  ChevronRight,
  Crown,
  BarChart2,
  UserCircle,
} from "lucide-react";
import Image from "next/image";

interface Props {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
    role?: string | null;
  };
}

const navItems = [
  { href: "/account", icon: LayoutDashboard, label: "Tableau de bord", exact: true },
  { href: "/account/orders", icon: ShoppingBag, label: "Mes commandes" },
  { href: "/account/stats", icon: BarChart2, label: "Statistiques" },
  { href: "/account/profile", icon: UserCircle, label: "Mon profil" },
  { href: "/account/settings", icon: Settings, label: "Paramètres" },
];

export default function AccountSidebar({ user }: Props) {
  const pathname = usePathname();
  const initials = (user.name ?? user.email ?? "U")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <aside className="lg:w-64 shrink-0">
      {/* User card */}
      <div className="bg-white dark:bg-[#1C1B18] rounded-xl border border-[#E8E4DC] dark:border-[#2E2D2A] p-5 mb-4">
        <div className="flex items-center gap-3">
          {user.image ? (
            <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0">
              <Image src={user.image} alt={user.name ?? "User"} fill className="object-cover" />
            </div>
          ) : (
            <div className="w-12 h-12 rounded-full bg-[#C9A96E] flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-base">{initials}</span>
            </div>
          )}
          <div className="min-w-0">
            <p className="font-bold text-[#1C1B18] dark:text-[#F0EDE8] text-sm truncate">
              {user.name ?? "Mon compte"}
            </p>
            <p className="text-[#8C8680] dark:text-[#6B6862] text-xs truncate">{user.email}</p>
            {user.role === "ADMIN" && (
              <span className="inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 bg-[#C9A96E]/10 text-[#C9A96E] rounded-full mt-1">
                <Crown size={8} />
                Admin
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white dark:bg-[#1C1B18] rounded-xl border border-[#E8E4DC] dark:border-[#2E2D2A] overflow-hidden">
        <nav className="p-2 space-y-0.5">
          {navItems.map(({ href, icon: Icon, label, exact }) => {
            const active = exact ? pathname === href : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                  active
                    ? "bg-[#1C1B18] dark:bg-[#F0EDE8] text-white dark:text-[#1C1B18]"
                    : "text-[#6B6560] dark:text-[#9B9894] hover:text-[#1C1B18] dark:hover:text-[#F0EDE8] hover:bg-[#F2F1EE] dark:hover:bg-[#242320]"
                )}
              >
                <Icon size={16} strokeWidth={active ? 2 : 1.6} className="shrink-0" />
                <span className="flex-1">{label}</span>
                {active && <ChevronRight size={12} className="opacity-50" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-2 border-t border-[#E8E4DC] dark:border-[#2E2D2A]">
          {user.role === "ADMIN" && (
            <Link
              href="/admin"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#C9A96E] hover:bg-[#C9A96E]/10 transition-all"
            >
              <Crown size={16} strokeWidth={1.6} />
              Administration
            </Link>
          )}
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#8C8680] dark:text-[#6B6862] hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
          >
            <LogOut size={16} strokeWidth={1.6} />
            Déconnexion
          </button>
        </div>
      </div>
    </aside>
  );
}
