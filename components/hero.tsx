"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#1C1B18] overflow-hidden flex items-center">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=1800&q=80"
          alt="MONOVIDA artisan jars"
          fill
          className="object-cover opacity-35"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1B18] via-[#1C1B18]/85 to-[#1C1B18]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B18] via-transparent to-transparent" />
      </div>

      {/* Grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 py-32">
        <div className="grid lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_480px] gap-16 items-center">
          {/* LEFT: Content */}
          <div>
            {/* Pill tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 border border-[#C9A96E]/40 px-4 py-2 mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E] animate-pulse" />
              <span className="text-[#C9A96E] text-xs tracking-[0.3em] uppercase font-medium">
                Nouvelle Collection Printemps 2026
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="font-display text-[clamp(4rem,10vw,9rem)] font-bold leading-[0.9] tracking-tight text-white mb-8"
            >
              PUR.
              <br />
              <em className="not-italic text-[#C9A96E]">BRUT.</em>
              <br />
              ARTISAN.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-white/55 text-lg leading-relaxed max-w-md mb-10 font-light"
            >
              Des bocaux en verre remplis de miel brut, confitures biologiques
              et pates artisanales —{" "}
              <span className="text-white/80">
                chaque pot raconte une histoire d&apos;authenticite.
              </span>
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4 mb-16"
            >
              <Button variant="gold" size="lg" className="group gap-3">
                Decouvrir la boutique
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </Button>
              <Button variant="light-outline" size="lg">
                Nos collections
              </Button>
            </motion.div>

            {/* Trust bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex items-center gap-2 mb-10"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C9A96E]/60 to-[#8C8680]/60 border-2 border-[#1C1B18] overflow-hidden"
                  >
                    <Image
                      src={`https://i.pravatar.cc/40?img=${i + 20}`}
                      alt="Client"
                      width={32}
                      height={32}
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1 ml-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={12} className="fill-[#C9A96E] text-[#C9A96E]" />
                ))}
              </div>
              <span className="text-white/50 text-sm ml-1">
                12 000+ clients satisfaits
              </span>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.75 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10 max-w-sm"
            >
              {[
                { value: "100%", label: "Naturel" },
                { value: "50+", label: "Produits" },
                { value: "30+", label: "Pays" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="text-2xl font-bold text-white">{value}</p>
                  <p className="text-xs text-white/40 tracking-[0.15em] uppercase mt-0.5">
                    {label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Image mosaic */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hidden lg:grid grid-cols-2 gap-3 h-[580px]"
          >
            <div className="relative overflow-hidden row-span-2">
              <Image
                src="https://images.unsplash.com/photo-1528359272543-b06f9e9db97b?w=500&h=720&fit=crop&q=80"
                alt="Honey jar"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-white/60 text-[10px] tracking-[0.2em] uppercase">Miel Sauvage</p>
                <p className="text-white font-semibold text-sm">Bocal 500g - 18 EUR</p>
              </div>
            </div>
            <div className="relative overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500&h=360&fit=crop&q=80"
                alt="Jam jar"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=360&fit=crop&q=80"
                alt="Artisan products"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-3">
                  <p className="text-white text-xs tracking-wider uppercase">Nouveaute</p>
                  <p className="text-white font-semibold text-sm mt-0.5">
                    Confiture Framboises &amp; Rose
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase">Defiler</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent" />
      </motion.div>
    </section>
  );
}
