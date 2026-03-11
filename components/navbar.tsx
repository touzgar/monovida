"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Search, Heart, ShoppingBag, Menu, X, User, LogOut, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = ["Boutique", "Collections", "À propos", "Journal"];

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-[#FAFAF7]/95 backdrop-blur-md shadow-sm border-b border-[#E8E4DC]"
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
                  key={item}
                  href={`#${item.toLowerCase().replace("à", "a").replace(" ", "-")}`}
                  className={cn(
                    "text-xs font-medium tracking-[0.2em] uppercase transition-colors duration-300 relative after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:transition-all after:duration-300 hover:after:w-full",
                    scrolled
                      ? "text-[#8C8680] hover:text-[#1C1B18] after:bg-[#1C1B18]"
                      : "text-white/70 hover:text-white after:bg-white"
                  )}
                >
                  {item}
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
                      ? "text-[#8C8680] hover:text-[#1C1B18] hover:bg-[#E8E4DC]"
                      : "text-white/70 hover:text-white hover:bg-white/10"
                  )}
                >
                  <Icon size={18} strokeWidth={1.5} />
                </button>
              ))}

              {/* Cart */}
              <button
                aria-label="Panier"
                className={cn(
                  "relative p-2.5 rounded-full transition-all duration-300",
                  scrolled
                    ? "text-[#8C8680] hover:text-[#1C1B18] hover:bg-[#E8E4DC]"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                )}
              >
                <ShoppingBag size={18} strokeWidth={1.5} />
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#C9A96E] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  0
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
                        ? "text-[#8C8680] hover:text-[#1C1B18] hover:bg-[#E8E4DC]"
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
                    <div className="absolute right-0 top-full mt-2 w-56 bg-white shadow-lg border border-[#E8E4DC] z-50">
                      <div className="px-4 py-3 border-b border-[#E8E4DC]">
                        <p className="text-[#1C1B18] text-sm font-semibold truncate">
                          {session.user?.name}
                        </p>
                        <p className="text-[#8C8680] text-xs truncate">
                          {session.user?.email}
                        </p>
                        <span className="inline-block mt-1 text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 bg-[#1C1B18] text-[#C9A96E]">
                          {session.user?.role}
                        </span>
                      </div>
                      <div className="py-1">
                        <Link
                          href="/account"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#6B6560] hover:bg-[#F2F1EE] hover:text-[#1C1B18] transition-colors"
                        >
                          <User size={14} />
                          Mon compte
                        </Link>
                        {session.user?.role === "ADMIN" && (
                          <Link
                            href="/admin"
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#C9A96E] hover:bg-[#F2F1EE] transition-colors"
                          >
                            <LayoutDashboard size={14} />
                            Administration
                          </Link>
                        )}
                        <button
                          onClick={() => {
                            setUserMenuOpen(false);
                            signOut({ callbackUrl: "/" });
                          }}
                          className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                        >
                          <LogOut size={14} />
                          Se déconnecter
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
                      ? "border-[#1C1B18] text-[#1C1B18] hover:bg-[#1C1B18] hover:text-white"
                      : "border-white/50 text-white hover:border-white hover:bg-white/10"
                  )}
                >
                  <User size={13} />
                  Connexion
                </Link>
              )}

              {/* Mobile Menu */}
              <button
                aria-label="Menu"
                onClick={() => setMenuOpen(!menuOpen)}
                className={cn(
                  "lg:hidden p-2.5 rounded-full transition-all duration-300",
                  scrolled
                    ? "text-[#8C8680] hover:text-[#1C1B18]"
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
            "absolute top-0 right-0 h-full w-72 bg-[#FAFAF7] shadow-2xl transition-transform duration-500 flex flex-col pt-20 px-8 pb-8",
            menuOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <nav className="flex flex-col gap-1">
            {navLinks.map((item, i) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="py-4 border-b border-[#E8E4DC] text-sm font-medium tracking-[0.2em] uppercase text-[#1C1B18] hover:text-[#C9A96E] transition-colors"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                {item}
              </Link>
            ))}
          </nav>

          <div className="mt-6">
            {session ? (
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="w-full flex items-center justify-center gap-2 border border-[#1C1B18] text-[#1C1B18] text-xs font-bold tracking-[0.2em] uppercase py-3 hover:bg-[#1C1B18] hover:text-white transition-all"
              >
                <LogOut size={14} />
                Déconnexion
              </button>
            ) : (
              <div className="flex flex-col gap-2">
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center border border-[#1C1B18] text-[#1C1B18] text-xs font-bold tracking-[0.2em] uppercase py-3 hover:bg-[#1C1B18] hover:text-white transition-all"
                >
                  Connexion
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center bg-[#C9A96E] text-white text-xs font-bold tracking-[0.2em] uppercase py-3 hover:bg-[#B8924A] transition-all"
                >
                  S&apos;inscrire
                </Link>
              </div>
            )}
          </div>

          <div className="mt-auto">
            <p className="text-xs text-[#8C8680] tracking-wider">
              © 2026 MONOVIDA
            </p>
          </div>
        </div>
      </div>
    </>
  );
}