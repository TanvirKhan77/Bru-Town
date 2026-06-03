"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { BruTownMenuItem, MenuVariation } from "@/lib/brutown-menu";
import { useCart } from "@/lib/cart-context";

type MenuItemModalProps = {
  item: BruTownMenuItem;
  onClose: () => void;
};

export function MenuItemModal({ item, onClose }: MenuItemModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [selectedVariation, setSelectedVariation] = useState<MenuVariation | undefined>(item.variations?.[0]);
  const [added, setAdded] = useState(false);
  const { addItems } = useCart();

  useEffect(() => {
    setSelectedVariation(item.variations?.[0]);
    setAdded(false);
  }, [item]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const activePrice = selectedVariation?.price ?? item.price ?? 0;
  const activePriceLabel = useMemo(() => {
    if (selectedVariation) return `${selectedVariation.label} ${selectedVariation.price}+`;
    return item.priceLabel || `${activePrice}+`;
  }, [activePrice, item.priceLabel, selectedVariation]);

  function handleAddToCart() {
    const variationSlug = selectedVariation ? `-${slugify(selectedVariation.label)}` : "";
    addItems(
      {
        id: `${item.id}${variationSlug}`,
        name: selectedVariation ? `${item.name} (${selectedVariation.label})` : item.name,
        category: item.category,
        description: item.description,
        price: activePrice,
        priceText: activePriceLabel
      },
      1
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  return (
    <div
      aria-labelledby="menu-item-modal-title"
      aria-modal="true"
      className="fixed inset-0 z-[80] flex items-end justify-center bg-cafe-ink/70 px-3 py-4 backdrop-blur-sm md:items-center"
      role="dialog"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="max-h-[92svh] w-full max-w-3xl overflow-hidden rounded-lg border border-cafe-gold/30 bg-cafe-cream shadow-[0_30px_90px_-35px_rgba(0,0,0,0.9)]">
        <div className="grid max-h-[92svh] overflow-y-auto md:grid-cols-[0.8fr_1.2fr]">
          <div className="bru-menu-modal-art relative min-h-48 bg-cafe-olive p-6 text-cafe-cream md:min-h-full">
            <div className="relative z-10 flex h-full min-h-44 flex-col justify-between">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-cafe-gold px-3 py-1 font-label-caps text-[11px] uppercase text-cafe-ink">
                  {item.category}
                </span>
                <button
                  ref={closeButtonRef}
                  aria-label="Close product details"
                  type="button"
                  onClick={onClose}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-cafe-gold hover:text-cafe-ink"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>
              <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-cafe-gold/45 bg-cafe-ink/25 text-cafe-gold shadow-inner">
                <span className="material-symbols-outlined text-[64px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  restaurant_menu
                </span>
              </div>
              <p className="font-label-caps text-[11px] uppercase tracking-normal text-cafe-cream/70">
                VAT and SD inclusive
              </p>
            </div>
          </div>

          <div className="p-5 md:p-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-cafe-gold/25 px-3 py-1 font-label-caps text-[11px] uppercase text-primary">
                {activePriceLabel}
              </span>
              {item.badges?.map((badge) => (
                <span key={badge} className="rounded-full bg-cafe-ink/10 px-3 py-1 font-label-caps text-[11px] uppercase text-cafe-ink">
                  {badge}
                </span>
              ))}
            </div>
            <h2 id="menu-item-modal-title" className="mt-3 font-display-lg text-[36px] font-extrabold leading-tight text-cafe-ink md:text-[46px]">
              {item.name}
            </h2>
            <p className="mt-3 font-menu-item-description text-[15px] leading-7 text-on-surface-variant">
              {item.description}
            </p>

            {item.variations ? (
              <fieldset className="mt-6">
                <legend className="font-label-caps text-[11px] uppercase text-secondary">Choose an option</legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {item.variations.map((variation) => {
                    const selected = selectedVariation?.label === variation.label;
                    return (
                      <label
                        key={variation.label}
                        className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border px-4 py-3 transition ${
                          selected
                            ? "border-primary bg-cafe-gold/25 text-cafe-ink shadow-[0_16px_32px_-28px_rgba(31,23,17,0.8)]"
                            : "border-cafe-ink/10 bg-white/50 text-secondary hover:border-cafe-gold/70"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <input
                            checked={selected}
                            className="h-4 w-4 accent-primary"
                            name="menu-variation"
                            onChange={() => setSelectedVariation(variation)}
                            type="radio"
                          />
                          <span className="font-menu-item-title text-[15px]">{variation.label}</span>
                        </span>
                        <span className="font-price-tag text-[15px] text-primary">{variation.price}+</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ) : null}

            <div className="mt-6 rounded-lg border border-cafe-ink/10 bg-white/55 p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-label-caps text-[11px] uppercase text-secondary">Selected price</p>
                  <p className="mt-1 font-headline-md text-headline-md text-cafe-ink">{activePriceLabel}</p>
                </div>
                <span className="rounded-full bg-cafe-olive px-3 py-1 font-label-caps text-[11px] uppercase text-cafe-cream">
                  5% service
                </span>
              </div>
              <button type="button" onClick={handleAddToCart} className="mt-4 w-full bru-button-primary">
                <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
                {added ? "Added" : "Add to cart"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
