"use client";

import { useCart } from "@/lib/cart-context";
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const FALLBACK =
  "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=200&h=250&fit=crop&q=80";

export default function CartDrawer() {
  const {
    items,
    count,
    total,
    isOpen,
    removeItem,
    updateQty,
    clearCart,
    closeCart,
  } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 h-full w-full max-w-sm bg-[#FAFAF7] dark:bg-[#111110] z-[60] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#E8E4DC] dark:border-[#2E2D2A] bg-white dark:bg-[#1C1B18]">
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} className="text-[#1C1B18] dark:text-[#F0EDE8]" />
                <h2 className="text-[#1C1B18] dark:text-[#F0EDE8] font-bold tracking-[0.15em] uppercase text-sm">
                  Panier
                </h2>
                {count > 0 && (
                  <span className="w-5 h-5 bg-[#C9A96E] text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none">
                    {count}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-xs text-[#8C8680] dark:text-[#6B6862] hover:text-red-500 transition-colors font-medium px-2 py-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md"
                  >
                    Vider
                  </button>
                )}
                <button
                  onClick={closeCart}
                  className="p-2 hover:bg-[#F2F1EE] dark:hover:bg-[#242320] rounded-lg transition-colors">
                  <X size={16} className="text-[#8C8680]" />
                </button>
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 py-20">
                  <div className="w-20 h-20 bg-[#E8E4DC] dark:bg-[#242320] rounded-full flex items-center justify-center">
                    <ShoppingBag size={28} className="text-[#8C8680] dark:text-[#6B6862]" />
                  </div>
                  <div className="text-center">
                    <p className="text-[#1C1B18] dark:text-[#F0EDE8] font-semibold text-sm mb-1">
                      Panier vide
                    </p>
                    <p className="text-[#8C8680] dark:text-[#6B6862] text-xs">
                      Ajoutez des produits pour commencer
                    </p>
                  </div>
                  <button
                    onClick={closeCart}
                    className="text-xs font-bold text-[#C9A96E] tracking-[0.2em] uppercase hover:underline mt-2"
                  >
                    Continuer les achats →
                  </button>
                </div>
              ) : (
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 30, transition: { duration: 0.2 } }}
                      className="flex gap-3 bg-white dark:bg-[#1C1B18] border border-[#E8E4DC] dark:border-[#2E2D2A] p-3 rounded-xl"
                    >
                      {/* Product image */}
                      <div className="relative w-[60px] h-[76px] shrink-0 bg-[#F2F1EE] dark:bg-[#242320] overflow-hidden rounded-lg">
                        <Image
                          src={item.image ?? FALLBACK}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-[9px] text-[#8C8680] dark:text-[#6B6862] uppercase tracking-[0.2em] font-medium">
                          {item.category}
                        </p>
                        <p className="text-[#1C1B18] dark:text-[#F0EDE8] font-semibold text-xs leading-tight mt-0.5 truncate">
                          {item.name}
                        </p>
                        {item.weight && (
                          <p className="text-[#8C8680] dark:text-[#6B6862] text-[10px] mt-0.5">
                            {item.weight}
                          </p>
                        )}
                        <div className="flex items-center justify-between mt-2">
                          {/* Qty controls */}
                          <div className="flex items-center border border-[#E8E4DC] dark:border-[#2E2D2A] rounded-lg overflow-hidden">
                            <button
                              onClick={() =>
                                updateQty(item.id, item.quantity - 1)
                              }
                              className="w-6 h-6 flex items-center justify-center hover:bg-[#F2F1EE] dark:hover:bg-[#242320] transition-colors"
                            >
                              <Minus size={9} className="text-[#1C1B18] dark:text-[#F0EDE8]" />
                            </button>
                            <span className="text-[11px] font-bold text-[#1C1B18] dark:text-[#F0EDE8] w-6 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQty(item.id, item.quantity + 1)
                              }
                              className="w-6 h-6 flex items-center justify-center hover:bg-[#F2F1EE] dark:hover:bg-[#242320] transition-colors"
                            >
                              <Plus size={9} className="text-[#1C1B18] dark:text-[#F0EDE8]" />
                            </button>
                          </div>
                          <span className="text-[#1C1B18] dark:text-[#F0EDE8] font-bold text-sm">
                            {(item.price * item.quantity).toLocaleString(
                              "fr-FR"
                            )}{" "}
                            €
                          </span>
                        </div>
                      </div>

                      {/* Delete */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-1 self-start hover:bg-red-50 rounded-md transition-colors group/del"
                      >
                        <Trash2
                          size={12}
                          className="text-[#C4C0B8] group-hover/del:text-red-500 transition-colors"
                        />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-5 py-5 border-t border-[#E8E4DC] dark:border-[#2E2D2A] bg-white dark:bg-[#1C1B18] space-y-3">
                <div className="flex items-center justify-between py-2">
                  <span className="text-[#8C8680] dark:text-[#6B6862] text-sm">Sous-total</span>
                  <span className="text-[#1C1B18] dark:text-[#F0EDE8] font-bold text-xl">
                    {total.toLocaleString("fr-FR")} €
                  </span>
                </div>
                <p className="text-[#8C8680] dark:text-[#6B6862] text-[10px] text-center">
                  Livraison et taxes calculées à la commande
                </p>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="flex items-center justify-center gap-2 w-full bg-[#1C1B18] text-white text-xs font-bold tracking-[0.25em] uppercase py-4 hover:bg-[#C9A96E] transition-colors duration-300 group"
                >
                  Commander
                  <ArrowRight
                    size={13}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
                <button
                  onClick={closeCart}
                  className="w-full text-center text-xs text-[#8C8680] dark:text-[#6B6862] hover:text-[#1C1B18] dark:hover:text-[#F0EDE8] font-medium transition-colors py-1"
                >
                  Continuer les achats
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
