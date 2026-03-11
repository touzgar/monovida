"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "Sophie Martin",
    handle: "@sophiemartin",
    avatar: "https://i.pravatar.cc/100?img=47",
    location: "Paris, France",
    rating: 5,
    text: "Le miel sauvage de montagne est absolument extraordinaire — une texture crémeuse, un goût floral complexe que je n'avais jamais expérimenté auparavant. Je l'offre maintenant à toute ma famille !",
    product: "Miel Sauvage de Montagne",
  },
  {
    id: 2,
    name: "Thomas Dubois",
    handle: "@thomasdubois",
    avatar: "https://i.pravatar.cc/100?img=12",
    location: "Lyon, France",
    rating: 5,
    text: "La confiture framboises et rose est un chef-d'œuvre. Pas trop sucrée, parfumée avec subtilité — on la retrouve sur nos crêpes chaque dimanche matin. Un achat que je referai sans hésiter.",
    product: "Confiture Framboises & Rose",
  },
  {
    id: 3,
    name: "Amina Benali",
    handle: "@aminabenali",
    avatar: "https://i.pravatar.cc/100?img=32",
    location: "Bruxelles, Belgique",
    rating: 5,
    text: "La pâte chocolat noisette est à des années-lumière des produits industriels. Mes enfants refusent maintenant tout autre chose. L'emballage en bocal de verre est un vrai plus — beau et écologique.",
    product: "Pâte Chocolat Noisette",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#F2F1EE]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase font-medium mb-3">
            Avis Clients
          </p>
          <h2 className="font-display text-5xl lg:text-6xl font-bold text-[#1C1B18] leading-none mb-4">
            Ils Nous Font Confiance
          </h2>
          <p className="text-[#8C8680] max-w-md mx-auto text-sm leading-relaxed">
            Ne nous croyez pas sur parole. Voici ce que notre communauté dit.
          </p>

          {/* Overall rating */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={18} className="fill-[#C9A96E] text-[#C9A96E]" />
              ))}
            </div>
            <span className="text-2xl font-bold text-[#1C1B18]">4.9</span>
            <span className="text-[#8C8680] text-sm">/ 5.0 depuis 5 000+ avis</span>
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="bg-[#FAFAF7] p-8 relative group hover:shadow-lg transition-shadow duration-300"
            >
              {/* Quote icon */}
              <Quote
                size={32}
                className="text-[#E8E4DC] mb-4 fill-current"
              />

              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-5">
                {[...Array(t.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    className="fill-[#C9A96E] text-[#C9A96E]"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-[#6B6560] text-sm leading-relaxed mb-6 line-clamp-4">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Product tag */}
              <div className="inline-flex items-center gap-2 bg-[#F2F1EE] px-3 py-1.5 mb-6">
                <span className="w-1 h-1 rounded-full bg-[#C9A96E]" />
                <span className="text-[10px] text-[#8C8680] tracking-wider uppercase">
                  {t.product}
                </span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#E8E4DC]">
                <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-[#1C1B18] text-sm font-semibold">{t.name}</p>
                  <p className="text-[10px] text-[#8C8680] tracking-wider">
                    {t.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
