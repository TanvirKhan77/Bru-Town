"use client";

import { useMemo, useState } from "react";
import { Footer, MobileNav, TopNav, logoUrl } from "@/components/StitchChrome";
import { NervosaCategory, NervosaMenuItem, nervosaBoards, nervosaCategories, nervosaItemCount } from "@/lib/nervosa-menu";

export function NervosaPage() {
  const [activeCategoryId, setActiveCategoryId] = useState("all");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();
  const visibleCategories = useMemo(() => {
    return nervosaCategories
      .filter((category) => activeCategoryId === "all" || category.id === activeCategoryId)
      .map((category) => {
        const items = normalizedQuery
          ? category.items.filter((item) =>
              [item.name, item.description, item.priceLabel, item.tag, item.variations?.map((variation) => `${variation.label} ${variation.priceLabel}`).join(" ")]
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
  const singleCategoryView = activeCategoryId !== "all" && visibleCategories.length === 1;

  return (
    <div className="bru-page flex min-h-screen flex-col antialiased">
      <TopNav active="nervosa" />
      <main className="flex-grow overflow-hidden bg-cafe-cream pb-32 md:pb-0">
        <section className="relative overflow-hidden bg-cafe-teal text-cafe-cream">
          <img
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-top opacity-[0.24] mix-blend-multiply"
            src="/images/waffle.jpg"
          />
          <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(0,70,76,0.92)_0%,rgba(16,157,159,0.86)_46%,rgba(247,165,30,0.88)_100%)]" />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-24 opacity-80"
            style={{
              backgroundImage: "repeating-linear-gradient(105deg, #fff7d6 0 12px, #f7a51e 12px 24px, #f06b55 24px 36px, #0b5f73 36px 48px, #1b9b9f 48px 60px)",
              clipPath: "polygon(0 0, 100% 0, 100% 58%, 0 100%)"
            }}
          />

          <div className="relative mx-auto grid w-full max-w-container-max gap-lg px-gutter pb-lg pt-xl md:min-h-[520px] md:grid-cols-[0.86fr_1.14fr] md:items-end">
            <div className="max-w-2xl pb-md pt-xl">
              <div className="mb-sm inline-flex items-center gap-2 rounded-full border border-white/35 bg-cafe-ink/25 px-sm py-2 backdrop-blur">
                <img alt="BruTown Cafe logo" className="h-7 w-7 rounded-full bg-cafe-gold object-contain" src={logoUrl} />
                <span className="font-label-caps text-[11px] uppercase text-cafe-cream">by BruTown</span>
              </div>
              <h1 className="font-display-lg text-[46px] font-extrabold leading-none text-white md:text-[76px]">
                Nervosa
              </h1>
              <p className="mt-sm max-w-xl font-menu-item-description text-[15px] leading-7 text-cafe-cream/86">
                Breakfast plates, cafe bites, coffee, chilled drinks, waffles, pastry, and bakery items shaped from the printed Nervosa boards.
              </p>
              <div className="mt-md grid max-w-xl grid-cols-3 gap-2">
                <NervosaStat value={String(nervosaCategories.length)} label="Sections" />
                <NervosaStat value={String(nervosaItemCount)} label="Items" />
                <NervosaStat value="5%" label="Service" />
              </div>
            </div>

            <div className="grid gap-sm sm:grid-cols-3 md:pb-md">
              {nervosaBoards.map((board) => (
                <article
                  key={board.title}
                  className="overflow-hidden rounded-lg border border-white/30 bg-cafe-cream/90 text-cafe-ink shadow-[0_24px_60px_-34px_rgba(0,0,0,0.8)] backdrop-blur"
                >
                  <img alt={board.title} className="h-44 w-full object-cover object-top" src={board.image} />
                  <div className="p-sm">
                    <h2 className="font-headline-md text-[19px] leading-6 text-cafe-ink">{board.title}</h2>
                    <p className="mt-1 font-menu-item-description text-[12px] leading-5 text-on-surface-variant">{board.caption}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sticky top-0 z-40 border-y border-cafe-ink/10 bg-cafe-cream/95 shadow-[0_16px_36px_-30px_rgba(31,23,17,0.85)] backdrop-blur-xl">
          <div className="mx-auto grid w-full max-w-container-max gap-sm px-gutter py-sm lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="relative">
              <label className="sr-only" htmlFor="nervosa-search">
                Search Nervosa menu
              </label>
              <span className="material-symbols-outlined pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[21px] text-cafe-ink/60">
                search
              </span>
              <input
                id="nervosa-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search breakfast, coffee, cheesecake..."
                className="h-11 w-full rounded-full border border-cafe-ink/16 bg-white px-11 pr-24 font-menu-item-description text-[13px] text-cafe-ink outline-none transition placeholder:text-cafe-ink/50 focus:border-cafe-teal focus:shadow-[0_0_0_3px_rgba(27,155,159,0.18)]"
              />
              <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
                {query ? (
                  <button
                    aria-label="Clear Nervosa search"
                    className="flex h-7 w-7 items-center justify-center rounded-full text-cafe-ink/70 transition hover:bg-cafe-ink/10 hover:text-cafe-ink"
                    onClick={() => setQuery("")}
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[18px]">close</span>
                  </button>
                ) : null}
                <span className="rounded-full bg-cafe-teal/20 px-3 py-1 font-label-caps text-[11px] uppercase text-cafe-teal">
                  {visibleItemCount}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto">
              <NervosaTab active={activeCategoryId === "all"} label="All" onClick={() => setActiveCategoryId("all")} tone="teal" />
              {nervosaCategories.map((category) => (
                <NervosaTab
                  active={activeCategoryId === category.id}
                  key={category.id}
                  label={category.title}
                  onClick={() => setActiveCategoryId(category.id)}
                  tone={category.tone}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="relative mx-auto w-full max-w-container-max px-gutter py-lg">
          <div className="mb-md flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-label-caps text-[11px] uppercase text-cafe-teal">
                {query ? "Filtered Nervosa board" : activeCategoryId === "all" ? "Full Nervosa menu" : "Selected board"}
              </p>
              <h2 className="mt-1 font-headline-md text-headline-md text-cafe-ink">
                {visibleItemCount} {visibleItemCount === 1 ? "item" : "items"} showing
              </h2>
            </div>
            {(query || activeCategoryId !== "all") ? (
              <button
                className="w-fit rounded-full border border-cafe-teal/35 px-4 py-2 font-label-caps text-[11px] uppercase text-cafe-teal transition hover:bg-cafe-teal hover:text-white"
                onClick={() => {
                  setQuery("");
                  setActiveCategoryId("all");
                }}
                type="button"
              >
                Reset board
              </button>
            ) : null}
          </div>

          {visibleCategories.length > 0 ? (
            <div className={singleCategoryView ? "grid gap-md" : "columns-1 gap-md lg:columns-2"}>
              {visibleCategories.map((entry) => (
                <div className={singleCategoryView ? "" : "mb-md break-inside-avoid"} key={entry.category.id}>
                  <NervosaSection category={entry.category} featured={singleCategoryView} items={entry.items} />
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-cafe-teal/25 bg-white/70 p-lg text-center">
              <span className="material-symbols-outlined text-[42px] text-cafe-teal">search_off</span>
              <h2 className="mt-sm font-headline-md text-headline-md text-cafe-ink">No Nervosa items found</h2>
              <p className="mx-auto mt-xs max-w-md font-menu-item-description text-[14px] leading-6 text-on-surface-variant">
                Try another search term or reset the board to browse everything.
              </p>
            </div>
          )}
        </section>
      </main>
      <Footer />
      <MobileNav active="menu" />
    </div>
  );
}

function NervosaStat({ label, value }: { label: string; value: string }) {
  return (
      <div className="rounded-lg border border-white/25 bg-cafe-ink/30 px-3 py-2 text-center backdrop-blur">
      <div className="font-display-lg text-[23px] font-extrabold leading-none text-cafe-gold">{value}</div>
      <div className="mt-1 font-label-caps text-[9px] uppercase text-cafe-cream/78">{label}</div>
    </div>
  );
}

function NervosaTab({
  active,
  label,
  onClick,
  tone
}: {
  active: boolean;
  label: string;
  onClick: () => void;
  tone: "paper" | "sunrise" | "teal";
}) {
  const activeClass =
    tone === "sunrise"
      ? "border-cafe-ink bg-cafe-gold text-cafe-ink"
      : tone === "teal"
        ? "border-cafe-teal bg-cafe-teal text-white"
        : "border-cafe-coral bg-cafe-coral text-white";

  return (
    <button
      aria-pressed={active}
      className={
        active
          ? `shrink-0 rounded-full border px-4 py-2 font-label-caps text-[11px] uppercase shadow-[0_10px_22px_-18px_rgba(31,23,17,0.8)] ${activeClass}`
          : "shrink-0 rounded-full border border-cafe-ink/10 bg-white/65 px-4 py-2 font-label-caps text-[11px] uppercase text-secondary transition hover:border-cafe-teal/50 hover:bg-cafe-teal/10 hover:text-cafe-ink"
      }
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
}

function NervosaSection({
  category,
  featured = false,
  items
}: {
  category: NervosaCategory;
  featured?: boolean;
  items: NervosaMenuItem[];
}) {
  const toneClass =
    category.tone === "sunrise"
      ? "border-cafe-ink/15 bg-cafe-gold text-cafe-ink"
      : category.tone === "teal"
        ? "border-cafe-teal/30 bg-cafe-teal text-white"
        : "border-cafe-ink/10 bg-[#f4f0ec] text-cafe-ink";

  return (
    <section className={`overflow-hidden rounded-lg border shadow-[0_24px_60px_-42px_rgba(31,23,17,0.62)] ${toneClass}`}>
      <div className="grid sm:grid-cols-[150px_minmax(0,1fr)]">
        <img alt={`${category.title} board`} className="h-44 w-full object-cover object-top sm:h-full" src={category.boardImage} />
        <header className="relative overflow-hidden p-md">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-3"
            style={{
              backgroundImage: "repeating-linear-gradient(90deg, #fff7d6 0 18px, #f7a51e 18px 36px, #f06b55 36px 54px, #1b9b9f 54px 72px)"
            }}
          />
          <div className="flex items-start justify-between gap-4 pt-2">
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <h2 className="font-display-lg text-[34px] font-extrabold lowercase leading-none md:text-[42px]">{category.title}</h2>
                <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/20 sm:flex">
                  <span className="material-symbols-outlined text-[26px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    {category.icon}
                  </span>
                </span>
              </div>
              <p className={`mt-2 max-w-2xl font-menu-item-description text-[12px] leading-5 ${category.tone === "paper" || category.tone === "sunrise" ? "text-cafe-ink/80" : "text-cafe-cream/80"}`}>
                {category.description}
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-current/25 px-3 py-1 font-label-caps text-[11px] uppercase">
              {items.length}
            </span>
          </div>
        </header>
      </div>
      <div className={`grid gap-2 p-md pt-0 ${featured ? "md:grid-cols-2 xl:grid-cols-3" : ""}`}>
        {items.map((item) => (
          <NervosaItemCard item={item} key={item.id} tone={category.tone} />
        ))}
      </div>
    </section>
  );
}

function NervosaItemCard({ item, tone }: { item: NervosaMenuItem; tone: "paper" | "sunrise" | "teal" }) {
  const isDark = tone === "teal";

  return (
    <article
      className={`rounded-lg border px-4 py-3.5 ${
        isDark
          ? "border-white/10 bg-white/10 text-white"
          : "border-cafe-ink/10 bg-white/50 text-cafe-ink"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <h3 className={`font-menu-item-title text-[17px] leading-6 ${isDark ? "text-white" : "text-cafe-ink"}`}>{item.name}</h3>
            {item.tag ? (
              <span className={`rounded-full px-2 py-1 font-label-caps text-[10px] uppercase ${isDark ? "bg-cafe-gold/20 text-cafe-gold" : "bg-cafe-coral/20 text-cafe-coral"}`}>
                {item.tag}
              </span>
            ) : null}
          </div>
          <p className={`mt-1.5 font-menu-item-description text-[12px] leading-5 ${isDark ? "text-cafe-cream/80" : "text-cafe-ink/75"}`}>
            {item.description}
          </p>
          {item.variations ? (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {item.variations.map((variation) => (
                <span
                  className={`rounded-full px-2.5 py-1 font-price-tag text-[12px] ${
                    isDark ? "bg-cafe-cream/10 text-cafe-gold" : "bg-cafe-ink/10 text-cafe-ink"
                  }`}
                  key={variation.label}
                >
                  {variation.label} {variation.priceLabel}
                </span>
              ))}
            </div>
          ) : null}
        </div>
        {!item.variations ? (
          <div className={`whitespace-nowrap font-price-tag text-[18px] leading-6 ${isDark ? "text-cafe-gold" : "text-cafe-ink"}`}>
            {item.priceLabel}
          </div>
        ) : null}
      </div>
    </article>
  );
}
