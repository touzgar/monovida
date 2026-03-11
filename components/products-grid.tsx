"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Heart, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useCart } from "@/lib/cart-context";
import { useI18n } from "@/lib/i18n";

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  badge?: string | null;
  image?: string | null;
  weight?: string | null;
  stock: number;
}

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=500&h=650&fit=crop&q=80";

const BADGE_LABEL: Record<string, string> = {
  new: "Nouveau",
  sale: "Promo",
  "best-seller": "Best Seller",
};

function ProductCard({ product, index }: { product: Product; index: number }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);
  const src = product.image ?? FALLBACK_IMAGE;
  const { addItem } = useCart();
  const { t } = useI18n();

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      weight: product.weight,
      category: product.category,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="group"
    >
      <div
        className="relative overflow-hidden bg-[#F2F1EE] dark:bg-[#1C1B18] mb-4"
        style={{ aspectRatio: "5/6.5" }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <Image src={src} alt={product.name} fill className={`object-cover transition-all duration-700 ${hovered ? "scale-105" : "scale-100"}`} />

        {product.badge && (
          <div className="absolute top-3 left-3">
            <Badge variant={product.badge as "new" | "sale"}>{BADGE_LABEL[product.badge] ?? product.badge}</Badge>
          </div>
        )}

        <button
          onClick={() => setWishlisted(!wishlisted)}
          className={`absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-white/90 dark:bg-[#242320]/90 backdrop-blur-sm transition-all duration-300 ${hovered ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}`}
        >
          <Heart size={16} className={`transition-colors duration-200 ${wishlisted ? "fill-red-500 text-red-500" : "text-[#1C1B18]"}`} />
        </button>

        <div className={`absolute bottom-0 left-0 right-0 p-3 bg-[#1C1B18] transition-all duration-400 ${hovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`}>
          <button onClick={handleAddToCart} className={`w-full flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase py-2 transition-colors ${added ? "text-[#C9A96E]" : "text-white hover:text-[#C9A96E]"}`}>
            <ShoppingBag size={14} />
            {added ? t.products.added : t.products.addToCart}
          </button>
        </div>
      </div>

      <div className="space-y-1">
        <p className="text-[10px] text-[#8C8680] dark:text-[#6B6862] tracking-[0.2em] uppercase">{product.category}</p>
        <h3 className="text-[#1C1B18] dark:text-[#F0EDE8] font-medium text-sm group-hover:text-[#C9A96E] transition-colors duration-200">{product.name}</h3>
        <div className="flex items-center gap-2">
          <span className="text-[#1C1B18] dark:text-[#F0EDE8] font-semibold">{product.price.toLocaleString("fr-FR")} €</span>
          {product.weight && <span className="text-[#8C8680] dark:text-[#6B6862] text-xs">· {product.weight}</span>}
        </div>
      </div>
    </motion.div>
  );
}

function Skeleton() {
  return (
    <div className="animate-pulse">
      <div className="bg-[#E8E4DC] dark:bg-[#242320] rounded mb-4" style={{ aspectRatio: "5/6.5" }} />
      <div className="space-y-2">
        <div className="h-2 w-1/3 bg-[#E8E4DC] dark:bg-[#242320] rounded" />
        <div className="h-3 w-2/3 bg-[#E8E4DC] dark:bg-[#242320] rounded" />
        <div className="h-3 w-1/4 bg-[#E8E4DC] dark:bg-[#242320] rounded" />
      </div>
    </div>
  );
}

export default function ProductsGrid() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { t } = useI18n();

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/products?limit=3");
        const data = await res.json();
        if (active) setProducts(data);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  return (
    <section id="shop" className="py-24 bg-[#FAFAF7] dark:bg-[#111110]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14"
        >
          <div>
            <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase font-medium mb-2">{t.products.collection}</p>
            <h2 className="font-display text-5xl lg:text-6xl font-bold text-[#1C1B18] dark:text-[#F0EDE8] leading-none">{t.products.heading}</h2>
          </div>
          <Button variant="ghost" className="group gap-2 text-[#8C8680] dark:text-[#6B6862] hover:text-[#1C1B18] dark:hover:text-[#F0EDE8] self-start sm:self-auto">
            {t.products.viewAll}
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} />)
            : products.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
        </div>
      </div>
    </section>
  );
}
