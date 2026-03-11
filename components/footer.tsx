import Link from "next/link";
import { Instagram, Twitter, Youtube, Facebook } from "lucide-react";

const footerLinks = {
  Boutique: ["Nouveautés", "Miel & Nectars", "Confitures Bio", "Pâtes & Beurres", "Huiles & Vinaigres", "Promotions"],
  Société: ["Notre Histoire", "Journal", "Durabilité", "Producteurs", "Presse"],
  Aide: ["Centre d\'aide", "Guide des poids", "Livraison", "Retours", "Suivi commande"],
  Informations: ["Mentions légales", "Conditions d\'utilisation", "Confidentialité"],
};

const socials = [
  { Icon: Instagram, label: "Instagram", href: "#" },
  { Icon: Twitter, label: "Twitter", href: "#" },
  { Icon: Youtube, label: "YouTube", href: "#" },
  { Icon: Facebook, label: "Facebook", href: "#" },
];

const payments = ["VISA", "MC", "AMEX", "PayPal", "Apple Pay"];

export default function Footer() {
  return (
    <footer className="bg-[#0F0E0B] pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Top grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="block mb-5">
              <span className="text-white font-bold text-base tracking-[0.35em] uppercase">
                MONOVIDA
              </span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-[200px]">
              Des bocaux artisanaux remplis d&apos;ingrédients d&apos;exception.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 border border-white/15 flex items-center justify-center text-white/40 hover:border-[#C9A96E] hover:text-[#C9A96E] transition-all duration-300"
                >
                  <Icon size={15} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-white text-xs font-semibold tracking-[0.3em] uppercase mb-5">
                {heading}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-white/40 text-sm hover:text-white/80 transition-colors duration-200"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-white/25 text-xs tracking-wider order-2 sm:order-1">
            © 2026 MONOVIDA. Tous droits réservés. Fait avec amour.
          </p>

          {/* Payment methods */}
          <div className="flex items-center gap-2 order-1 sm:order-2">
            <span className="text-white/25 text-xs mr-1 tracking-wider">
              WE ACCEPT
            </span>
            {payments.map((p) => (
              <div
                key={p}
                className="px-2.5 py-1 border border-white/15 text-white/40 text-[9px] font-bold tracking-wider"
              >
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
