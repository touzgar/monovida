"use client";

import { useState, useEffect } from "react";
import {
  Settings,
  Save,
  RefreshCw,
  Globe,
  Bell,
  ShieldCheck,
  Store,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

interface SettingsData {
  site_name: string;
  site_tagline: string;
  site_description: string;
  contact_email: string;
  contact_phone: string;
  low_stock_threshold: string;
  currency: string;
  currency_symbol: string;
  orders_per_page: string;
  enable_reviews: string;
  maintenance_mode: string;
}

const DEFAULT: SettingsData = {
  site_name: "MONOVIDA",
  site_tagline: "L'épicerie fine artisanale",
  site_description: "Produits artisanaux de qualité, sourcés directement auprès de producteurs passionnés.",
  contact_email: "contact@monovida.fr",
  contact_phone: "+33 1 23 45 67 89",
  low_stock_threshold: "5",
  currency: "EUR",
  currency_symbol: "€",
  orders_per_page: "20",
  enable_reviews: "true",
  maintenance_mode: "false",
};

type Tab = "store" | "notifications" | "security" | "advanced";

const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "store", label: "Boutique", icon: Store },
  { id: "notifications", label: "Alertes", icon: Bell },
  { id: "security", label: "Sécurité", icon: ShieldCheck },
  { id: "advanced", label: "Avancé", icon: Settings },
];

function Input({ label, name, value, onChange, type = "text", hint }: {
  label: string; name: string; value: string; onChange: (k: string, v: string) => void; type?: string; hint?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-bold text-[#1C1B18] uppercase tracking-wider mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        className="w-full px-3.5 py-2.5 border border-[#E8E4DC] rounded-lg text-sm text-[#1C1B18] placeholder:text-[#8C8680] focus:outline-none focus:border-[#C9A96E] focus:ring-1 focus:ring-[#C9A96E]/20 transition-all bg-white"
      />
      {hint && <p className="text-[10px] text-[#8C8680] mt-1">{hint}</p>}
    </div>
  );
}

function Toggle({ label, name, value, onChange, hint }: {
  label: string; name: string; value: string; onChange: (k: string, v: string) => void; hint?: string;
}) {
  const checked = value === "true";
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex-1">
        <p className="text-sm font-semibold text-[#1C1B18]">{label}</p>
        {hint && <p className="text-xs text-[#8C8680] mt-0.5">{hint}</p>}
      </div>
      <button
        type="button"
        onClick={() => onChange(name, checked ? "false" : "true")}
        className={`relative w-10 h-6 rounded-full transition-colors shrink-0 ${checked ? "bg-[#C9A96E]" : "bg-[#E8E4DC]"}`}
      >
        <span className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${checked ? "translate-x-4" : "translate-x-0"}`} />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsData>(DEFAULT);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("store");

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/admin/settings");
        const data = await res.json();
        if (active) setSettings({ ...DEFAULT, ...data });
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  const set = (key: string, value: string) => setSettings((prev) => ({ ...prev, [key]: value }));

  const handleSave = async () => {
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (!res.ok) throw new Error("Échec de la sauvegarde");
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1B18] tracking-tight">Paramètres</h1>
          <p className="text-sm text-[#8C8680] mt-0.5">Configuration globale de la boutique</p>
        </div>
        <div className="flex items-center gap-2">
          {saved && (
            <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg">
              <CheckCircle2 size={13} />
              Enregistré
            </span>
          )}
          {error && (
            <span className="flex items-center gap-1.5 text-xs font-semibold text-red-600 bg-red-50 px-3 py-1.5 rounded-lg">
              <AlertTriangle size={13} />
              {error}
            </span>
          )}
          <button
            onClick={handleSave}
            disabled={saving || loading}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#C9A96E] hover:bg-[#B8924A] text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-60"
          >
            {saving ? <RefreshCw size={14} className="animate-spin" /> : <Save size={14} />}
            {saving ? "Enregistrement…" : "Enregistrer"}
          </button>
        </div>
      </div>

      {/* Maintenance banner */}
      {settings.maintenance_mode === "true" && (
        <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-700">
          <AlertTriangle size={16} className="text-amber-500 shrink-0" />
          <strong>Mode maintenance activé</strong> — La boutique est actuellement inaccessible aux visiteurs.
        </div>
      )}

      <div className="flex gap-6">
        {/* Sidebar tabs */}
        <aside className="w-44 shrink-0">
          <nav className="space-y-0.5">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === id ? "bg-[#C9A96E] text-white" : "text-[#8C8680] hover:text-[#1C1B18] hover:bg-[#F2F1EE]"}`}
              >
                <Icon size={15} />
                {label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <div className="flex-1 bg-white rounded-xl border border-[#E8E4DC] p-6">
          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-12 bg-[#F2F1EE] rounded-lg animate-pulse" />)}
            </div>
          ) : (
            <>
              {activeTab === "store" && (
                <div className="space-y-5">
                  <div className="pb-4 border-b border-[#E8E4DC]">
                    <h2 className="font-bold text-[#1C1B18] flex items-center gap-2"><Store size={16} className="text-[#C9A96E]" />Informations de la boutique</h2>
                    <p className="text-xs text-[#8C8680] mt-1">Ces informations sont affichées sur votre site.</p>
                  </div>
                  <Input label="Nom du site" name="site_name" value={settings.site_name} onChange={set} />
                  <Input label="Slogan" name="site_tagline" value={settings.site_tagline} onChange={set} hint="Affiché sous le nom dans le footer" />
                  <div>
                    <label className="block text-xs font-bold text-[#1C1B18] uppercase tracking-wider mb-1.5">Description</label>
                    <textarea
                      value={settings.site_description}
                      onChange={(e) => set("site_description", e.target.value)}
                      rows={3}
                      className="w-full px-3.5 py-2.5 border border-[#E8E4DC] rounded-lg text-sm text-[#1C1B18] focus:outline-none focus:border-[#C9A96E] focus:ring-1 focus:ring-[#C9A96E]/20 resize-none transition-all bg-white"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Email de contact" name="contact_email" value={settings.contact_email} onChange={set} type="email" />
                    <Input label="Téléphone" name="contact_phone" value={settings.contact_phone} onChange={set} type="tel" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Devise" name="currency" value={settings.currency} onChange={set} hint="ex: EUR, USD" />
                    <Input label="Symbole" name="currency_symbol" value={settings.currency_symbol} onChange={set} hint="ex: €, $" />
                  </div>
                </div>
              )}

              {activeTab === "notifications" && (
                <div className="space-y-5">
                  <div className="pb-4 border-b border-[#E8E4DC]">
                    <h2 className="font-bold text-[#1C1B18] flex items-center gap-2"><Bell size={16} className="text-[#C9A96E]" />Alertes & Notifications</h2>
                    <p className="text-xs text-[#8C8680] mt-1">Configurez les seuils et déclencheurs d&apos;alertes.</p>
                  </div>
                  <Input
                    label="Seuil de stock faible"
                    name="low_stock_threshold"
                    value={settings.low_stock_threshold}
                    onChange={set}
                    type="number"
                    hint="Une alerte est déclenchée quand le stock passe sous ce seuil"
                  />
                  <div className="space-y-4 pt-2">
                    <Toggle
                      label="Avis clients"
                      name="enable_reviews"
                      value={settings.enable_reviews}
                      onChange={set}
                      hint="Permettre aux clients de laisser des avis sur les produits"
                    />
                  </div>
                </div>
              )}

              {activeTab === "security" && (
                <div className="space-y-5">
                  <div className="pb-4 border-b border-[#E8E4DC]">
                    <h2 className="font-bold text-[#1C1B18] flex items-center gap-2"><ShieldCheck size={16} className="text-[#C9A96E]" />Sécurité & Accès</h2>
                    <p className="text-xs text-[#8C8680] mt-1">Contrôlez l&apos;accès à votre boutique.</p>
                  </div>
                  <div className="space-y-4 bg-[#FAFAF7] rounded-xl p-4 border border-[#E8E4DC]">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                        <CheckCircle2 size={16} className="text-emerald-500" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#1C1B18]">Authentification active</p>
                        <p className="text-xs text-[#8C8680]">Google OAuth + Credentials (NextAuth v5)</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                        <CheckCircle2 size={16} className="text-emerald-500" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#1C1B18]">Routes admin protégées</p>
                        <p className="text-xs text-[#8C8680]">Middleware Next.js — rôle ADMIN requis</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <Globe size={15} className="text-[#8C8680]" />
                  </div>
                  <div className="pt-2 border-t border-[#E8E4DC]">
                    <p className="text-xs font-bold text-[#8C8680] uppercase tracking-wider mb-3">Session & JWT</p>
                    <p className="text-xs text-[#8C8680] leading-relaxed">
                      Les sessions sont gérées via JWT. Le rôle utilisateur est encodé dans le token et vérifié à chaque requête admin. Pour modifier la durée de session, éditez <code className="bg-[#F2F1EE] px-1 rounded">auth.ts</code>.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "advanced" && (
                <div className="space-y-5">
                  <div className="pb-4 border-b border-[#E8E4DC]">
                    <h2 className="font-bold text-[#1C1B18] flex items-center gap-2"><Settings size={16} className="text-[#C9A96E]" />Paramètres avancés</h2>
                    <p className="text-xs text-[#8C8680] mt-1">Utilisez avec précaution.</p>
                  </div>
                  <Input
                    label="Commandes par page"
                    name="orders_per_page"
                    value={settings.orders_per_page}
                    onChange={set}
                    type="number"
                    hint="Pagination de la liste des commandes admin"
                  />
                  <div className="pt-2 border-t border-[#E8E4DC] space-y-4">
                    <Toggle
                      label="Mode maintenance"
                      name="maintenance_mode"
                      value={settings.maintenance_mode}
                      onChange={set}
                      hint="Active une page de maintenance pour les visiteurs non-admins"
                    />
                  </div>
                  {settings.maintenance_mode === "true" && (
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-700">
                      ⚠️ La boutique est en maintenance. Seuls les admins peuvent y accéder.
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
