"use client";

import type { BruTownMenuCategory, BruTownMenuItem } from "@/lib/brutown-menu";
import { MenuItemCard } from "@/components/menu/MenuItemCard";

type MenuSectionProps = {
  category: BruTownMenuCategory;
  items: BruTownMenuItem[];
  featured?: boolean;
  onSelectItem: (item: BruTownMenuItem) => void;
};

export function MenuSection({ category, featured = false, items, onSelectItem }: MenuSectionProps) {
  const isSun = category.tone === "sun";

  return (
    <section className={`bru-menu-section ${isSun ? "bru-menu-section-sun" : "bru-menu-section-olive"}`}>
      <header className="relative mb-4 flex items-end justify-between gap-4 border-b border-current/55 pb-3 pr-1">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <h2 className="font-display-lg text-[40px] font-extrabold lowercase leading-none md:text-[48px]">
              {category.title}
            </h2>
            <span
              aria-hidden="true"
              className={`hidden h-12 w-12 shrink-0 items-center justify-center rounded-full sm:flex ${
                isSun ? "bg-cafe-ink/10 text-cafe-ink" : "bg-cafe-gold/20 text-cafe-gold"
              }`}
            >
              <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                {category.icon}
              </span>
            </span>
          </div>
          <p className={`mt-2 max-w-2xl font-menu-item-description text-[12px] leading-5 ${isSun ? "text-cafe-ink/85" : "text-cafe-cream/74"}`}>
            {category.description}
          </p>
        </div>
        <span className={`shrink-0 rounded-full border px-3 py-1 font-label-caps text-[11px] uppercase ${isSun ? "border-cafe-ink/35 text-cafe-ink" : "border-current/25"}`}>
          {items.length}
        </span>
      </header>
      <div className={featured ? "grid gap-2 md:grid-cols-2 xl:grid-cols-3" : "grid gap-2"}>
        {items.map((item) => (
          <MenuItemCard key={item.id} item={item} tone={category.tone} onSelect={onSelectItem} />
        ))}
      </div>
    </section>
  );
}
