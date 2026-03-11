"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="relative py-28 bg-[#1C1B18] overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-[#C9A96E]/5 -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[#C9A96E]/5 translate-x-1/2 translate-y-1/2 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase font-medium mb-5">
            Rejoignez la Famille
          </p>
          <h2 className="font-display text-5xl lg:text-7xl font-bold text-white leading-tight mb-5">
            Restez
            <br />
            <em className="italic text-[#C9A96E]">Informé</em>
          </h2>
          <p className="text-white/50 text-base leading-relaxed max-w-md mx-auto mb-12">
            Accédez en avant-première aux nouvelles collections, offres exclusives
            et recettes inspirées — directement dans votre boîte mail.
          </p>

          {/* Form */}
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto">
              <div
                className={`flex-1 relative border transition-all duration-300 ${
                  focused ? "border-[#C9A96E]" : "border-white/20"
                }`}
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  placeholder="votre@email.com"
                  required
                  className="w-full bg-transparent text-white placeholder-white/30 text-sm px-6 py-4 outline-none"
                />
              </div>
              <button
                type="submit"
                className="group flex items-center justify-center gap-2 bg-[#C9A96E] hover:bg-[#B8924A] text-white text-xs font-bold tracking-[0.25em] uppercase px-8 py-4 transition-all duration-300 whitespace-nowrap"
              >
                S’abonner
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-4"
            >
              <CheckCircle size={40} className="text-[#C9A96E]" />
              <p className="text-white text-lg font-medium">
                Bienvenue dans la famille !
              </p>
              <p className="text-white/40 text-sm">
                Vérifiez votre boîte mail pour un cadeau de bienvenue 🎁
              </p>
            </motion.div>
          )}

          {/* Benefits list */}
          {!submitted && (
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-8">
              {[
                "❖ Nouveautés en avant-première",
                "❖ Offres exclusives",
                "❖ Recettes inspirées",
                "❖ Zéro spam",
              ].map((item) => (
                <span key={item} className="text-white/30 text-xs tracking-wider">
                  {item}
                </span>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
