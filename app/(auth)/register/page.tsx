"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, Loader2, Check } from "lucide-react";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

const passwordRules = [
  { label: "Au moins 8 caractères", test: (p: string) => p.length >= 8 },
  { label: "Une lettre majuscule", test: (p: string) => /[A-Z]/.test(p) },
  { label: "Un chiffre", test: (p: string) => /[0-9]/.test(p) },
];

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [focusPassword, setFocusPassword] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirm) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    if (!passwordRules.every((r) => r.test(password))) {
      setError("Le mot de passe ne remplit pas les critères requis.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Une erreur est survenue.");
        return;
      }

      // Auto sign-in after registration
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.ok) {
        router.push("/");
        router.refresh();
      } else {
        router.push("/login?registered=true");
      }
    } catch {
      setError("Impossible de créer le compte. Réessayez.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    await signIn("google", { callbackUrl: "/" });
  };

  return (
    <div className="min-h-screen flex">
      {/* ── Left panel: brand visual ─────────────────────────────── */}
      <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden bg-[#1C1B18]">
        <Image
          src="https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=1400&h=1800&fit=crop&q=80"
          alt="MONOVIDA artisan products"
          fill
          className="object-cover opacity-45"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1B18]/50 via-[#1C1B18]/30 to-[#1C1B18]/80" />

        <div className="relative z-10 flex flex-col justify-between p-14 w-full">
          <Link href="/">
            <span className="text-white font-bold text-base tracking-[0.4em] uppercase">
              MONOVIDA
            </span>
          </Link>

          <div>
            <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase font-medium mb-4">
              Rejoignez la famille
            </p>
            <h2 className="font-display text-5xl xl:text-6xl font-bold text-white leading-tight mb-5">
              Une vie.
              <br />
              <em className="italic text-[#C9A96E]">Savourez</em>
              <br />
              l&apos;essentiel.
            </h2>
            <p className="text-white/50 text-base leading-relaxed max-w-sm">
              Créez votre compte MONOVIDA et profitez d&apos;un accès exclusif
              aux nouvelles collections, aux offres spéciales et à des recettes
              artisanales.
            </p>

            {/* Benefits */}
            <div className="flex flex-col gap-3 mt-8">
              {[
                "Accès anticipé aux nouvelles collections",
                "Offres exclusives membres",
                "Suivi de commandes en temps réel",
                "Recettes artisanales offertes",
              ].map((b) => (
                <div key={b} className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-[#C9A96E]/20 border border-[#C9A96E]/40 flex items-center justify-center flex-shrink-0">
                    <Check size={10} className="text-[#C9A96E]" />
                  </div>
                  <span className="text-white/60 text-sm">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Right panel: form ──────────────────────────────────────── */}
      <div className="w-full lg:w-[45%] flex items-center justify-center bg-[#FAFAF7] px-8 sm:px-14 py-16 overflow-y-auto">
        <div className="w-full max-w-[400px]">
          {/* Mobile logo */}
          <Link href="/" className="lg:hidden block mb-10">
            <span className="text-[#1C1B18] font-bold text-sm tracking-[0.4em] uppercase">
              MONOVIDA
            </span>
          </Link>

          <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase font-medium mb-2">
            Créer un compte
          </p>
          <h1 className="font-display text-4xl font-bold text-[#1C1B18] mb-1">
            Bienvenue.
          </h1>
          <p className="text-[#8C8680] text-sm mb-8">
            Déjà membre ?{" "}
            <Link
              href="/login"
              className="text-[#C9A96E] hover:underline font-medium"
            >
              Se connecter
            </Link>
          </p>

          {/* Error banner */}
          {error && (
            <div className="mb-5 px-4 py-3 bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          {/* Google OAuth */}
          <button
            onClick={handleGoogle}
            disabled={googleLoading}
            className="w-full flex items-center justify-center gap-3 border border-[#E8E4DC] bg-white text-[#1C1B18] text-sm font-medium py-3.5 px-6 hover:border-[#C9A96E] hover:bg-[#FAFAF7] transition-all duration-200 disabled:opacity-60 mb-5"
          >
            {googleLoading ? (
              <Loader2 size={18} className="animate-spin text-[#8C8680]" />
            ) : (
              <GoogleIcon />
            )}
            S&apos;inscrire avec Google
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-[#E8E4DC]" />
            <span className="text-[#8C8680] text-xs tracking-wider uppercase">
              ou
            </span>
            <div className="flex-1 h-px bg-[#E8E4DC]" />
          </div>

          {/* Registration form */}
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] tracking-wider uppercase mb-2">
                Nom complet
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jean Dupont"
                required
                autoComplete="name"
                className="w-full border border-[#E8E4DC] bg-white text-[#1C1B18] placeholder-[#C4BFB8] text-sm px-4 py-3.5 outline-none focus:border-[#C9A96E] transition-colors duration-200"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] tracking-wider uppercase mb-2">
                Adresse e-mail
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vous@exemple.com"
                required
                autoComplete="email"
                className="w-full border border-[#E8E4DC] bg-white text-[#1C1B18] placeholder-[#C4BFB8] text-sm px-4 py-3.5 outline-none focus:border-[#C9A96E] transition-colors duration-200"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] tracking-wider uppercase mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusPassword(true)}
                  onBlur={() => setFocusPassword(false)}
                  placeholder="••••••••"
                  required
                  autoComplete="new-password"
                  className="w-full border border-[#E8E4DC] bg-white text-[#1C1B18] placeholder-[#C4BFB8] text-sm px-4 py-3.5 pr-12 outline-none focus:border-[#C9A96E] transition-colors duration-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8680] hover:text-[#1C1B18] transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {/* Password strength indicators */}
              {(focusPassword || password) && (
                <div className="mt-2.5 space-y-1.5">
                  {passwordRules.map((rule) => (
                    <div
                      key={rule.label}
                      className={`flex items-center gap-2 text-xs transition-colors duration-200 ${
                        rule.test(password)
                          ? "text-emerald-600"
                          : "text-[#8C8680]"
                      }`}
                    >
                      <div
                        className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                          rule.test(password)
                            ? "bg-emerald-500 border-emerald-500"
                            : "border-[#C4BFB8]"
                        }`}
                      >
                        {rule.test(password) && (
                          <Check size={8} className="text-white" />
                        )}
                      </div>
                      {rule.label}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] tracking-wider uppercase mb-2">
                Confirmer le mot de passe
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? "text" : "password"}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="••••••••"
                  required
                  autoComplete="new-password"
                  className={`w-full border bg-white text-[#1C1B18] placeholder-[#C4BFB8] text-sm px-4 py-3.5 pr-12 outline-none focus:border-[#C9A96E] transition-colors duration-200 ${
                    confirm && confirm !== password
                      ? "border-red-300"
                      : "border-[#E8E4DC]"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8680] hover:text-[#1C1B18] transition-colors"
                >
                  {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {confirm && confirm !== password && (
                <p className="text-xs text-red-500 mt-1.5">
                  Les mots de passe ne correspondent pas.
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1C1B18] text-[#FAFAF7] text-xs font-bold tracking-[0.25em] uppercase py-4 hover:bg-[#C9A96E] transition-colors duration-300 disabled:opacity-60 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Création…
                </>
              ) : (
                "Créer mon compte"
              )}
            </button>
          </form>

          <p className="text-center text-[#8C8680] text-xs mt-8 leading-relaxed">
            En vous inscrivant, vous acceptez nos{" "}
            <Link href="#" className="hover:text-[#C9A96E] transition-colors">
              CGU
            </Link>{" "}
            et notre{" "}
            <Link href="#" className="hover:text-[#C9A96E] transition-colors">
              Politique de confidentialité
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
