import Link from "next/link";
import { Footer, MobileNav, PageHero, TopNav, logoUrl } from "@/components/StitchChrome";

const values = [
  ["verified", "Ingredient-led", "Chicken from BRAC, beef from Bengal Meat, and carefully chosen imported fish."],
  ["room_service", "Service first", "Regular guests come back for the food, cleanliness, and warm team energy."],
  ["local_cafe", "Cafe ritual", "A place for coffee, comfort plates, and familiar Siddeshwari conversations."]
];

export default function AboutPage() {
  return (
    <div className="bru-page flex min-h-screen flex-col font-menu-item-description">
      <TopNav active="about" />
      <PageHero
        eyebrow="Our story"
        title="A cafe built on comfort, care, and regulars"
        description="BruTown Cafe serves higher-value menu offerings through quality ingredients, careful preparation, and service that makes guests feel remembered."
        icon="storefront"
        image="/images/signature-burger.jpg"
        stats={[
          { value: "62/A", label: "Siddeshwari" },
          { value: "2x", label: "Daily regulars" },
          { value: "2026", label: "Online" }
        ]}
        actions={
          <>
            <Link className="bru-button-primary" href="/menu/bites-bowls">
              <span className="material-symbols-outlined text-[18px]">menu_book</span>
              View Menu
            </Link>
            <Link className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-md py-sm font-label-caps text-label-caps uppercase text-white backdrop-blur transition-all duration-200 hover:border-cafe-gold hover:bg-cafe-gold hover:text-cafe-ink" href="/reservation">
              <span className="material-symbols-outlined text-[18px]">event_seat</span>
              Reserve
            </Link>
          </>
        }
      />
      <main className="mx-auto grid w-full max-w-container-max flex-grow gap-xl px-gutter py-xl pb-32 lg:grid-cols-[0.86fr_1.14fr] md:pb-xl">
        <aside className="space-y-md">
          <div className="bru-panel overflow-hidden">
            <img alt="BruTown Cafe Logo" className="aspect-square w-full bg-cafe-gold object-contain p-xl" src={logoUrl} />
          </div>
          <div className="bru-panel-dark p-md">
            <p className="font-label-caps text-label-caps uppercase text-cafe-gold">From the staff</p>
            <p className="mt-xs font-menu-item-title text-menu-item-title leading-7 text-white">
              Thank you for visiting, and welcome to stop in and see us.
            </p>
          </div>
        </aside>

        <section className="space-y-lg">
          <div className="bru-panel p-md md:p-lg">
            <p className="bru-kicker">Philosophy</p>
            <h2 className="mt-xs font-headline-md text-headline-md text-cafe-ink">Higher value, warmer service</h2>
            <div className="mt-md grid gap-sm font-menu-item-description text-menu-item-description leading-7 text-on-surface-variant">
              <p>
                BruTown Cafe&apos;s philosophy is to provide higher value menu offerings than its competitors through the quality of food purchased, preparation of the food, and customer service.
              </p>
              <p>
                Our chicken is sourced from BRAC, beef from Bengal Meat, and we tend to use imported fishes.
              </p>
              <p>
                We have a tremendous regular customer following. Some customers are in here twice a day. Product, service, cleanliness, and customer satisfaction are our means of advertising.
              </p>
            </div>
          </div>

          <div className="grid gap-md md:grid-cols-3">
            {values.map(([icon, title, text]) => (
              <article className="bru-panel p-md" key={title}>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cafe-gold/20 text-primary">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
                </span>
                <h3 className="mt-sm font-menu-item-title text-menu-item-title text-cafe-ink">{title}</h3>
                <p className="mt-xs font-menu-item-description text-menu-item-description leading-6 text-secondary">{text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <MobileNav active="home" />
      <Footer />
    </div>
  );
}
