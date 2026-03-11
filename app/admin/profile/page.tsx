"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import {
  User,
  Mail,
  Shield,
  Camera,
  Save,
  CheckCircle2,
  Lock,
  Eye,
  EyeOff,
  Crown,
  LayoutDashboard,
  ShoppingCart,
  Package,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";

export default function AdminProfilePage() {
  const { data: session, update } = useSession();
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [pwdSaving, setPwdSaving] = useState(false);
  const [pwdMsg, setPwdMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [stats, setStats] = useState({ users: 0, products: 0, orders: 0, revenue: 0 });

  useEffect(() => {
    if (session?.user?.name) setName(session.user.name);
  }, [session]);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then((d) => {
        setStats({
          users: d.totalUsers ?? 0,
          products: d.totalProducts ?? 0,
          orders: d.totalOrders ?? 0,
          revenue: d.monthRevenue ?? 0,
        });
      })
      .catch(() => {});
  }, []);

  const saveProfile = async () => {
    if (!name.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/account/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      if (res.ok) {
        await update({ name });
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
      }
    } finally {
      setSaving(false);
    }
  };

  const savePassword = async () => {
    if (!currentPwd || !newPwd) return;
    setPwdSaving(true);
    setPwdMsg(null);
    try {
      const res = await fetch("/api/account/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: currentPwd, newPassword: newPwd }),
      });
      const data = await res.json();
      if (res.ok) {
        setPwdMsg({ type: "ok", text: "Mot de passe mis à jour avec succès" });
        setCurrentPwd("");
        setNewPwd("");
      } else {
        setPwdMsg({ type: "err", text: data.error ?? "Erreur lors de la mise à jour" });
      }
    } finally {
      setPwdSaving(false);
    }
  };

  const initials = (session?.user?.name ?? session?.user?.email ?? "A")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const statCards = [
    { label: "Utilisateurs", value: stats.users, icon: User, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Produits", value: stats.products, icon: Package, color: "text-[#C9A96E]", bg: "bg-[#C9A96E]/10" },
    { label: "Commandes", value: stats.orders, icon: ShoppingCart, color: "text-purple-500", bg: "bg-purple-50" },
    { label: "Revenus (mois)", value: `${stats.revenue.toLocaleString("fr-FR")} €`, icon: TrendingUp, color: "text-green-500", bg: "bg-green-50" },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#1C1B18] tracking-tight">Mon profil</h1>
        <p className="text-sm text-[#8C8680] mt-0.5">Gérez vos informations personnelles et votre sécurité</p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white rounded-xl border border-[#E8E4DC] p-4 flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${s.bg}`}>
                <Icon size={16} className={s.color} />
              </div>
              <div>
                <p className="text-lg font-bold text-[#1C1B18] leading-none">{s.value}</p>
                <p className="text-[10px] text-[#8C8680] mt-0.5">{s.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Profile card */}
      <div className="bg-white rounded-xl border border-[#E8E4DC] overflow-hidden">
        {/* Banner */}
        <div className="h-28 bg-gradient-to-r from-[#1C1B18] to-[#3A3830] relative">
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #C9A96E 0%, transparent 50%)" }}
          />
        </div>

        {/* Avatar + Info */}
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-10 mb-6">
            <div className="relative group">
              {session?.user?.image ? (
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-4 border-white shadow-lg">
                  <Image src={session.user.image} alt={session.user.name ?? "Admin"} fill className="object-cover" />
                </div>
              ) : (
                <div className="w-20 h-20 rounded-2xl bg-[#C9A96E] border-4 border-white shadow-lg flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">{initials}</span>
                </div>
              )}
              <div className="absolute inset-0 rounded-2xl bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                <Camera size={16} className="text-white" />
              </div>
            </div>
            <div className="flex-1 pb-1">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-[#1C1B18]">{session?.user?.name ?? "Admin"}</h2>
                <span className="inline-flex items-center gap-1 text-[9px] font-bold px-2 py-1 bg-[#C9A96E]/10 text-[#C9A96E] rounded-full border border-[#C9A96E]/20">
                  <Crown size={9} />
                  ADMIN
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-1">
                <Mail size={12} className="text-[#8C8680]" />
                <span className="text-sm text-[#8C8680]">{session?.user?.email}</span>
              </div>
            </div>
          </div>

          {/* Edit form */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#8C8680] uppercase tracking-wider mb-1.5">
                Nom complet
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-[#E8E4DC] rounded-lg text-sm text-[#1C1B18] focus:outline-none focus:border-[#C9A96E] transition-colors"
                placeholder="Votre nom"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#8C8680] uppercase tracking-wider mb-1.5">
                Adresse email
              </label>
              <input
                value={session?.user?.email ?? ""}
                disabled
                className="w-full px-3.5 py-2.5 border border-[#E8E4DC] rounded-lg text-sm text-[#8C8680] bg-[#F2F1EE] cursor-not-allowed"
              />
            </div>
          </div>

          <div className="flex justify-end mt-4">
            <button
              onClick={saveProfile}
              disabled={saving || !name.trim()}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#1C1B18] text-white text-sm font-semibold hover:bg-[#C9A96E] transition-colors rounded-lg disabled:opacity-50"
            >
              {saved ? (
                <>
                  <CheckCircle2 size={14} className="text-green-400" />
                  Sauvegardé
                </>
              ) : (
                <>
                  <Save size={14} />
                  {saving ? "Sauvegarde…" : "Sauvegarder"}
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Password card */}
      <div className="bg-white rounded-xl border border-[#E8E4DC] p-6">
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-8 h-8 bg-[#1C1B18] rounded-lg flex items-center justify-center">
            <Lock size={14} className="text-[#C9A96E]" />
          </div>
          <div>
            <h3 className="font-bold text-[#1C1B18] text-sm">Sécurité du compte</h3>
            <p className="text-xs text-[#8C8680]">Modifier votre mot de passe</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#8C8680] uppercase tracking-wider mb-1.5">
              Mot de passe actuel
            </label>
            <div className="relative">
              <input
                type={showCurrent ? "text" : "password"}
                value={currentPwd}
                onChange={(e) => setCurrentPwd(e.target.value)}
                className="w-full px-3.5 py-2.5 pr-10 border border-[#E8E4DC] rounded-lg text-sm text-[#1C1B18] focus:outline-none focus:border-[#C9A96E] transition-colors"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowCurrent(!showCurrent)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C8680] hover:text-[#1C1B18]"
              >
                {showCurrent ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#8C8680] uppercase tracking-wider mb-1.5">
              Nouveau mot de passe
            </label>
            <div className="relative">
              <input
                type={showNew ? "text" : "password"}
                value={newPwd}
                onChange={(e) => setNewPwd(e.target.value)}
                className="w-full px-3.5 py-2.5 pr-10 border border-[#E8E4DC] rounded-lg text-sm text-[#1C1B18] focus:outline-none focus:border-[#C9A96E] transition-colors"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C8680] hover:text-[#1C1B18]"
              >
                {showNew ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>
        </div>

        {pwdMsg && (
          <p className={`mt-3 text-xs font-medium ${pwdMsg.type === "ok" ? "text-green-600" : "text-red-500"}`}>
            {pwdMsg.text}
          </p>
        )}

        <div className="flex justify-end mt-4">
          <button
            onClick={savePassword}
            disabled={pwdSaving || !currentPwd || !newPwd}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#1C1B18] text-white text-sm font-semibold hover:bg-[#C9A96E] transition-colors rounded-lg disabled:opacity-50"
          >
            <Shield size={14} />
            {pwdSaving ? "Mise à jour…" : "Mettre à jour"}
          </button>
        </div>
      </div>

      {/* Account info */}
      <div className="bg-white rounded-xl border border-[#E8E4DC] p-6">
        <div className="flex items-center gap-2.5 mb-4">
          <LayoutDashboard size={16} className="text-[#C9A96E]" />
          <h3 className="font-bold text-[#1C1B18] text-sm">Informations du compte</h3>
        </div>
        <div className="grid sm:grid-cols-3 gap-4 text-sm">
          <div className="p-3 bg-[#F2F1EE] rounded-lg">
            <p className="text-[10px] text-[#8C8680] uppercase tracking-wider mb-1">Identifiant</p>
            <p className="text-[#1C1B18] font-mono text-xs truncate">{session?.user?.id ?? "—"}</p>
          </div>
          <div className="p-3 bg-[#F2F1EE] rounded-lg">
            <p className="text-[10px] text-[#8C8680] uppercase tracking-wider mb-1">Rôle</p>
            <p className="text-[#C9A96E] font-bold text-xs">ADMINISTRATEUR</p>
          </div>
          <div className="p-3 bg-[#F2F1EE] rounded-lg">
            <p className="text-[10px] text-[#8C8680] uppercase tracking-wider mb-1">Session</p>
            <p className="text-green-600 font-bold text-xs">● Active</p>
          </div>
        </div>
      </div>
    </div>
  );
}
