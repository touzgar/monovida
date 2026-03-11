"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Search, Heart, ShoppingBag, Menu, X, User, LogOut, LayoutDashboard, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/cart-context";
import { useI18n } from "@/lib/i18n";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const { data: session } = useSession();
  const { count, openCart } = useCart();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { lang, setLang, t } = useI18n();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: t.nav.shop, href: "#boutique" },
    { label: t.nav.collections, href: "#collections" },
    { label: t.nav.about, href: "#apropos" },
    { label: t.nav.journal, href: "#journal" },
  ];

  const isDark = resolvedTheme === "dark";

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-[#FAFAF7]/95 dark:bg-[#111110]/95 backdrop-blur-md shadow-sm border-b border-[#E8E4DC] dark:border-[#2E2D2A]"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-18 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <span
                className={cn(
                  "text-base lg:text-lg font-bold tracking-[0.35em] uppercase transition-colors duration-300",
                  scrolled ? "text-[#1C1B18]" : "text-white"
                )}
              >
                MONOVIDA
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "text-xs font-medium tracking-[0.2em] uppercase transition-colors duration-300 relative after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:transition-all after:duration-300 hover:after:w-full",
                    scrolled
                      ? "text-[#8C8680] hover:text-[#1C1B18] dark:text-[#6B6862] dark:hover:text-[#F0EDE8] after:bg-[#1C1B18] dark:after:bg-[#F0EDE8]"
                      : "text-white/70 hover:text-white after:bg-white"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Action Icons */}
            <div className="flex items-center gap-1">
              {[
                { Icon: Search, label: "Recherche" },
                { Icon: Heart, label: "Favoris" },
              ].map(({ Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className={cn(
                    "p-2.5 rounded-full transition-all duration-300",
                    scrolled
                      ? "text-[#8C8680] hover:text-[#1C1B18] hover:bg-[#E8E4DC] dark:text-[#6B6862] dark:hover:text-[#F0EDE8] dark:hover:bg-[#2E2D2A]"
                      : "text-white/70 hover:text-white hover:bg-white/10"
                  )}
                >
                  <Icon size={18} strokeWidth={1.5} />
                </button>
              ))}

              {/* Language Toggle */}
              <button
                aria-label="Toggle language"
                onClick={() => setLang(lang === "fr" ? "en" : "fr")}
                className={cn(
                  "hidden lg:flex items-center px-2 py-1.5 text-[10px] font-bold tracking-widest rounded transition-all duration-300",
                  scrolled
                    ? "text-[#8C8680] hover:text-[#1C1B18] hover:bg-[#E8E4DC] dark:text-[#6B6862] dark:hover:text-[#F0EDE8] dark:hover:bg-[#2E2D2A]"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                )}
              >
                {lang === "fr" ? "EN" : "FR"}
              </button>

              {/* Theme Toggle */}
              {mounted && (
                <button
                  aria-label="Toggle theme"
                  onClick={() => setTheme(isDark ? "light" : "dark")}
                  className={cn(
                    "p-2.5 rounded-full transition-all duration-300",
                    scrolled
                      ? "text-[#8C8680] hover:text-[#1C1B18] hover:bg-[#E8E4DC] dark:text-[#6B6862] dark:hover:text-[#F0EDE8] dark:hover:bg-[#2E2D2A]"
                      : "text-white/70 hover:text-white hover:bg-white/10"
                  )}
                >
                  {isDark ? <Sun size={17} strokeWidth={1.5} /> : <Moon size={17} strokeWidth={1.5} />}
                </button>
              )}

              {/* Cart */}
              <button
                aria-label="Panier"
                onClick={openCart}
                className={cn(
                  "relative p-2.5 rounded-full transition-all duration-300",
                  scrolled
                    ? "text-[#8C8680] hover:text-[#1C1B18] hover:bg-[#E8E4DC] dark:text-[#6B6862] dark:hover:text-[#F0EDE8] dark:hover:bg-[#2E2D2A]"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                )}
              >
                <ShoppingBag size={18} strokeWidth={1.5} />
                <span className={cn(
                  "absolute top-1 right-1 w-4 h-4 text-white text-[9px] font-bold rounded-full flex items-center justify-center transition-all duration-300",
                  count > 0 ? "bg-[#C9A96E] scale-100" : "bg-[#C9A96E]/60 scale-90"
                )}>
                  {count}
                </span>
              </button>

              {/* User menu */}
              {session ? (
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className={cn(
                      "flex items-center gap-2 p-2 rounded-full transition-all duration-300",
                      scrolled
                        ? "text-[#8C8680] hover:text-[#1C1B18] hover:bg-[#E8E4DC] dark:text-[#6B6862] dark:hover:text-[#F0EDE8] dark:hover:bg-[#2E2D2A]"
                        : "text-white/70 hover:text-white hover:bg-white/10"
                    )}
                  >
                    {session.user?.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={session.user.image}
                        alt={session.user.name ?? "User"}
                        className="w-7 h-7 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-[#C9A96E] flex items-center justify-center">
                        <span className="text-white text-[10px] font-bold">
                          {session.user?.name?.[0]?.toUpperCase() ?? "U"}
                        </span>
                      </div>
                    )}
                  </button>

                  {userMenuOpen && (
                    <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-[#1C1B18] shadow-lg border border-[#E8E4DC] dark:border-[#2E2D2A] z-50">
                      <div className="px-4 py-3 border-b border-[#E8E4DC] dark:border-[#2E2D2A]">
                        <p className="text-[#1C1B18] dark:text-[#F0EDE8] text-sm font-semibold truncate">
                          {session.user?.name}
                        </p>
                        <p className="text-[#8C8680] dark:text-[#6B6862] text-xs truncate">
                          {session.user?.email}
                        </p>
                        <span className="inline-block mt-1 text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 bg-[#1C1B18] dark:bg-[#F0EDE8] text-[#C9A96E] dark:text-[#1C1B18]">
                          {session.user?.role}
                        </span>
                      </div>
                      <div className="py-1">
                        <Link
                          href="/account"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#6B6560] dark:text-[#9B9894] hover:bg-[#F2F1EE] dark:hover:bg-[#242320] hover:text-[#1C1B18] dark:hover:text-[#F0EDE8] transition-colors"
                        >
                          <User size={14} />
                          {t.nav.account}
                        </Link>
                        <button
                          onClick={() => { setUserMenuOpen(false); openCart(); }}
                          className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#6B6560] dark:text-[#9B9894] hover:bg-[#F2F1EE] dark:hover:bg-[#242320] hover:text-[#1C1B18] dark:hover:text-[#F0EDE8] transition-colors"
                        >
                          <ShoppingBag size={14} />
                          {t.nav.cart} {count > 0 && <span className="ml-auto w-4 h-4 bg-[#C9A96E] text-white text-[9px] font-bold rounded-full flex items-center justify-center">{count}</span>}
                        </button>
                        {session.user?.role === "ADMIN" && (
                          <Link
                            href="/admin"
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#C9A96E] hover:bg-[#F2F1EE] dark:hover:bg-[#242320] transition-colors"
                          >
                            <LayoutDashboard size={14} />
                            {t.nav.admin}
                          </Link>
                        )}
                        <button
                          onClick={() => {
                            setUserMenuOpen(false);
                            signOut({ callbackUrl: "/" });
                          }}
                          className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        >
                          <LogOut size={14} />
                          {t.nav.logout}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/login"
                  className={cn(
                    "hidden lg:flex items-center gap-1.5 text-xs font-semibold tracking-[0.15em] uppercase px-4 py-2 transition-all duration-300 border",
                    scrolled
                      ? "border-[#1C1B18] text-[#1C1B18] hover:bg-[#1C1B18] hover:text-white dark:border-[#F0EDE8] dark:text-[#F0EDE8] dark:hover:bg-[#F0EDE8] dark:hover:text-[#1C1B18]"
                      : "border-white/50 text-white hover:border-white hover:bg-white/10"
                  )}
                >
                  <User size={13} />
                  {t.nav.login}
                </Link>
              )}

              {/* Mobile Menu */}
              <button
                aria-label="Menu"
                onClick={() => setMenuOpen(!menuOpen)}
                className={cn(
                  "lg:hidden p-2.5 rounded-full transition-all duration-300",
                  scrolled
                    ? "text-[#8C8680] hover:text-[#1C1B18] dark:text-[#6B6862] dark:hover:text-[#F0EDE8]"
                    : "text-white/70 hover:text-white"
                )}
              >
                {menuOpen ? (
                  <X size={18} strokeWidth={1.5} />
                ) : (
                  <Menu size={18} strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Click-outside overlay for user menu */}
      {userMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setUserMenuOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden transition-all duration-500",
          menuOpen ? "visible" : "invisible"
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-black/50 transition-opacity duration-500",
            menuOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={cn(
            "absolute top-0 right-0 h-full w-72 bg-[#FAFAF7] dark:bg-[#111110] shadow-2xl transition-transform duration-500 flex flex-col pt-20 px-8 pb-8",
            menuOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <nav className="flex flex-col gap-1">
            {navLinks.map((item, i) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-4 border-b border-[#E8E4DC] dark:border-[#2E2D2A] text-sm font-medium tracking-[0.2em] uppercase text-[#1C1B18] dark:text-[#F0EDE8] hover:text-[#C9A96E] transition-colors"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile lang + theme */}
          <div className="flex items-center gap-3 mt-5 pb-5 border-b border-[#E8E4DC] dark:border-[#2E2D2A]">
            <button
              onClick={() => setLang(lang === "fr" ? "en" : "fr")}
              className="flex-1 py-2 border border-[#E8E4DC] dark:border-[#2E2D2A] text-xs font-bold tracking-widest uppercase text-[#8C8680] dark:text-[#6B6862] hover:text-[#1C1B18] dark:hover:text-[#F0EDE8] transition-colors"
            >
              {lang === "fr" ? "🇬🇧 EN" : "🇫🇷 FR"}
            </button>
            {mounted && (
              <button
                onClick={() => setTheme(isDark ? "light" : "dark")}
                className="flex-1 py-2 border border-[#E8E4DC] dark:border-[#2E2D2A] text-xs font-bold tracking-widest uppercase text-[#8C8680] dark:text-[#6B6862] hover:text-[#1C1B18] dark:hover:text-[#F0EDE8] transition-colors flex items-center justify-center gap-2"
              >
                {isDark ? <Sun size={13} /> : <Moon size={13} />}
                {isDark ? (lang === "fr" ? "Clair" : "Light") : (lang === "fr" ? "Sombre" : "Dark")}
              </button>
            )}
          </div>

          <div className="mt-6">
            {session ? (
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="w-full flex items-center justify-center gap-2 border border-[#1C1B18] dark:border-[#F0EDE8] text-[#1C1B18] dark:text-[#F0EDE8] text-xs font-bold tracking-[0.2em] uppercase py-3 hover:bg-[#1C1B18] hover:text-white dark:hover:bg-[#F0EDE8] dark:hover:text-[#1C1B18] transition-all"
              >
                <LogOut size={14} />
                {t.nav.logout}
              </button>
            ) : (
              <div className="flex flex-col gap-2">
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center border border-[#1C1B18] dark:border-[#F0EDE8] text-[#1C1B18] dark:text-[#F0EDE8] text-xs font-bold tracking-[0.2em] uppercase py-3 hover:bg-[#1C1B18] hover:text-white dark:hover:bg-[#F0EDE8] dark:hover:text-[#1C1B18] transition-all"
                >
                  {t.nav.login}
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center bg-[#C9A96E] text-white text-xs font-bold tracking-[0.2em] uppercase py-3 hover:bg-[#B8924A] transition-all"
                >
                  {t.nav.register}
                </Link>
              </div>
            )}
          </div>

          <div className="mt-auto">
            <p className="text-xs text-[#8C8680] dark:text-[#6B6862] tracking-wider">
              © 2026 MONOVIDA
            </p>
          </div>
        </div>
      </div>
    </>
  );
}