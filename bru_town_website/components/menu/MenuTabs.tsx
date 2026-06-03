"use client";

import type { BruTownMenuCategory } from "@/lib/brutown-menu";

type MenuTabsProps = {
  activeCategoryId: string;
  categories: BruTownMenuCategory[];
  onSelect: (categoryId: string) => void;
};

export function MenuTabs({ activeCategoryId, categories, onSelect }: MenuTabsProps) {
  return (
    <div className="sticky top-[112px] z-[39] border-y border-cafe-ink/10 bg-cafe-cream/90 shadow-[0_16px_36px_-30px_rgba(31,23,17,0.85)] backdrop-blur-xl md:top-[112px]">
      <div className="mx-auto flex w-full max-w-container-max items-center gap-2 overflow-x-auto px-gutter py-2">
        <TabButton active={activeCategoryId === "all"} label="All" tone="olive" onClick={() => onSelect("all")} />
        {categories.map((category) => (
          <TabButton
            key={category.id}
            active={activeCategoryId === category.id}
            label={category.title}
            tone={category.tone}
            onClick={() => onSelect(category.id)}
          />
        ))}
      </div>
    </div>
  );
}

function TabButton({
  active,
  label,
  onClick,
  tone
}: {
  active: boolean;
  label: string;
  onClick: () => void;
  tone: "olive" | "sun";
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={
        active
          ? tone === "sun"
            ? "shrink-0 rounded-full border border-cafe-ink bg-cafe-gold px-4 py-2 font-label-caps text-[11px] uppercase text-cafe-ink shadow-[0_10px_22px_-18px_rgba(31,23,17,0.8)]"
            : "shrink-0 rounded-full border border-cafe-ink bg-cafe-ink px-4 py-2 font-label-caps text-[11px] uppercase text-cafe-cream shadow-[0_10px_22px_-18px_rgba(31,23,17,0.8)]"
          : "shrink-0 rounded-full border border-cafe-ink/10 bg-white/45 px-4 py-2 font-label-caps text-[11px] uppercase text-secondary transition hover:border-cafe-gold/70 hover:bg-cafe-gold/20 hover:text-cafe-ink"
      }
    >
      {label}
    </button>
  );
}
