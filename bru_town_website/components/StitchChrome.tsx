"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useAuth } from "@/lib/auth-context";
import { useCart } from "@/lib/cart-context";

const logoUrl =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBoK3L4alcS_EPaDh9oYZqvO2SHhbySLY06rtMWoWyeStmKWsSmHWhqY3x7i2enV8q6B6rSiwi42OzXetuMKa0b_Q4uM3XSq36bV3i01eyXhS2nsUF1ZSfA3X_1AqtZv64P4su04DUJuNCa3kuTl7yWLhXh95CgM0piK3QFl8LG6hf4L4dDfzfA6ZQHZ99D_mfkiLmfazK7FWMRI-BUtwOkWWzsRjjd7Txenm1P57-Rh3W1z03Rf3mnJlCm2Nvnv9zvVQne1jHUAvQ";

type ChromeActive = "home" | "menu" | "order" | "reservation" | "about" | "auth" | "dashboard" | "gallery" | "nervosa" | "event";

type PageHeroProps = {
  actions?: ReactNode;
  description: string;
  eyebrow: string;
  icon?: string;
  image?: string;
  stats?: { label: string; value: string }[];
  title: string;
};

export function PageHero({
  actions,
  description,
  eyebrow,
  icon = "local_cafe",
  image = "/images/hot-latte.jpg",
  stats,
  title
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-cafe-olive-dark text-cafe-cream">
      <img
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.22] mix-blend-luminosity"
        src={image}
      />
      <div className="absolute inset-0 bg-cafe-ink/75" />
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: "linear-gradient(90deg, #fff7d6 1px, transparent 1px), linear-gradient(#fff7d6 1px, transparent 1px)",
          backgroundSize: "44px 44px"
        }}
      />
      <div className="relative mx-auto grid w-full max-w-container-max gap-lg px-gutter py-xl md:grid-cols-[1fr_0.72fr] md:items-end">
        <div className="max-w-3xl">
          <div className="mb-sm inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-sm py-2 backdrop-blur">
            <span className="material-symbols-outlined text-[18px] text-cafe-gold" style={{ fontVariationSettings: "'FILL' 1" }}>
              {icon}
            </span>
            <span className="font-label-caps text-label-caps uppercase text-cafe-gold">{eyebrow}</span>
          </div>
          <h1 className="font-display-lg text-headline-lg-mobile text-white md:text-display-lg">{title}</h1>
          <p className="mt-sm max-w-2xl font-menu-item-description text-[15px] leading-7 text-cafe-cream/80 md:text-[16px]">
            {description}
          </p>
          {actions ? <div className="mt-md flex flex-wrap gap-sm">{actions}</div> : null}
        </div>
        {stats && stats.length > 0 ? (
          <div className="grid grid-cols-3 gap-sm md:self-stretch">
            {stats.map((stat) => (
              <div className="rounded-xl border border-white/20 bg-white/10 p-sm text-center backdrop-blur" key={stat.label}>
                <div className="font-display-lg text-headline-md text-cafe-gold">{stat.value}</div>
                <div className="mt-xs font-label-caps text-[11px] uppercase leading-4 text-cafe-cream/70">{stat.label}</div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function TopNav({ active = "menu" }: { active?: ChromeActive }) {
  const { user } = useAuth();
  const accountLink = user
    ? { href: "/dashboard", label: "Dashboard", key: "dashboard" as const }
    : { href: "/auth", label: "Sign In", key: "auth" as const };
  const navItems = [
    { href: "/", label: "Home", key: "home" as const },
    { href: "/about", label: "About", key: "about" as const },
    { href: "/menu", label: "Menu", key: "menu" as const },
    { href: "/reservation", label: "Reserve", key: "reservation" as const },
    { href: "/gallery", label: "Gallery", key: "gallery" as const },
    { href: "/nervosa", label: "Nervosa", key: "nervosa" as const },
    { href: "/event", label: "Events", key: "event" as const },
    accountLink
  ];

  return (
    <header className="hidden md:block sticky top-0 z-50 border-b border-white/50 bg-cafe-cream/90 shadow-[0_16px_40px_-30px_rgba(31,23,17,0.85)] backdrop-blur-xl">
      <div className="flex justify-between items-center px-gutter py-sm w-full max-w-container-max mx-auto">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cafe-paper shadow-[0_10px_24px_-18px_rgba(31,23,17,0.8)] ring-1 ring-primary/20 transition-transform duration-200 group-hover:-rotate-3">
            <img alt="BruTown Cafe Logo" className="h-9 w-9 object-contain rounded-full" src={logoUrl} />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display-lg text-headline-md text-cafe-ink">BruTown</span>
            <span className="font-label-caps text-label-caps uppercase text-secondary">Cafe &amp; Nervosa</span>
          </span>
        </Link>
        <div className="flex items-center gap-sm">
          <nav className="flex items-center gap-1 rounded-full border border-cafe-ink/10 bg-cafe-paper/75 p-1 shadow-inner">
            {navItems.map((item) => (
              <Link className={navClass(active === item.key)} href={item.href} key={item.key}>
                {item.label}
              </Link>
            ))}
          </nav>
          <CartBadge active={active === "order"} />
        </div>
      </div>
    </header>
  );
}

function CartBadge({ active = false }: { active?: boolean }) {
  const { totalItems, animate } = useCart();

  return (
    <Link
      aria-label="Open cart"
      className={`relative flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200 ${
        active
          ? "border-primary bg-primary text-on-primary shadow-[0_12px_28px_-18px_rgba(145,77,0,0.75)]"
          : "border-primary/20 bg-cafe-paper/85 text-primary hover:border-cafe-teal/30 hover:bg-cafe-cream"
      }`}
      href="/order"
    >
      <span className={`material-symbols-outlined transition-transform duration-300 ${animate ? "scale-125" : "scale-100"}`}>
        shopping_bag
      </span>
      {totalItems > 0 ? (
        <span
          className={`absolute -top-1 -right-1 bg-cafe-coral text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 leading-none transition-all duration-300 ${
            animate ? "scale-125" : "scale-100"
          }`}
        >
          {totalItems > 99 ? "99+" : totalItems}
        </span>
      ) : null}
    </Link>
  );
}

function navClass(active: boolean) {
  return active
    ? "rounded-full bg-cafe-ink px-4 py-2 font-label-caps text-label-caps uppercase text-cafe-cream shadow-[0_10px_22px_-18px_rgba(31,23,17,0.8)] transition-all duration-200"
    : "rounded-full px-4 py-2 font-label-caps text-label-caps uppercase text-secondary transition-all duration-200 hover:bg-cafe-gold/20 hover:text-cafe-ink";
}

export function MobileNav({ active = "home" }: { active?: ChromeActive }) {
  const items = [
    { href: "/", icon: "home", label: "Home", key: "home" },
    { href: "/menu", icon: "menu_book", label: "Menu", key: "menu" },
    { href: "/reservation", icon: "event_seat", label: "Reserve", key: "reservation" },
    { href: "/order", icon: "shopping_bag", label: "Cart", key: "order" }
  ];

  return (
    <nav className="fixed bottom-0 left-0 z-50 w-full md:hidden">
      <div className="mx-auto mb-3 flex w-[calc(100%-24px)] max-w-md items-center justify-around rounded-full border border-white/50 bg-cafe-cream/90 px-2 py-2 shadow-[0_18px_42px_-24px_rgba(31,23,17,0.8)] backdrop-blur-xl">
        {items.map((item) => {
          const isActive = active === item.key;
          return (
            <Link
              key={item.key}
              className={
                isActive
                  ? "flex min-w-[68px] flex-col items-center justify-center rounded-full bg-cafe-ink px-3 py-2 text-cafe-cream shadow-inner transition-all"
                  : "flex min-w-[58px] flex-col items-center justify-center rounded-full px-3 py-2 text-secondary transition-colors hover:bg-cafe-paper/85 hover:text-primary"
              }
              href={item.href}
            >
              <span
                className="material-symbols-outlined mb-1 relative text-[22px]"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
                {item.key === "order" ? <MobileCartCount /> : null}
              </span>
              <span className="font-label-caps text-[11px] leading-none">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function MobileCartCount() {
  const { totalItems, animate } = useCart();

  if (totalItems === 0) return null;

  return (
    <span
      className={`absolute -top-2 -right-3 bg-cafe-coral text-white text-[9px] font-bold rounded-full min-w-[15px] h-[15px] flex items-center justify-center px-0.5 leading-none transition-transform duration-300 ${
        animate ? "scale-125" : "scale-100"
      }`}
    >
      {totalItems > 99 ? "99+" : totalItems}
    </span>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-cafe-ink px-gutter py-xl pb-28 text-cafe-cream md:pb-xl">
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #fff7d6 1px, transparent 0)",
          backgroundSize: "24px 24px"
        }}
      />
      <div className="relative mx-auto grid w-full max-w-container-max gap-lg md:grid-cols-[1.15fr_1fr_0.8fr] md:items-end">
        <div>
          <Link href="/" className="mb-md inline-flex items-center gap-3">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cafe-gold">
              <img alt="BruTown Cafe Logo" className="h-11 w-11 rounded-full object-contain" src={logoUrl} />
            </span>
            <span>
              <span className="block font-display-lg text-headline-md text-white">BruTown Cafe</span>
              <span className="block font-label-caps text-label-caps uppercase text-cafe-gold">&amp; Nervosa</span>
            </span>
          </Link>
          <p className="max-w-md font-menu-item-description text-menu-item-description leading-relaxed text-cafe-cream/75">
            Warm roast classics, bright Nervosa plates, online ordering, and table reservations from Siddeshwari.
          </p>
        </div>

        <div className="grid gap-sm font-menu-item-description text-menu-item-description text-cafe-cream/80">
          <a className="flex items-center gap-2 transition-colors hover:text-cafe-gold" href="https://maps.google.com/?q=62/A%20Siddeshwari%20Road%2C%20Dhaka">
            <span className="material-symbols-outlined text-[18px] text-cafe-gold">location_on</span>
            62/A Siddeshwari Road, Dhaka
          </a>
          <a className="flex items-center gap-2 transition-colors hover:text-cafe-gold" href="tel:01772992551">
            <span className="material-symbols-outlined text-[18px] text-cafe-gold">call</span>
            01772-992551
          </a>
          <a className="flex items-center gap-2 transition-colors hover:text-cafe-gold" href="mailto:brutowncafe@gmail.com">
            <span className="material-symbols-outlined text-[18px] text-cafe-gold">mail</span>
            brutowncafe@gmail.com
          </a>
          <p className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] text-cafe-gold">receipt_long</span>
            V.A.T. and S.D. included. 5% service charge applies.
          </p>
        </div>

        <div className="flex flex-col gap-sm md:items-end">
          <div className="flex flex-wrap gap-sm md:justify-end">
            <Link className="rounded-full border border-white/10 px-sm py-2 font-label-caps text-label-caps uppercase text-cafe-cream/80 transition-colors hover:border-cafe-gold hover:text-cafe-gold" href="/menu">
              Menu
            </Link>
            <Link className="rounded-full border border-white/10 px-sm py-2 font-label-caps text-label-caps uppercase text-cafe-cream/80 transition-colors hover:border-cafe-gold hover:text-cafe-gold" href="/reservation">
              Reserve
            </Link>
            <Link className="rounded-full border border-white/10 px-sm py-2 font-label-caps text-label-caps uppercase text-cafe-cream/80 transition-colors hover:border-cafe-gold hover:text-cafe-gold" href="/order">
              Order
            </Link>
          </div>
          <p className="font-menu-item-description text-[12px] text-cafe-cream/50">
            2026 EGON CASTLE.
          </p>
        </div>
      </div>
    </footer>
  );
}

export { logoUrl };
