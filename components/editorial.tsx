"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    id: 1,
    label: "Miel & Nectars",
    sub: "Pur & Brut",
    image:
      "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=900&h=1200&fit=crop&q=80",
    span: "col-span-1 row-span-2",
    aspectRatio: "aspect-[3/4]",
  },
  {
    id: 2,
    label: "Confitures & Gelées",
    sub: "Petites Batches",
    image:
      "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=900&h=600&fit=crop&q=80",
    span: "col-span-1 row-span-1",
    aspectRatio: "aspect-[4/3]",
  },
  {
    id: 3,
    label: "Pâtes & Huiles",
    sub: "Le Goût Premium",
    image:
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=900&h=600&fit=crop&q=80",
    span: "col-span-1 row-span-1",
    aspectRatio: "aspect-[4/3]",
  },
];

export default function Editorial() {
  return (
    <section id="collections" className="py-24 bg-[#F2F1EE]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase font-medium mb-3">
            Sélectionné pour vous
          </p>
          <h2 className="font-display text-5xl lg:text-6xl font-bold text-[#1C1B18] leading-none">
            Par Catégorie
          </h2>
        </motion.div>

        {/* Mosaic Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Large left card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="group relative overflow-hidden cursor-pointer"
            style={{ aspectRatio: "3/4" }}
          >
            <Image
              src={categories[0].image}
              alt={categories[0].label}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B18]/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-white/60 text-xs tracking-[0.3em] uppercase mb-1">
                    {categories[0].sub}
                  </p>
                  <h3 className="font-display text-4xl font-bold text-white">
                    {categories[0].label}
                  </h3>
                </div>
                <div className="w-10 h-10 bg-[#C9A96E] flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <ArrowRight size={18} className="text-white" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column: two stacked cards */}
          <div className="flex flex-col gap-4">
            {categories.slice(1).map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden cursor-pointer flex-1"
                style={{ minHeight: "220px" }}
              >
                <Image
                  src={cat.image}
                  alt={cat.label}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#1C1B18]/60 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-end p-8">
                  <div className="flex items-end justify-between w-full">
                    <div>
                      <p className="text-white/60 text-xs tracking-[0.3em] uppercase mb-1">
                        {cat.sub}
                      </p>
                      <h3 className="font-display text-3xl font-bold text-white">
                        {cat.label}
                      </h3>
                    </div>
                    <div className="w-10 h-10 bg-[#C9A96E] flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      <ArrowRight size={18} className="text-white" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
