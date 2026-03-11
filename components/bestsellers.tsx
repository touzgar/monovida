"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useRef, useState, useEffect } from "react";
import { useCart } from "@/lib/cart-context";

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  badge?: string | null;
  image?: string | null;
}

const FALLBACK = "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&h=520&fit=crop&q=80";

export default function Bestsellers() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/products?badge=best-seller&limit=8");
        const data = await res.json();
        if (active) setProducts(Array.isArray(data) ? data : []);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === "right" ? 320 : -320, behavior: "smooth" });
    }
  };

  return (
    <section className="py-24 bg-[#1C1B18] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase font-medium mb-2">Favoris de la Communauté</p>
            <h2 className="font-display text-5xl lg:text-6xl font-bold text-white leading-none">Meilleures Ventes</h2>
          </div>
          <div className="flex items-center gap-3">
            {(["left", "right"] as const).map((dir, i) => (
              <button key={dir} onClick={() => scroll(dir)} className="w-11 h-11 border border-white/20 text-white/60 hover:border-[#C9A96E] hover:text-[#C9A96E] flex items-center justify-center transition-all duration-300 text-lg">
                {i === 0 ? "←" : "→"}
              </button>
            ))}
            <button className="hidden sm:flex items-center gap-2 text-white/40 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors group">
              Tout voir <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>

        <div ref={scrollRef} className="flex gap-5 overflow-x-auto pb-4 scrollbar-none" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
          {loading
            ? Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex-shrink-0 w-[260px] animate-pulse">
                  <div className="bg-[#2A2925] rounded mb-3" style={{ aspectRatio: "3/4" }} />
                  <div className="space-y-1.5">
                    <div className="h-2 w-1/2 bg-[#2A2925] rounded" />
                    <div className="h-3 w-3/4 bg-[#2A2925] rounded" />
                    <div className="h-3 w-1/4 bg-[#2A2925] rounded" />
                  </div>
                </div>
              ))
            : products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group flex-shrink-0 w-[260px]"
                >
                  <div className="relative overflow-hidden bg-[#2A2925] mb-3" style={{ aspectRatio: "3/4" }}>
                    <Image src={product.image ?? FALLBACK} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
                    {product.badge && (
                      <div className="absolute top-3 left-3">
                        <Badge variant="gold">Best Seller</Badge>
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 p-3 bg-white/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 translate-y-full group-hover:translate-y-0 transition-all duration-400">
                      <button
                        onClick={() => addItem({ id: product.id, name: product.name, price: product.price, image: product.image, category: product.category })}
                        className="w-full flex items-center justify-center gap-2 text-white text-xs font-semibold tracking-[0.2em] uppercase py-1.5 hover:text-[#C9A96E] transition-colors"
                      >
                        <ShoppingBag size={13} />
                        Ajouter
                      </button>
                    </div>
                  </div>
                  <p className="text-[#8C8680] text-[10px] tracking-[0.2em] uppercase mb-1">{product.category}</p>
                  <h3 className="text-white text-sm font-medium group-hover:text-[#C9A96E] transition-colors duration-200">{product.name}</h3>
                  <p className="text-[#C9A96E] font-semibold mt-1">{product.price.toLocaleString("fr-FR")} €</p>
                </motion.div>
              ))}
        </div>
      </div>
    </section>
  );
}
