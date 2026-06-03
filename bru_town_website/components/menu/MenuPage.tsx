"use client";

import { useMemo, useState } from "react";
import { Footer, MobileNav, TopNav, logoUrl } from "@/components/StitchChrome";
import { MenuItemModal } from "@/components/menu/MenuItemModal";
import { MenuSearch } from "@/components/menu/MenuSearch";
import { MenuSection } from "@/components/menu/MenuSection";
import { MenuTabs } from "@/components/menu/MenuTabs";
import { BruTownMenuItem, brutownMenuCategories } from "@/lib/brutown-menu";

export function MenuPage() {
  const [activeCategoryId, setActiveCategoryId] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<BruTownMenuItem | null>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const visibleCategories = useMemo(() => {
    return brutownMenuCategories
      .filter((category) => activeCategoryId === "all" || category.id === activeCategoryId)
      .map((category) => {
        const items = normalizedQuery
          ? category.items.filter((item) =>
              [item.name, item.description, item.category, item.priceLabel, item.badges?.join(" ")]
                .filter(Boolean)
                .join(" ")
                .toLowerCase()
                .includes(normalizedQuery)
            )
          : category.items;

        return { category, items };
      })
      .filter((entry) => entry.items.length > 0);
  }, [activeCategoryId, normalizedQuery]);

  const visibleItemCount = visibleCategories.reduce((sum, entry) => sum + entry.items.length, 0);
  const totalItemCount = brutownMenuCategories.reduce((sum, category) => sum + category.items.length, 0);
  const singleCategoryView = activeCategoryId !== "all" && visibleCategories.length === 1;

  function handleSelectCategory(categoryId: string) {
    setActiveCategoryId(categoryId);
  }

  return (
    <div className="bru-page bru-menu-page flex min-h-screen flex-col antialiased">
      <TopNav active="menu" />
      <main className="bru-menu-stage flex-grow pb-32 md:pb-0">
        <section className="bru-menu-hero sticky top-0 z-40 min-h-[132px] overflow-hidden px-gutter py-3 text-cafe-cream md:top-0 md:py-3">
          <div className="relative z-10 mx-auto grid h-full w-full max-w-container-max gap-3 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div className="py-1 md:pr-4">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cafe-gold/35 bg-cafe-ink/25 px-2.5 py-1 backdrop-blur">
                <img alt="BruTown Cafe logo" className="h-6 w-6 rounded-full bg-cafe-gold object-contain" src={logoUrl} />
                <span className="font-label-caps text-[10px] uppercase text-cafe-gold">BruTown Cafe</span>
              </div>
              <h1 className="font-display-lg text-[34px] font-extrabold lowercase leading-none text-white md:text-[40px]">
                menu board
              </h1>
              <p className="mt-2 hidden max-w-2xl font-menu-item-description text-[12px] leading-5 text-cafe-cream/84 sm:block">
                Olive savory boards, golden cafe drinks, desserts, and coolers.
              </p>
            </div>

            <div className="grid gap-3 py-1">
              <MenuSearch value={query} onChange={setQuery} resultCount={visibleItemCount} />
              <div className="hidden grid-cols-3 gap-2 sm:grid">
                <MenuStat
                  value={String(brutownMenuCategories.length)}
                  label="Categories"
                  valueClassName="text-cafe-gold"
                  labelClassName="text-cafe-cream"
                />
                <MenuStat value={String(totalItemCount)} label="Items" />
                <MenuStat value="5%" label="Service" />
              </div>
            </div>
          </div>
        </section>

        <MenuTabs activeCategoryId={activeCategoryId} categories={brutownMenuCategories} onSelect={handleSelectCategory} />

        <div className="relative mx-auto w-full max-w-container-max px-gutter pb-lg pt-lg">
          <div className="mb-md flex flex-col gap-2 text-cafe-cream md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-label-caps text-[11px] uppercase text-cafe-gold">
                {query ? "Filtered board" : activeCategoryId === "all" ? "Full menu" : "Selected category"}
              </p>
              <h2 className="mt-1 font-headline-md text-headline-md text-white">
                {visibleItemCount} {visibleItemCount === 1 ? "item" : "items"} showing
              </h2>
            </div>
            {(query || activeCategoryId !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveCategoryId("all");
                }}
                className="w-fit rounded-full border border-cafe-gold/40 px-4 py-2 font-label-caps text-[11px] uppercase text-cafe-gold transition hover:bg-cafe-gold hover:text-cafe-ink"
              >
                Reset board
              </button>
            )}
          </div>

          {visibleCategories.length > 0 ? (
            <div className={singleCategoryView ? "grid gap-md" : "columns-1 gap-md md:columns-2 xl:columns-3"}>
              {visibleCategories.map((entry) => (
                <div key={entry.category.id} className={singleCategoryView ? "" : "mb-md break-inside-avoid"}>
                  <MenuSection
                    category={entry.category}
                    featured={singleCategoryView}
                    items={entry.items}
                    onSelectItem={setSelectedItem}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="bru-menu-empty rounded-lg border border-cafe-gold/25 p-lg text-center text-cafe-cream">
              <span className="material-symbols-outlined text-[42px] text-cafe-gold">search_off</span>
              <h2 className="mt-sm font-headline-md text-headline-md text-white">No menu items found</h2>
              <p className="mx-auto mt-xs max-w-md font-menu-item-description text-[14px] leading-6 text-cafe-cream/72">
                Try a different search term or reset the board to browse all BruTown categories.
              </p>
            </div>
          )}

          <footer className="mt-xl flex flex-col gap-md border-t border-cafe-gold/35 pt-md text-cafe-cream md:flex-row md:items-center md:justify-between">
            <div className="font-display-lg text-[22px] lowercase tracking-normal text-cafe-cream">
              * V.A.T. &amp; SD Inclusive * &nbsp; * 5% Service Charge Applicable *
            </div>
            <div className="flex items-center gap-3">
              <span className="font-label-caps text-[11px] uppercase text-cafe-gold">BruTown Cafe</span>
              <img alt="BruTown Cafe logo" className="h-14 w-14 rounded-full bg-cafe-gold object-contain p-1" src={logoUrl} />
            </div>
          </footer>
        </div>
      </main>
      <Footer />
      <MobileNav active="menu" />
      {selectedItem ? <MenuItemModal item={selectedItem} onClose={() => setSelectedItem(null)} /> : null}
    </div>
  );
}

function MenuStat({
  label,
  value,
  valueClassName = "text-cafe-ink",
  labelClassName = "text-cafe-ink/80"
}: {
  label: string;
  value: string;
  valueClassName?: string;
  labelClassName?: string;
}) {
  return (
    <div className="rounded-md border border-cafe-gold/25 bg-cafe-ink/34 px-3 py-2 text-center backdrop-blur">
      <div className={`font-display-lg text-[21px] font-extrabold leading-none ${valueClassName}`}>{value}</div>
      <div className={`mt-1 font-label-caps text-[9px] uppercase ${labelClassName}`}>{label}</div>
    </div>
  );
}
