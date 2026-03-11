"use client";

import { useState, useEffect } from "react";
import {
  Users,
  Search,
  Shield,
  ShieldCheck,
  Trash2,
  RefreshCw,
  Crown,
  Mail,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
  KeyRound,
} from "lucide-react";
import Image from "next/image";

interface User {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role: "USER" | "ADMIN";
  createdAt: string;
  _count: { orders: number };
  providers: string[];
  hasPassword: boolean;
}

const ROLE_CONFIG = {
  ADMIN: { label: "Admin", bg: "bg-[#C9A96E]/10", text: "text-[#C9A96E]", icon: Crown },
  USER: { label: "Client", bg: "bg-[#F2F1EE]", text: "text-[#8C8680]", icon: Users },
};

function LoginBadge({ providers, hasPassword }: { providers: string[]; hasPassword: boolean }) {
  const hasGoogle = providers.includes("google");
  const hasGithub = providers.includes("github");

  return (
    <div className="flex flex-wrap gap-1">
      {hasGoogle && (
        <span className="inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-100">
          <svg viewBox="0 0 24 24" className="w-2.5 h-2.5" fill="currentColor">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Google
        </span>
      )}
      {hasGithub && (
        <span className="inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 border border-gray-200">
          <svg viewBox="0 0 24 24" className="w-2.5 h-2.5" fill="currentColor">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
          </svg>
          GitHub
        </span>
      )}
      {hasPassword && (
        <span className="inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#C9A96E]/10 text-[#C9A96E] border border-[#C9A96E]/20">
          <KeyRound size={9} />
          Email
        </span>
      )}
      {!hasGoogle && !hasGithub && !hasPassword && (
        <span className="text-[9px] text-[#8C8680]">—</span>
      )}
    </div>
  );
}

function Avatar({ user }: { user: User }) {
  if (user.image) {
    return (
      <div className="relative w-9 h-9 rounded-full overflow-hidden shrink-0">
        <Image src={user.image} alt={user.name ?? "User"} fill className="object-cover" />
      </div>
    );
  }
  const initials = (user.name ?? user.email ?? "?")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  return (
    <div className="w-9 h-9 rounded-full bg-[#C9A96E]/20 flex items-center justify-center shrink-0 text-xs font-bold text-[#C9A96E]">
      {initials}
    </div>
  );
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [page, setPage] = useState(1);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const LIMIT = 15;

  const load = async (q = search, r = roleFilter, p = page) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        search: q,
        ...(r ? { role: r } : {}),
        page: String(p),
        limit: String(LIMIT),
      });
      const res = await fetch(`/api/admin/users?${params}`);
      const data = await res.json();
      setUsers(data.users ?? []);
      setTotal(data.total ?? 0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/admin/users?page=1&limit=${LIMIT}`);
        const data = await res.json();
        if (active) { setUsers(data.users ?? []); setTotal(data.total ?? 0); }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  const handleSearch = (v: string) => {
    setSearch(v);
    setPage(1);
    load(v, roleFilter, 1);
  };

  const handleRoleFilter = (r: string) => {
    setRoleFilter(r);
    setPage(1);
    load(search, r, 1);
  };

  const handlePageChange = (p: number) => {
    setPage(p);
    load(search, roleFilter, p);
  };

  const toggleRole = async (id: string, currentRole: string) => {
    const newRole = currentRole === "ADMIN" ? "USER" : "ADMIN";
    setUpdatingId(id);
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, role: newRole }),
      });
      if (res.ok) {
        setUsers((prev) =>
          prev.map((u) => (u.id === id ? { ...u, role: newRole as "USER" | "ADMIN" } : u))
        );
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/admin/users/${id}`, { method: "DELETE" });
    if (res.ok) {
      setDeleteConfirm(null);
      await load();
    }
  };

  const totalPages = Math.ceil(total / LIMIT);
  const admins = users.filter((u) => u.role === "ADMIN").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1B18] tracking-tight">Gestion des utilisateurs</h1>
          <p className="text-sm text-[#8C8680] mt-0.5">
            {total} utilisateur{total !== 1 ? "s" : ""} — {admins} admin{admins !== 1 ? "s" : ""}
          </p>
        </div>
        <button onClick={() => load()} disabled={loading} className="flex items-center gap-2 px-4 py-2.5 bg-white border border-[#E8E4DC] text-sm font-semibold text-[#8C8680] hover:text-[#1C1B18] rounded-lg transition-colors disabled:opacity-50">
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          Actualiser
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total", value: total, icon: Users, color: "text-[#C9A96E]", bg: "bg-[#C9A96E]/10" },
          { label: "Admins", value: users.filter((u) => u.role === "ADMIN").length, icon: Crown, color: "text-purple-500", bg: "bg-purple-50" },
          { label: "Clients", value: users.filter((u) => u.role === "USER").length, icon: ShoppingCart, color: "text-blue-500", bg: "bg-blue-50" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white rounded-xl border border-[#E8E4DC] p-4 flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.bg}`}><Icon size={18} className={s.color} /></div>
              <div><p className="text-xl font-bold text-[#1C1B18]">{s.value}</p><p className="text-xs text-[#8C8680]">{s.label}</p></div>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-[#E8E4DC] p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8680]" />
          <input
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Rechercher par nom ou email…"
            className="w-full pl-9 pr-4 py-2.5 border border-[#E8E4DC] rounded-lg text-sm text-[#1C1B18] placeholder:text-[#8C8680] focus:outline-none focus:border-[#C9A96E] transition-colors"
          />
        </div>
        <div className="flex gap-2">
          {["", "USER", "ADMIN"].map((r) => (
            <button key={r} onClick={() => handleRoleFilter(r)} className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${roleFilter === r ? "bg-[#C9A96E] text-white" : "bg-[#F2F1EE] text-[#8C8680] hover:text-[#1C1B18]"}`}>
              {r === "" ? "Tous" : r === "USER" ? "Clients" : "Admins"}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-[#E8E4DC] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E8E4DC] bg-[#FAFAF7]">
                {["Utilisateur", "Email", "Connexion via", "Rôle", "Commandes", "Inscrit le", "Actions"].map((h) => (
                  <th key={h} className="text-left px-5 py-3.5 text-xs font-bold text-[#8C8680] uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E4DC]/50">
              {loading ? (
                Array.from({ length: 8 }).map((_, i) => (
                  <tr key={i}>
                    {Array.from({ length: 7 }).map((_, j) => (
                      <td key={j} className="px-5 py-4"><div className="h-4 bg-[#F2F1EE] rounded animate-pulse" /></td>
                    ))}
                  </tr>
                ))
              ) : users.length === 0 ? (
                <tr><td colSpan={7} className="px-5 py-16 text-center text-sm text-[#8C8680]">Aucun utilisateur trouvé</td></tr>
              ) : (
                users.map((user) => {
                  const rc = ROLE_CONFIG[user.role];
                  const RoleIcon = rc.icon;
                  return (
                    <tr key={user.id} className="hover:bg-[#FAFAF7] transition-colors group">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <Avatar user={user} />
                          <span className="font-semibold text-[#1C1B18]">{user.name ?? "—"}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <a href={`mailto:${user.email}`} className="flex items-center gap-1.5 text-[#8C8680] hover:text-[#C9A96E] transition-colors">
                          <Mail size={12} />
                          <span className="text-xs">{user.email}</span>
                        </a>
                      </td>
                      <td className="px-5 py-3.5">
                        <LoginBadge providers={user.providers} hasPassword={user.hasPassword} />
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full ${rc.bg} ${rc.text}`}>
                          <RoleIcon size={10} />
                          {rc.label}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="flex items-center gap-1.5 text-[#8C8680] text-xs font-medium">
                          <ShoppingCart size={12} />
                          {user._count.orders}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-[#8C8680]">
                        {new Date(user.createdAt).toLocaleDateString("fr-FR")}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => toggleRole(user.id, user.role)}
                            disabled={updatingId === user.id}
                            title={user.role === "ADMIN" ? "Rétrograder en client" : "Promouvoir admin"}
                            className="p-1.5 rounded-lg hover:bg-[#C9A96E]/10 transition-colors group/btn disabled:opacity-50"
                          >
                            {user.role === "ADMIN"
                              ? <ShieldCheck size={14} className="text-[#C9A96E] group-hover/btn:text-[#B8924A]" />
                              : <Shield size={14} className="text-[#8C8680] group-hover/btn:text-[#C9A96E]" />
                            }
                          </button>
                          {deleteConfirm === user.id ? (
                            <div className="flex gap-1">
                              <button onClick={() => handleDelete(user.id)} className="px-2 py-1 text-[10px] font-bold bg-red-500 text-white rounded-md">Suppr.</button>
                              <button onClick={() => setDeleteConfirm(null)} className="px-2 py-1 text-[10px] font-bold bg-[#F2F1EE] text-[#8C8680] rounded-md">Non</button>
                            </div>
                          ) : (
                            <button onClick={() => setDeleteConfirm(user.id)} className="p-1.5 rounded-lg hover:bg-red-50 transition-colors group/btn">
                              <Trash2 size={14} className="text-[#8C8680] group-hover/btn:text-red-500" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3.5 border-t border-[#E8E4DC] bg-[#FAFAF7]">
            <p className="text-xs text-[#8C8680]">
              {(page - 1) * LIMIT + 1}–{Math.min(page * LIMIT, total)} sur {total}
            </p>
            <div className="flex items-center gap-1">
              <button onClick={() => handlePageChange(page - 1)} disabled={page === 1} className="p-2 rounded-lg hover:bg-[#E8E4DC] disabled:opacity-30 transition-colors">
                <ChevronLeft size={14} className="text-[#8C8680]" />
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button key={i} onClick={() => handlePageChange(i + 1)} className={`w-7 h-7 rounded-lg text-xs font-semibold transition-colors ${page === i + 1 ? "bg-[#C9A96E] text-white" : "text-[#8C8680] hover:bg-[#E8E4DC]"}`}>
                  {i + 1}
                </button>
              ))}
              <button onClick={() => handlePageChange(page + 1)} disabled={page === totalPages} className="p-2 rounded-lg hover:bg-[#E8E4DC] disabled:opacity-30 transition-colors">
                <ChevronRight size={14} className="text-[#8C8680]" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
