"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Bell,
  Globe,
  Palette,
  Trash2,
  Check,
  AlertTriangle,
} from "lucide-react";
import { signOut } from "next-auth/react";
import { useTheme } from "next-themes";
import { useI18n } from "@/lib/i18n";

export default function SettingsPage() {
  const { t, lang, setLang } = useI18n();
  const { theme, setTheme } = useTheme();
  const s = t.settings;

  const [emailNotif, setEmailNotif] = useState(true);
  const [orderNotif, setOrderNotif] = useState(true);
  const [promoNotif, setPromoNotif] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [saved, setSaved] = useState(false);
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);

  const saveSettings = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const themeOptions = [
    { value: "light", label: s.light },
    { value: "dark", label: s.dark },
    { value: "system", label: s.system },
  ] as const;

  const langOptions = [
    { value: "fr", label: s.french },
    { value: "en", label: s.english },
  ] as const;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#1C1B18] dark:text-[#F0EDE8] tracking-tight">{s.title}</h1>
        <p className="text-sm text-[#8C8680] dark:text-[#6B6862] mt-0.5">{s.subtitle}</p>
      </div>

      {/* Notifications */}
      <div className="bg-white dark:bg-[#1C1B18] rounded-xl border border-[#E8E4DC] dark:border-[#2E2D2A] p-5">
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-8 h-8 bg-[#C9A96E]/10 rounded-lg flex items-center justify-center">
            <Bell size={15} className="text-[#C9A96E]" />
          </div>
          <div>
            <h2 className="font-bold text-[#1C1B18] dark:text-[#F0EDE8] text-sm">{s.notifications}</h2>
            <p className="text-xs text-[#8C8680] dark:text-[#6B6862]">{s.notificationsDesc}</p>
          </div>
        </div>
        <div className="space-y-3">
          {[
            { label: s.emailNotif, desc: s.emailNotifDesc, value: emailNotif, setter: setEmailNotif },
            { label: s.orderNotif, desc: s.orderNotifDesc, value: orderNotif, setter: setOrderNotif },
            { label: s.promoNotif, desc: s.promoNotifDesc, value: promoNotif, setter: setPromoNotif },
          ].map(({ label, desc, value, setter }) => (
            <div key={label} className="flex items-center justify-between p-3 rounded-lg hover:bg-[#FAFAF7] dark:hover:bg-[#242320] transition-colors">
              <div>
                <p className="text-sm font-medium text-[#1C1B18] dark:text-[#F0EDE8]">{label}</p>
                <p className="text-xs text-[#8C8680] dark:text-[#6B6862]">{desc}</p>
              </div>
              <button
                onClick={() => setter(!value)}
                className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${value ? "bg-[#C9A96E]" : "bg-[#E8E4DC] dark:bg-[#2E2D2A]"}`}
              >
                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${value ? "translate-x-6" : "translate-x-1"}`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Language */}
      <div className="bg-white dark:bg-[#1C1B18] rounded-xl border border-[#E8E4DC] dark:border-[#2E2D2A] p-5">
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-8 h-8 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
            <Globe size={15} className="text-blue-500" />
          </div>
          <div>
            <h2 className="font-bold text-[#1C1B18] dark:text-[#F0EDE8] text-sm">{s.language}</h2>
            <p className="text-xs text-[#8C8680] dark:text-[#6B6862]">{s.languageDesc}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {langOptions.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setLang(value)}
              className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all ${
                lang === value
                  ? "border-[#C9A96E] bg-[#C9A96E]/5 dark:bg-[#C9A96E]/10"
                  : "border-[#E8E4DC] dark:border-[#2E2D2A] hover:border-[#C9A96E]/30"
              }`}
            >
              <p className="text-sm font-semibold text-[#1C1B18] dark:text-[#F0EDE8]">{label}</p>
              {lang === value && <Check size={14} className="text-[#C9A96E]" />}
            </button>
          ))}
        </div>
      </div>

      {/* Appearance */}
      <div className="bg-white dark:bg-[#1C1B18] rounded-xl border border-[#E8E4DC] dark:border-[#2E2D2A] p-5">
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-8 h-8 bg-purple-50 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
            <Palette size={15} className="text-purple-500" />
          </div>
          <div>
            <h2 className="font-bold text-[#1C1B18] dark:text-[#F0EDE8] text-sm">{s.appearance}</h2>
            <p className="text-xs text-[#8C8680] dark:text-[#6B6862]">{s.appearanceDesc}</p>
          </div>
        </div>
        {mounted && (
          <div className="grid grid-cols-3 gap-2">
            {themeOptions.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => setTheme(value)}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-lg border-2 transition-all ${
                  theme === value
                    ? "border-[#C9A96E] bg-[#C9A96E]/5 dark:bg-[#C9A96E]/10"
                    : "border-[#E8E4DC] dark:border-[#2E2D2A] hover:border-[#C9A96E]/30"
                }`}
              >
                <p className="text-sm font-semibold text-[#1C1B18] dark:text-[#F0EDE8]">{label}</p>
                {theme === value && <Check size={12} className="text-[#C9A96E]" />}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Save */}
      <div className="flex justify-end">
        <button
          onClick={saveSettings}
          className="flex items-center gap-2 px-6 py-2.5 bg-[#1C1B18] dark:bg-[#F0EDE8] text-white dark:text-[#1C1B18] text-xs font-bold tracking-wider uppercase hover:bg-[#C9A96E] dark:hover:bg-[#C9A96E] dark:hover:text-white transition-colors rounded-lg"
        >
          {saved ? (
            <><Check size={13} className="text-green-400" />{s.saved}</>
          ) : s.save}
        </button>
      </div>

      {/* Danger zone */}
      <div className="bg-white dark:bg-[#1C1B18] rounded-xl border border-red-200 dark:border-red-900/50 p-5">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-8 h-8 bg-red-50 dark:bg-red-900/20 rounded-lg flex items-center justify-center">
            <AlertTriangle size={15} className="text-red-500" />
          </div>
          <div>
            <h2 className="font-bold text-red-600 text-sm">{s.dangerZone}</h2>
            <p className="text-xs text-[#8C8680] dark:text-[#6B6862]">{s.dangerZoneDesc}</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 bg-red-50 dark:bg-red-900/10 rounded-lg border border-red-100 dark:border-red-900/30">
          <div>
            <p className="text-sm font-semibold text-[#1C1B18] dark:text-[#F0EDE8]">{s.deleteAccount}</p>
            <p className="text-xs text-[#8C8680] dark:text-[#6B6862]">{s.deleteDesc}</p>
          </div>
          {!deleteConfirm ? (
            <button
              onClick={() => setDeleteConfirm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#1C1B18] border border-red-200 dark:border-red-700 text-red-500 text-xs font-bold rounded-lg hover:bg-red-500 hover:text-white hover:border-red-500 transition-all shrink-0"
            >
              <Trash2 size={13} />{s.delete}
            </button>
          ) : (
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="px-4 py-2 bg-red-500 text-white text-xs font-bold rounded-lg hover:bg-red-600 transition-colors"
              >
                {s.confirm}
              </button>
              <button
                onClick={() => setDeleteConfirm(false)}
                className="px-4 py-2 bg-white dark:bg-[#242320] border border-[#E8E4DC] dark:border-[#2E2D2A] text-[#8C8680] dark:text-[#9B9894] text-xs font-bold rounded-lg hover:bg-[#F2F1EE] dark:hover:bg-[#2E2D2A] transition-colors"
              >
                {s.cancel}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}