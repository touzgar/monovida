"use client";

import { useState, useRef, useEffect } from "react";
import { Bell, Search, X, Package, ShoppingCart, Info } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export interface AdminAlert {
  id: string;
  type: "low_stock" | "new_order" | "info";
  title: string;
  description: string;
  time: string;
  href: string;
}

interface TopbarProps {
  user: { name?: string | null; email?: string | null; image?: string | null };
  alertCount?: number;
  alerts?: AdminAlert[];
}

const iconMap = {
  low_stock: <Package size={14} className="text-amber-500" />,
  new_order: <ShoppingCart size={14} className="text-blue-500" />,
  info: <Info size={14} className="text-[#C9A96E]" />,
};

export default function AdminTopbar({
  user,
  alertCount = 0,
  alerts = [],
}: TopbarProps) {
  const [showNotifs, setShowNotifs] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setShowNotifs(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="h-16 bg-white border-b border-[#E8E4DC] flex items-center justify-between px-6 sticky top-0 z-30 shrink-0">
      {/* Search */}
      <div className="relative hidden sm:flex items-center">
        <Search size={14} className="absolute left-3 text-[#8C8680]" />
        <input
          type="text"
          placeholder="Rechercher produits, commandes..."
          className="pl-9 pr-4 py-2 bg-[#F2F1EE] border border-transparent rounded-lg text-sm text-[#1C1B18] placeholder:text-[#8C8680] focus:outline-none focus:border-[#C9A96E] w-72 transition-all"
        />
      </div>
      <p className="sm:hidden font-semibold text-[#1C1B18] tracking-widest text-xs uppercase">
        Admin
      </p>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Bell */}
        <div className="relative" ref={panelRef}>
          <button
            onClick={() => setShowNotifs(!showNotifs)}
            className="relative p-2 hover:bg-[#F2F1EE] rounded-lg transition-colors"
          >
            <Bell size={18} className="text-[#8C8680]" strokeWidth={1.5} />
            {alertCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-[17px] h-[17px] bg-red-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center leading-none">
                {alertCount > 9 ? "9+" : alertCount}
              </span>
            )}
          </button>

          {/* Notifications panel */}
          {showNotifs && (
            <div className="absolute right-0 top-12 w-80 bg-white border border-[#E8E4DC] rounded-xl shadow-2xl z-50 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#E8E4DC] bg-[#FAFAF7]">
                <div className="flex items-center gap-2">
                  <Bell size={14} className="text-[#1C1B18]" />
                  <p className="font-semibold text-sm text-[#1C1B18]">Notifications</p>
                  {alertCount > 0 && (
                    <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                      {alertCount}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => setShowNotifs(false)}
                  className="text-[#8C8680] hover:text-[#1C1B18] transition-colors"
                >
                  <X size={14} />
                </button>
              </div>

              <div className="max-h-72 overflow-y-auto">
                {alerts.length === 0 ? (
                  <div className="py-10 text-center">
                    <Bell size={30} className="text-[#E8E4DC] mx-auto mb-2" />
                    <p className="text-[#8C8680] text-sm">Aucune notification</p>
                  </div>
                ) : (
                  alerts.slice(0, 6).map((alert) => (
                    <Link
                      key={alert.id}
                      href={alert.href}
                      onClick={() => setShowNotifs(false)}
                      className="flex items-start gap-3 px-4 py-3 hover:bg-[#F2F1EE] border-b border-[#E8E4DC]/50 last:border-0 transition-colors"
                    >
                      <div className="mt-0.5 w-7 h-7 rounded-full bg-[#F2F1EE] flex items-center justify-center shrink-0">
                        {iconMap[alert.type]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-[#1C1B18] truncate">
                          {alert.title}
                        </p>
                        <p className="text-xs text-[#8C8680] truncate mt-0.5">
                          {alert.description}
                        </p>
                        <p className="text-[10px] text-[#8C8680]/60 mt-1">{alert.time}</p>
                      </div>
                    </Link>
                  ))
                )}
              </div>

              {alerts.length > 0 && (
                <div className="px-4 py-2.5 border-t border-[#E8E4DC] bg-[#FAFAF7]">
                  <Link
                    href="/admin/alerts"
                    onClick={() => setShowNotifs(false)}
                    className="text-xs font-semibold text-[#C9A96E] hover:text-[#B8924A] transition-colors"
                  >
                    Voir toutes les alertes →
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="w-px h-5 bg-[#E8E4DC]" />

        {/* User */}
        <div className="flex items-center gap-2.5">
          <div className="text-right hidden md:block">
            <p className="text-xs font-semibold text-[#1C1B18] leading-none">
              {user.name ?? "Administrateur"}
            </p>
            <p className="text-[10px] text-[#8C8680] mt-0.5 truncate max-w-[150px]">
              {user.email}
            </p>
          </div>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C9A96E] to-[#B8924A] flex items-center justify-center overflow-hidden ring-2 ring-[#C9A96E]/20">
            {user.image ? (
              <Image
                src={user.image}
                alt="User"
                width={32}
                height={32}
                className="object-cover"
              />
            ) : (
              <span className="text-white text-xs font-bold">
                {(user.name ?? "A")[0].toUpperCase()}
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
