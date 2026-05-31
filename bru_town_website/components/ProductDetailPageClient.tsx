"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Footer, MobileNav, TopNav } from "@/components/StitchChrome";
import { ExtraOption, StitchMenuItem, StitchMenuPage } from "@/lib/stitch-menu";
import { useCart } from "@/lib/cart-context";

type ProductDetailPageClientProps = {
  categoryTitle: string;
  item: StitchMenuItem;
  page: StitchMenuPage;
  relatedItems: StitchMenuItem[];
};

export function ProductDetailPageClient({
  categoryTitle,
  item,
  page,
  relatedItems
}: ProductDetailPageClientProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedExtras, setSelectedExtras] = useState<ExtraOption[]>([]);
  const [addedMessage, setAddedMessage] = useState(false);
  const { addItem } = useCart();

  const extrasTotal = useMemo(
    () => selectedExtras.reduce((sum, extra) => sum + extra.price, 0),
    [selectedExtras]
  );

  const lineTotal = (item.price + extrasTotal) * quantity;

  function toggleExtra(option: ExtraOption) {
    setSelectedExtras((prev) => {
      const found = prev.find((extra) => extra.id === option.id);
      if (found) return prev.filter((extra) => extra.id !== option.id);
      return [...prev, option];
    });
  }

  function handleAddToCart() {
    addItem(
      {
        id: item.id,
        name: item.name,
        category: categoryTitle,
        description: item.description || "",
        price: item.price,
        image: item.image,
        priceText: item.priceText
      },
      selectedExtras
    );
    setAddedMessage(true);
    setTimeout(() => setAddedMessage(false), 2000);
  }

  return (
    <div className="bru-page flex min-h-screen flex-col antialiased">
      <TopNav active="menu" />
      <main className="mx-auto flex-grow w-full max-w-container-max px-gutter py-xl pb-32 md:pb-xl">
        <Link
          href={`/menu/${page.slug}`}
          className="mb-md inline-flex items-center gap-2 rounded-full border border-cafe-ink/10 bg-cafe-paper/80 px-sm py-2 font-label-caps text-label-caps uppercase text-secondary transition-colors hover:bg-cafe-ink hover:text-cafe-cream"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Back to {page.title}
        </Link>

        <section className="grid grid-cols-1 gap-xl lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="relative overflow-hidden rounded-xl border border-cafe-paper/75 bg-cafe-paper p-2 shadow-[0_28px_80px_-48px_rgba(31,23,17,0.85)]">
            <img alt={item.name} className="h-[340px] w-full rounded-lg object-cover md:h-[560px]" src={item.image} />
            <div className="absolute left-md top-md rounded-full bg-cafe-cream/90 px-sm py-2 font-label-caps text-label-caps uppercase text-primary backdrop-blur">
              {categoryTitle}
            </div>
            <div className="absolute bottom-md right-md rounded-full bg-cafe-ink/90 px-sm py-2 font-price-tag text-price-tag text-cafe-gold backdrop-blur">
              {item.priceText}
            </div>
          </div>

          <div className="bru-panel overflow-hidden">
            <div className="border-b border-secondary/20 bg-cafe-paper/70 p-md md:p-lg">
              {item.tag ? (
                <span className="mb-sm inline-flex rounded-full bg-cafe-coral px-3 py-1 font-label-caps text-[10px] uppercase text-white">
                  {item.tag}
                </span>
              ) : null}
              <p className="bru-kicker">{categoryTitle}</p>
              <h1 className="mt-xs font-display-lg text-headline-lg-mobile text-cafe-ink md:text-display-lg">
                {item.name}
              </h1>
              <p className="mt-sm font-menu-item-description text-menu-item-description leading-7 text-on-surface-variant">
                {item.description || "Freshly prepared BruTown & Nervosa menu item."}
              </p>
            </div>

            <div className="space-y-md p-md md:p-lg">
              {item.extras && item.extras.length > 0 ? (
                <section className="space-y-md">
                  <div>
                    <p className="bru-kicker">Customize</p>
                    <h2 className="mt-xs font-headline-md text-headline-md text-cafe-ink">Make it yours</h2>
                  </div>
                  {item.extras.map((group) => (
                    <div key={group.title}>
                      <h3 className="mb-xs font-menu-item-title text-menu-item-title text-on-background">{group.title}</h3>
                      <div className="grid gap-xs">
                        {group.options.map((option) => {
                          const isSelected = selectedExtras.some((extra) => extra.id === option.id);
                          return (
                            <label
                              key={option.id}
                              className={`flex cursor-pointer items-center justify-between gap-sm rounded-lg border px-sm py-sm transition-all ${
                                isSelected
                                  ? "border-primary/40 bg-cafe-gold/20 shadow-[0_14px_28px_-24px_rgba(145,77,0,0.8)]"
                                  : "border-outline/20 bg-cafe-paper/75 hover:border-cafe-teal/40 hover:bg-cafe-paper"
                              }`}
                            >
                              <span className="flex min-w-0 items-center gap-sm">
                                <input
                                  checked={isSelected}
                                  className="h-4 w-4 accent-primary"
                                  onChange={() => toggleExtra(option)}
                                  type="checkbox"
                                />
                                <span className="font-menu-item-description text-menu-item-description text-on-background">
                                  {option.name}
                                </span>
                              </span>
                              <span className="font-price-tag text-price-tag text-secondary text-sm">+BDT {option.price}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </section>
              ) : null}

              <section className="rounded-xl bg-cafe-cream/75 p-md">
                <div className="flex items-center justify-between gap-sm">
                  <div>
                    <p className="font-label-caps text-label-caps uppercase text-secondary">Quantity</p>
                    <div className="mt-xs flex items-center gap-sm">
                      <button
                        className="bru-icon-button"
                        onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                        type="button"
                        aria-label="Decrease quantity"
                      >
                        <span className="material-symbols-outlined text-[18px]">remove</span>
                      </button>
                      <span className="min-w-[2rem] text-center font-headline-md text-headline-md text-cafe-ink">{quantity}</span>
                      <button className="bru-icon-button" onClick={() => setQuantity((value) => value + 1)} type="button" aria-label="Increase quantity">
                        <span className="material-symbols-outlined text-[18px]">add</span>
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-label-caps text-label-caps uppercase text-secondary">Total</p>
                    <p className="font-headline-md text-headline-md text-primary">BDT {lineTotal}</p>
                  </div>
                </div>

                <button
                  className="mt-md w-full bru-button-primary"
                  onClick={handleAddToCart}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
                  {addedMessage ? "Added to Cart" : `Add to Cart - BDT ${lineTotal}`}
                </button>
              </section>
            </div>
          </div>
        </section>

        {relatedItems.length > 0 ? (
          <section className="mt-xl">
            <div className="mb-md flex flex-col gap-xs md:flex-row md:items-end md:justify-between">
              <div>
                <p className="bru-kicker">More to try</p>
                <h2 className="font-headline-md text-headline-md text-cafe-ink">More from {categoryTitle}</h2>
              </div>
              <Link className="bru-button-secondary w-fit" href={`/menu/${page.slug}`}>
                Full board
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-md md:grid-cols-4">
              {relatedItems.map((related) => (
                <Link
                  key={related.id}
                  href={`/menu/${page.slug}/${related.id}`}
                  className="group overflow-hidden rounded-xl border border-outline-variant/50 bg-cafe-paper transition-all hover:-translate-y-1 hover:shadow-[0_22px_48px_-34px_rgba(31,23,17,0.7)]"
                >
                  <img alt={related.name} className="h-28 w-full object-cover transition-transform duration-500 group-hover:scale-105" src={related.image} />
                  <div className="p-sm">
                    <h3 className="font-menu-item-title text-[14px] leading-5 text-on-background group-hover:text-primary">
                      {related.name}
                    </h3>
                    <p className="mt-xs font-price-tag text-price-tag text-secondary text-sm">{related.priceText}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
      <MobileNav active="menu" />
    </div>
  );
}
