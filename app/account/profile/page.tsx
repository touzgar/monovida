"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import {
  User,
  Mail,
  Save,
  CheckCircle2,
  Lock,
  Eye,
  EyeOff,
  Camera,
} from "lucide-react";
import Image from "next/image";
import { useUploadThing } from "@/lib/uploadthing";

export default function UserProfilePage() {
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
  const [providers, setProviders] = useState<string[]>([]);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const { startUpload } = useUploadThing("avatarUploader", {
    onClientUploadComplete: async (res) => {
      const url = res[0]?.ufsUrl ?? res[0]?.url;
      if (url) {
        setAvatarUrl(url);
        await fetch("/api/account/profile", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: url }),
        });
        await update({ image: url });
      }
      setUploading(false);
    },
    onUploadError: () => setUploading(false),
  });

  useEffect(() => {
    if (session?.user?.name) setName(session.user.name);
    fetch("/api/account/profile")
      .then((r) => r.json())
      .then((d) => setProviders(d.providers ?? []))
      .catch(() => {});
  }, [session]);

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
        setPwdMsg({ type: "ok", text: "Mot de passe mis à jour !" });
        setCurrentPwd("");
        setNewPwd("");
      } else {
        setPwdMsg({ type: "err", text: data.error ?? "Erreur" });
      }
    } finally {
      setPwdSaving(false);
    }
  };

  const initials = (session?.user?.name ?? session?.user?.email ?? "U")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#1C1B18] dark:text-[#F0EDE8] tracking-tight">Mon profil</h1>
        <p className="text-sm text-[#8C8680] dark:text-[#6B6862] mt-0.5">Gérez vos informations personnelles</p>
      </div>

      {/* Profile card */}
      <div className="bg-white dark:bg-[#1C1B18] rounded-xl border border-[#E8E4DC] dark:border-[#2E2D2A] overflow-hidden">
        {/* Banner */}
        <div className="h-24 bg-gradient-to-r from-[#1C1B18] to-[#3A3830]" />

        <div className="px-5 pb-5">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-8 mb-5">
            <label className="relative group cursor-pointer">
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                disabled={uploading}
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  setUploading(true);
                  await startUpload([file]);
                  e.target.value = "";
                }}
              />
              {(avatarUrl ?? session?.user?.image) ? (
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-4 border-white dark:border-[#1C1B18] shadow-lg">
                  <Image src={avatarUrl ?? session!.user!.image!} alt="Avatar" fill className="object-cover" />
                </div>
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-[#C9A96E] border-4 border-white dark:border-[#1C1B18] shadow-lg flex items-center justify-center">
                  <span className="text-white text-xl font-bold">{initials}</span>
                </div>
              )}
              <div className="absolute inset-0 rounded-2xl bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                {uploading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Camera size={14} className="text-white" />
                )}
              </div>
            </label>
            <div className="pb-1">
              <p className="font-bold text-[#1C1B18] dark:text-[#F0EDE8] text-lg">{session?.user?.name ?? "Utilisateur"}</p>
              <p className="text-sm text-[#8C8680] dark:text-[#6B6862]">{session?.user?.email}</p>
              {providers.length > 0 && (
                <div className="flex gap-1 mt-1.5">
                  {providers.includes("google") && (
                    <span className="text-[9px] font-bold px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full border border-blue-100">
                      Google
                    </span>
                  )}
                  {providers.includes("credentials") || (!providers.includes("google") && !providers.includes("github")) ? null : null}
                </div>
              )}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#8C8680] dark:text-[#6B6862] uppercase tracking-wider mb-1.5">
                Nom complet
              </label>
              <div className="relative">
                <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8680]" />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 border border-[#E8E4DC] dark:border-[#2E2D2A] rounded-lg text-sm text-[#1C1B18] dark:text-[#F0EDE8] bg-white dark:bg-[#242320] focus:outline-none focus:border-[#C9A96E] transition-colors"
                  placeholder="Votre nom"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#8C8680] dark:text-[#6B6862] uppercase tracking-wider mb-1.5">
                Adresse email
              </label>
              <div className="relative">
                <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8680]" />
                <input
                  value={session?.user?.email ?? ""}
                  disabled
                  className="w-full pl-9 pr-4 py-2.5 border border-[#E8E4DC] dark:border-[#2E2D2A] rounded-lg text-sm text-[#8C8680] dark:text-[#6B6862] bg-[#F2F1EE] dark:bg-[#242320] cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end mt-4">
            <button
              onClick={saveProfile}
              disabled={saving || !name.trim()}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#1C1B18] text-white text-xs font-bold tracking-wider uppercase hover:bg-[#C9A96E] transition-colors rounded-lg disabled:opacity-50"
            >
              {saved ? <><CheckCircle2 size={13} className="text-green-400" /> Sauvegardé</> : <><Save size={13} /> {saving ? "…" : "Sauvegarder"}</>}
            </button>
          </div>
        </div>
      </div>

      {/* Password */}
      <div className="bg-white dark:bg-[#1C1B18] rounded-xl border border-[#E8E4DC] dark:border-[#2E2D2A] p-5">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-8 h-8 bg-[#F2F1EE] dark:bg-[#242320] rounded-lg flex items-center justify-center">
            <Lock size={14} className="text-[#1C1B18] dark:text-[#F0EDE8]" />
          </div>
          <div>
            <h3 className="font-bold text-[#1C1B18] dark:text-[#F0EDE8] text-sm">Changer de mot de passe</h3>
            <p className="text-xs text-[#8C8680] dark:text-[#6B6862]">Uniquement pour les comptes avec email/mot de passe</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#8C8680] dark:text-[#6B6862] uppercase tracking-wider mb-1.5">
              Mot de passe actuel
            </label>
            <div className="relative">
              <input
                type={showCurrent ? "text" : "password"}
                value={currentPwd}
                onChange={(e) => setCurrentPwd(e.target.value)}
                className="w-full px-3.5 py-2.5 pr-10 border border-[#E8E4DC] dark:border-[#2E2D2A] rounded-lg text-sm text-[#1C1B18] dark:text-[#F0EDE8] bg-white dark:bg-[#242320] focus:outline-none focus:border-[#C9A96E] transition-colors"
                placeholder="••••••••"
              />
              <button type="button" onClick={() => setShowCurrent(!showCurrent)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C8680] hover:text-[#1C1B18]">
                {showCurrent ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#8C8680] dark:text-[#6B6862] uppercase tracking-wider mb-1.5">
              Nouveau mot de passe
            </label>
            <div className="relative">
              <input
                type={showNew ? "text" : "password"}
                value={newPwd}
                onChange={(e) => setNewPwd(e.target.value)}
                className="w-full px-3.5 py-2.5 pr-10 border border-[#E8E4DC] dark:border-[#2E2D2A] rounded-lg text-sm text-[#1C1B18] dark:text-[#F0EDE8] bg-white dark:bg-[#242320] focus:outline-none focus:border-[#C9A96E] transition-colors"
                placeholder="Min. 8 caractères"
              />
              <button type="button" onClick={() => setShowNew(!showNew)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C8680] hover:text-[#1C1B18]">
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
            className="flex items-center gap-2 px-5 py-2.5 bg-[#1C1B18] text-white text-xs font-bold tracking-wider uppercase hover:bg-[#C9A96E] transition-colors rounded-lg disabled:opacity-50"
          >
            <Lock size={13} />
            {pwdSaving ? "Mise à jour…" : "Mettre à jour"}
          </button>
        </div>
      </div>
    </div>
  );
}
