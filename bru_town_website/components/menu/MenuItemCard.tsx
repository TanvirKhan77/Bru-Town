"use client";

import type { BruTownMenuItem, MenuBadge, MenuTone } from "@/lib/brutown-menu";

type MenuItemCardProps = {
  item: BruTownMenuItem;
  tone: MenuTone;
  onSelect: (item: BruTownMenuItem) => void;
};

const badgeMeta: Record<MenuBadge, { icon: string; label: string }> = {
  spicy: { icon: "local_fire_department", label: "Spicy" },
  popular: { icon: "thumb_up", label: "Popular" },
  signature: { icon: "workspace_premium", label: "Signature" }
};

export function MenuItemCard({ item, tone, onSelect }: MenuItemCardProps) {
  const isSun = tone === "sun";

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className={`group w-full rounded-md border px-4 py-3.5 text-left transition ${
        isSun
          ? "border-cafe-ink/15 bg-cafe-gold/0 hover:border-cafe-ink/30 hover:bg-cafe-cream/28"
          : "border-white/10 bg-white/0 hover:border-cafe-gold/45 hover:bg-white/10"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <h3 className={`font-menu-item-title text-[17px] leading-6 ${isSun ? "text-cafe-ink" : "text-white"}`}>
              {item.name}
            </h3>
            {item.badges?.map((badge) => (
              <span
                key={badge}
                className={`inline-flex h-6 items-center gap-1 rounded-full px-2 font-label-caps text-[10px] uppercase ${
                  isSun ? "bg-cafe-ink/12 text-cafe-ink" : "bg-cafe-gold/20 text-cafe-gold"
                }`}
              >
                <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {badgeMeta[badge].icon}
                </span>
                {badgeMeta[badge].label}
              </span>
            ))}
          </div>
          <p className={`mt-1.5 font-menu-item-description text-[12px] leading-5 ${isSun ? "text-cafe-ink/88" : "text-cafe-cream/78"}`}>
            {item.description}
          </p>
          {item.variations ? (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {item.variations.map((variation) => (
                <span
                  key={variation.label}
                  className={`rounded-full px-2.5 py-1 font-price-tag text-[12px] ${
                    isSun ? "bg-cafe-ink/12 text-cafe-ink" : "bg-cafe-cream/10 text-cafe-gold"
                  }`}
                >
                  {variation.label} {variation.price}+
                </span>
              ))}
            </div>
          ) : null}
        </div>
        {!item.variations ? (
          <div className={`whitespace-nowrap font-price-tag text-[17px] leading-6 ${isSun ? "text-cafe-ink" : "text-white"}`}>
            {item.priceLabel}
          </div>
        ) : null}
      </div>
    </button>
  );
}
