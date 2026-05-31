import Link from "next/link";
import { Footer, MobileNav, TopNav, logoUrl } from "@/components/StitchChrome";
import { stitchMenuPages } from "@/lib/stitch-menu";

const featuredTiles = [
  {
    title: "Bites & Bowls",
    text: "Calamari, garlic mushrooms, soups, salads, and the cafe plates people keep coming back for.",
    href: `/menu/${stitchMenuPages[0].slug}`,
    image: "/images/signature-burger.jpg",
    icon: "restaurant"
  },
  {
    title: "Coffee & Chilled",
    text: "Espresso, iced coffee, shakes, frappes, and mocktails with room for extra shots.",
    href: "/menu/beverages",
    image: "/images/iced-coffee.jpg",
    icon: "local_cafe"
  },
  {
    title: "Nervosa Breakfast",
    text: "Retro-bright breakfast plates, sandwiches, and the easy morning ritual.",
    href: "/menu/plates-pairings",
    image: "/images/waffle.jpg",
    icon: "wb_sunny"
  }
];

const contactItems = [
  { icon: "location_on", text: "62/A Siddeshwari Road, Dhaka" },
  { icon: "call", text: "01772-992551" },
  { icon: "chat", text: "WhatsApp +880 1610-002041" }
];

const menuHighlights = [
  { value: "4", label: "Menu boards" },
  { value: "5%", label: "Service charge" },
  { value: "2", label: "Ways to book" }
];

export default function HomePage() {
  return (
    <div className="bru-page min-h-screen flex flex-col font-menu-item-description antialiased">
      <TopNav active="home" />
      <main className="flex-grow overflow-hidden">
        <section className="relative overflow-hidden bg-cafe-olive-dark text-cafe-cream">
          <img
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-luminosity"
            src="/images/signature-burger.jpg"
          />
          <div className="absolute inset-0 bg-cafe-ink/70" />
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage: "linear-gradient(90deg, #fff7d6 1px, transparent 1px), linear-gradient(#fff7d6 1px, transparent 1px)",
              backgroundSize: "56px 56px"
            }}
          />

          <div className="relative mx-auto grid w-full max-w-container-max gap-xl px-gutter py-xl md:min-h-[calc(100svh-9rem)] md:grid-cols-[0.95fr_1.05fr] md:items-center">
            <div className="max-w-2xl py-lg">
              <p className="bru-kicker mb-sm text-cafe-gold">Siddeshwari coffee house</p>
              <h1 className="font-display-lg text-headline-lg-mobile text-white md:text-display-lg">
                BruTown Cafe
                <span className="mt-xs block text-cafe-gold">&amp; Nervosa</span>
              </h1>
              <p className="mt-md max-w-xl font-menu-item-description text-[16px] leading-7 text-cafe-cream/80">
                Warm roast comfort, retro-bright Nervosa plates, online ordering, and table reservations wrapped into one polished cafe stop.
              </p>

              <div className="mt-lg flex flex-wrap gap-sm">
                <Link className="bru-button-primary" href={`/menu/${stitchMenuPages[0].slug}`}>
                  <span className="material-symbols-outlined text-[18px]">menu_book</span>
                  View Menu
                </Link>
                <Link className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-md py-sm font-label-caps text-label-caps uppercase text-white backdrop-blur transition-all duration-200 hover:border-cafe-gold hover:bg-cafe-gold hover:text-cafe-ink" href="/reservation">
                  <span className="material-symbols-outlined text-[18px]">event_seat</span>
                  Book a Table
                </Link>
              </div>

              <div className="mt-lg grid gap-sm sm:grid-cols-3">
                {contactItems.map((item) => (
                  <div className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-sm py-sm backdrop-blur" key={item.text}>
                    <span className="material-symbols-outlined text-[18px] text-cafe-gold">{item.icon}</span>
                    <span className="font-menu-item-description text-[12px] leading-4 text-cafe-cream/80">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-sm sm:grid-cols-[0.78fr_1fr] md:pl-md">
              <div className="flex flex-col gap-sm sm:pt-xl">
                <div className="overflow-hidden rounded-xl border border-white/20 bg-white/10 p-2 shadow-[0_24px_60px_-34px_rgba(0,0,0,0.9)] backdrop-blur">
                  <img alt="BruTown logo" className="aspect-square w-full rounded-lg bg-cafe-gold object-contain p-md" src={logoUrl} />
                </div>
                <div className="bru-panel-dark p-md">
                  <p className="font-label-caps text-label-caps uppercase text-cafe-gold">Today feels like</p>
                  <p className="mt-xs font-menu-item-title text-menu-item-title text-white">Coffee first, comfort food next.</p>
                </div>
              </div>
              <div className="grid gap-sm">
                <div className="overflow-hidden rounded-xl border border-white/20 bg-white/10 p-2 shadow-[0_24px_70px_-34px_rgba(0,0,0,0.9)] backdrop-blur">
                  <img alt="BruTown menu board" className="aspect-[4/3] w-full rounded-lg object-cover object-left-top" src="/images/signature-burger.jpg" />
                </div>
                <div className="grid grid-cols-2 gap-sm">
                  <img alt="Coffee menu board" className="aspect-square rounded-xl border border-white/20 object-cover object-top shadow-[0_18px_38px_-30px_rgba(0,0,0,0.8)]" src="/images/iced-coffee.jpg" />
                  <img alt="Nervosa breakfast menu board" className="aspect-square rounded-xl border border-white/20 object-cover object-top shadow-[0_18px_38px_-30px_rgba(0,0,0,0.8)]" src="/images/waffle.jpg" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-cafe-cream py-md">
          <div className="mx-auto grid w-full max-w-container-max gap-sm px-gutter sm:grid-cols-3">
            {menuHighlights.map((item) => (
              <div className="flex items-center justify-between border-b border-cafe-ink/10 py-sm sm:border-b-0 sm:border-r sm:pr-md last:border-r-0" key={item.label}>
                <span className="font-display-lg text-headline-md text-cafe-ink">{item.value}</span>
                <span className="font-label-caps text-label-caps uppercase text-secondary">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-surface py-xl">
          <div className="mx-auto w-full max-w-container-max px-gutter">
            <div className="mb-lg flex flex-col gap-sm md:flex-row md:items-end md:justify-between">
              <div>
                <p className="bru-kicker">From the boards</p>
                <h2 className="mt-xs font-display-lg text-headline-lg-mobile text-cafe-ink md:text-headline-lg">
                  Pick your kind of BruTown
                </h2>
              </div>
              <Link className="bru-button-secondary w-fit" href={`/menu/${stitchMenuPages[0].slug}`}>
                Explore all categories
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
            </div>

            <div className="grid gap-md md:grid-cols-3">
              {featuredTiles.map((tile) => (
                <Link
                  className="group overflow-hidden rounded-xl border border-outline-variant/50 bg-cafe-paper transition-all duration-300 hover:-translate-y-1 hover:border-cafe-teal/40 hover:shadow-[0_24px_60px_-38px_rgba(31,23,17,0.65)]"
                  href={tile.href}
                  key={tile.title}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img alt={tile.title} className="h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-105" src={tile.image} />
                    <div className="absolute left-sm top-sm flex h-10 w-10 items-center justify-center rounded-full bg-cafe-cream text-primary shadow-[0_12px_24px_-18px_rgba(31,23,17,0.8)]">
                      <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        {tile.icon}
                      </span>
                    </div>
                  </div>
                  <div className="p-md">
                    <h3 className="font-headline-md text-headline-md text-cafe-ink">{tile.title}</h3>
                    <p className="mt-xs font-menu-item-description text-menu-item-description leading-6 text-on-surface-variant">{tile.text}</p>
                    <span className="mt-md inline-flex items-center gap-1 font-label-caps text-label-caps uppercase text-primary">
                      Open board
                      <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-cafe-olive py-xl text-cafe-cream">
          <div className="mx-auto grid w-full max-w-container-max gap-lg px-gutter md:grid-cols-[0.9fr_1.1fr] md:items-center">
            <div>
              <p className="font-label-caps text-label-caps uppercase text-cafe-gold">Reservations and ordering</p>
              <h2 className="mt-xs font-display-lg text-headline-lg-mobile text-white md:text-headline-lg">
                Come in for the table, or bring the cafe home.
              </h2>
              <p className="mt-sm max-w-xl font-menu-item-description text-menu-item-description leading-6 text-cafe-cream/75">
                Place a cart order, sign in for checkout, or reserve a table when the plan deserves a proper seat.
              </p>
            </div>
            <div className="grid gap-sm sm:grid-cols-2">
              <Link className="rounded-xl border border-white/20 bg-white/10 p-md transition-all hover:-translate-y-1 hover:border-cafe-gold hover:bg-white/20" href="/order">
                <span className="material-symbols-outlined text-cafe-gold" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_bag</span>
                <h3 className="mt-sm font-headline-md text-headline-md text-white">Order Online</h3>
                <p className="mt-xs font-menu-item-description text-menu-item-description leading-6 text-cafe-cream/70">Build a cart from the menu and send it straight to checkout.</p>
              </Link>
              <Link className="rounded-xl border border-white/20 bg-white/10 p-md transition-all hover:-translate-y-1 hover:border-cafe-gold hover:bg-white/20" href="/reservation">
                <span className="material-symbols-outlined text-cafe-gold" style={{ fontVariationSettings: "'FILL' 1" }}>event_seat</span>
                <h3 className="mt-sm font-headline-md text-headline-md text-white">Reserve a Table</h3>
                <p className="mt-xs font-menu-item-description text-menu-item-description leading-6 text-cafe-cream/70">Pick a date, time, guest count, and any special request.</p>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <MobileNav active="home" />
      <Footer />
    </div>
  );
}
