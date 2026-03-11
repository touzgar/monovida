"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const stats = [
  { value: "2019", label: "Fondée" },
  { value: "12K+", label: "Clients" },
  { value: "50+", label: "Produits" },
  { value: "30+", label: "Pays" },
];

export default function Philosophy() {
  return (
    <section
      id="about"
      className="py-24 bg-[#FAFAF7] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Image with floating card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&h=1100&fit=crop&q=80"
                alt="MONOVIDA artisan jars"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B18]/30 to-transparent" />
            </div>
            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -right-6 lg:-right-12 bg-[#1C1B18] p-8 shadow-2xl"
            >
              <p className="text-[#C9A96E] text-xs tracking-[0.3em] uppercase mb-2">
                Depuis 2019
              </p>
              <p className="font-display text-4xl font-bold text-white leading-none">
                7 Ans
              </p>
              <p className="text-white/50 text-sm mt-1">d&apos;artisanat authentique</p>
            </motion.div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="pt-8 lg:pt-0"
          >
            <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase font-medium mb-5">
              Notre Philosophie
            </p>
            <h2 className="font-display text-5xl lg:text-6xl font-bold text-[#1C1B18] leading-tight mb-8">
              Une Vie.
              <br />
              <em className="italic text-[#8C8680]">Savourez</em>
              <br />
              l&apos;Essentiel.
            </h2>

            <div className="space-y-5 text-[#6B6560] leading-relaxed mb-10">
              <p>
                Chez MONOVIDA — <em>une vie</em> en espagnol — nous croyons
                que chaque repas mérite le meilleur. Chaque bocal est préparé
                à la main par des producteurs locaux sélectionnés pour leur
                passion de l’authenticité.
              </p>
              <p>
                Nous sourçons uniquement des ingrédients d&apos;exception — miel
                brut des montagnes, fruits bio locaux, cacao grand cru —
                parce que votre garde-manger désire la même qualité que vous
                offrez à ce qui compte vraiment.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {[
                { icon: "🌿", label: "Bio & Naturel", desc: "Ingrédients certifiés bio" },
                { icon: "🫙", label: "Bocal en Verre", desc: "Emballage 100% recyclable" },
                { icon: "♻️", label: "Éco-Responsable", desc: "Livraison carbone neutre" },
                { icon: "🤝", label: "Producteurs Locaux", desc: "Salaires équitables garantis" },
              ].map(({ icon, label, desc }) => (
                <div key={label} className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">{icon}</span>
                  <div>
                    <p className="font-semibold text-[#1C1B18] text-sm">{label}</p>
                    <p className="text-[#8C8680] text-xs mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-4 gap-4 pt-8 border-t border-[#E8E4DC]">
              {stats.map(({ value, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <p className="font-display text-2xl font-bold text-[#1C1B18]">
                    {value}
                  </p>
                  <p className="text-[10px] text-[#8C8680] tracking-[0.2em] uppercase mt-1">
                    {label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
