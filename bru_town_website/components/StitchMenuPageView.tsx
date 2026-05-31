"use client";

import Link from "next/link";
import { Footer, MobileNav, PageHero, TopNav } from "@/components/StitchChrome";
import { StitchMenuCategory, StitchMenuItem, StitchMenuPage, stitchMenuPages } from "@/lib/stitch-menu";
import { useCart } from "@/lib/cart-context";

const menuHeroContent: Record<string, { description: string; icon: string; image: string }> = {
  "bites-bowls": {
    description: "A polished board of soups, salads, sandwiches, appetizers, and BruTown comfort plates.",
    icon: "restaurant",
    image: "/images/signature-burger.jpg"
  },
  "plates-pairings": {
    description: "Hearty mains, burgers, add-ons, and combos made for proper cafe meals.",
    icon: "dinner_dining",
    image: "/images/hot-latte.jpg"
  },
  "pastries-sandwiches-pastas": {
    description: "Pastries, sandwiches, pastas, and baked cafe favorites with easy cart ordering.",
    icon: "bakery_dining",
    image: "/images/waffle.jpg"
  },
  beverages: {
    description: "Espresso, iced coffee, shakes, frappes, mocktails, and hot drinks from the bar.",
    icon: "local_cafe",
    image: "/images/iced-coffee.jpg"
  }
};

export function StitchMenuPageView({ page }: { page: StitchMenuPage }) {
  const itemCount = page.categories.reduce((count, category) => count + category.items.length, 0);
  const hero = menuHeroContent[page.slug] || menuHeroContent["bites-bowls"];

  return (
    <div className="bru-page flex min-h-screen flex-col antialiased selection:bg-primary-container selection:text-on-primary-container">
      <TopNav active="menu" />
      <PageHero
        eyebrow="BruTown menu"
        title={page.title}
        description={page.subtitle || hero.description}
        icon={hero.icon}
        image={hero.image}
        stats={[
          { value: String(page.categories.length), label: "Sections" },
          { value: String(itemCount), label: "Items" },
          { value: "5%", label: "Service" }
        ]}
        actions={
          <>
            <Link className="bru-button-primary" href="/order">
              <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
              View Cart
            </Link>
            <Link className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-md py-sm font-label-caps text-label-caps uppercase text-white backdrop-blur transition-all duration-200 hover:border-cafe-gold hover:bg-cafe-gold hover:text-cafe-ink" href="/reservation">
              <span className="material-symbols-outlined text-[18px]">event_seat</span>
              Reserve
            </Link>
          </>
        }
      />
      <MenuSwitcher activeSlug={page.slug} />
      <main className="mx-auto flex-grow w-full max-w-container-max px-gutter py-xl pb-32 md:pb-xl">
        <div className="grid grid-cols-1 gap-lg lg:grid-cols-2">
          {page.categories.map((category, index) => (
            <CategoryPanel
              category={category}
              index={index}
              key={category.title}
              page={page}
              wide={category.title === "Value Combos" || category.items.length > 8}
            />
          ))}
        </div>
      </main>
      <Footer />
      <MobileNav active="menu" />
    </div>
  );
}

function MenuSwitcher({ activeSlug }: { activeSlug: string }) {
  return (
    <div className="border-b border-cafe-ink/10 bg-cafe-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-container-max gap-sm overflow-x-auto px-gutter py-sm">
        {stitchMenuPages.map((page) => (
          <Link
            key={page.slug}
            href={`/menu/${page.slug}`}
            className={
              activeSlug === page.slug
                ? "shrink-0 rounded-full bg-cafe-ink px-4 py-2 font-label-caps text-label-caps uppercase text-cafe-cream shadow-[0_10px_20px_-18px_rgba(31,23,17,0.8)]"
                : "shrink-0 rounded-full px-4 py-2 font-label-caps text-label-caps uppercase text-secondary transition-colors hover:bg-cafe-paper/85 hover:text-cafe-ink"
            }
          >
            {page.navLabel}
          </Link>
        ))}
      </div>
    </div>
  );
}

function CategoryPanel({
  category,
  index,
  page,
  wide
}: {
  category: StitchMenuCategory;
  index: number;
  page: StitchMenuPage;
  wide?: boolean;
}) {
  const icon = category.icon || (index % 3 === 0 ? "local_fire_department" : index % 3 === 1 ? "restaurant_menu" : "coffee");

  return (
    <section className={`bru-panel overflow-hidden ${wide ? "lg:col-span-2" : ""}`}>
      <header className="flex items-center justify-between gap-md border-b border-secondary/20 bg-cafe-paper/65 px-md py-sm">
        <div className="flex min-w-0 items-center gap-sm">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cafe-gold/20 text-primary">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              {icon}
            </span>
          </span>
          <div className="min-w-0">
            <h2 className="font-headline-md text-headline-md text-cafe-ink">{category.title}</h2>
            <p className="font-menu-item-description text-[12px] text-secondary">{category.items.length} selections</p>
          </div>
        </div>
        <span className="hidden rounded-full bg-cafe-teal/10 px-sm py-1 font-label-caps text-[11px] uppercase text-cafe-teal sm:inline-flex">
          Fresh
        </span>
      </header>
      <div className="divide-y divide-secondary/20 px-md py-xs">
        {category.items.map((menuItem) => (
          <MenuItemRow category={category.title} item={menuItem} key={menuItem.id} page={page} />
        ))}
      </div>
    </section>
  );
}

function MenuItemRow({
  category,
  item,
  page
}: {
  category: string;
  item: StitchMenuItem;
  page: StitchMenuPage;
}) {
  return (
    <article className="group flex items-start justify-between gap-sm py-sm transition-all">
      <Link href={`/menu/${page.slug}/${item.id}`} className="flex min-w-0 flex-1 items-start gap-sm pr-xs">
        <ProductThumb item={item} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-xs">
            <h3 className="font-menu-item-title text-menu-item-title text-on-surface transition-colors group-hover:text-primary">
              {item.name}
            </h3>
            {item.tag ? (
              <span className="rounded-full bg-cafe-coral px-2 py-0.5 font-label-caps text-[10px] uppercase text-white">
                {item.tag}
              </span>
            ) : null}
          </div>
          {item.description ? (
            <p className="mt-1 max-w-xl font-menu-item-description text-menu-item-description leading-6 text-on-surface-variant">
              {item.description}
            </p>
          ) : null}
        </div>
      </Link>
      <ItemActions item={item} category={category} />
    </article>
  );
}

function ProductThumb({ item }: { item: StitchMenuItem }) {
  return (
    <img
      alt={item.name}
      className="h-16 w-16 shrink-0 rounded-lg object-cover ring-1 ring-cafe-paper/85 shadow-[0_10px_24px_-18px_rgba(31,23,17,0.75)] sm:h-20 sm:w-20"
      src={item.image}
    />
  );
}

function ItemActions({ item, category = "Menu" }: { item: StitchMenuItem; category?: string }) {
  const { getQuantity, addItems, incrementItem, decrementItem } = useCart();
  const qty = getQuantity(item.id);

  const itemData = {
    id: item.id,
    name: item.name,
    category,
    description: item.description || "",
    price: item.price,
    image: item.image,
    priceText: item.priceText
  };

  function handleAddToCart(event: React.MouseEvent) {
    event.stopPropagation();
    event.preventDefault();
    addItems(itemData, 1);
  }

  function handleIncrement(event: React.MouseEvent) {
    event.stopPropagation();
    event.preventDefault();
    incrementItem(item.id);
  }

  function handleDecrement(event: React.MouseEvent) {
    event.stopPropagation();
    event.preventDefault();
    decrementItem(item.id);
  }

  return (
    <div className="flex shrink-0 flex-col items-end gap-xs">
      <div className="font-price-tag text-price-tag text-primary whitespace-nowrap">{item.priceText}</div>
      {qty > 0 ? (
        <div className="flex items-center gap-1.5">
          <button className="bru-icon-button h-7 w-7" onClick={handleDecrement} type="button" aria-label="Decrease quantity">
            <span className="material-symbols-outlined text-[18px]">remove</span>
          </button>
          <div className="flex h-8 min-w-8 items-center justify-center rounded-full bg-primary px-2 text-on-primary shadow-sm">
            <span className="font-label-caps text-label-caps font-bold">{qty}</span>
          </div>
          <button className="bru-icon-button h-7 w-7" onClick={handleIncrement} type="button" aria-label="Increase quantity">
            <span className="material-symbols-outlined text-[18px]">add</span>
          </button>
        </div>
      ) : (
        <button
          className="rounded-full bg-cafe-ink px-3 py-1 font-label-caps text-[11px] uppercase text-cafe-cream transition-colors hover:bg-primary hover:text-on-primary"
          onClick={handleAddToCart}
          type="button"
        >
          Add
        </button>
      )}
    </div>
  );
}
