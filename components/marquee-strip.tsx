"use client";

export default function MarqueeStrip() {
  const items = [
    "LIVRAISON OFFERTE DÈS 50€",
    "100% INGRÉDIENTS NATURELS",
    "FABRICATION ARTISANALE",
    "BOCAUX EN VERRE RECYCLABLE",
    "SANS CONSERVATEURS",
    "PRODUCTEURS LOCAUX",
    "RETOURS FACILES",
  ];

  const repeated = [...items, ...items, ...items];

  return (
    <div className="bg-[#1C1B18] py-4 overflow-hidden border-y border-[#C9A96E]/20">
      <div className="flex">
        <div className="flex shrink-0 animate-marquee gap-0">
          {repeated.map((item, i) => (
            <div key={i} className="flex items-center gap-0 shrink-0">
              <span className="text-[#FAFAF7] text-xs tracking-[0.3em] font-medium whitespace-nowrap px-8">
                {item}
              </span>
              <span className="text-[#C9A96E] text-base">✦</span>
            </div>
          ))}
        </div>
        <div className="flex shrink-0 animate-marquee gap-0" aria-hidden>
          {repeated.map((item, i) => (
            <div key={i} className="flex items-center gap-0 shrink-0">
              <span className="text-[#FAFAF7] text-xs tracking-[0.3em] font-medium whitespace-nowrap px-8">
                {item}
              </span>
              <span className="text-[#C9A96E] text-base">✦</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
