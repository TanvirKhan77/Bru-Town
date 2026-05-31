"use client";

import { FormEvent, useEffect, useState } from "react";
import { Footer, MobileNav, PageHero, TopNav } from "@/components/StitchChrome";
import { createReservation, getWebsiteUser } from "@/lib/firestore";
import { useAuth } from "@/lib/auth-context";

export default function ReservationPage() {
  const { user, loading: authLoading } = useAuth();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (authLoading) return;
    if (!user?.uid) {
      setFullName("");
      setPhone("");
      return;
    }

    setFullName(user.displayName || "");
    getWebsiteUser(user.uid)
      .then((data) => {
        if (!data) return;
        if (data.displayName) setFullName(data.displayName);
        if (data.phone) setPhone(data.phone);
      })
      .catch(() => {});
  }, [user, authLoading]);

  async function submitReservation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setLoading(true);
    setMessage("");

    try {
      await createReservation({
        fullName,
        phone,
        date: String(formData.get("date") || ""),
        time: String(formData.get("time") || ""),
        guests: Number(formData.get("guests") || 2),
        note: String(formData.get("note") || "")
      });
      form.reset();
      if (!user?.uid) {
        setFullName("");
        setPhone("");
      }
      setMessage("Reservation request submitted.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Failed to submit reservation.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bru-page flex min-h-screen flex-col antialiased">
      <TopNav active="reservation" />
      <PageHero
        eyebrow="Table reservation"
        title="Save your seat at BruTown"
        description="Book a table for coffee, comfort plates, and the easy Siddeshwari cafe ritual."
        icon="event_seat"
        image="/images/hot-latte.jpg"
        stats={[
          { value: "62/A", label: "Siddeshwari" },
          { value: "20", label: "Max guests" },
          { value: "5%", label: "Service" }
        ]}
      />
      <main className="mx-auto grid w-full max-w-container-max flex-grow gap-xl px-gutter py-xl pb-32 md:grid-cols-[0.82fr_1.18fr] md:pb-xl">
        <aside className="space-y-md">
          <div className="bru-panel-dark overflow-hidden">
            <img alt="Nervosa breakfast board" className="h-64 w-full object-cover object-top opacity-90" src="/images/waffle.jpg" />
            <div className="p-md">
              <p className="font-label-caps text-label-caps uppercase text-cafe-gold">Best with friends</p>
              <p className="mt-xs font-menu-item-title text-menu-item-title leading-6 text-white">
                Settle in for coffee first, then let the table fill itself.
              </p>
            </div>
          </div>
          <div className="grid gap-sm">
            {[
              ["location_on", "62/A Siddeshwari Road, Dhaka"],
              ["call", "01772-992551"],
              ["chat", "WhatsApp +880 1610-002041"]
            ].map(([icon, text]) => (
              <div className="bru-mini-stat flex items-center gap-sm" key={text}>
                <span className="material-symbols-outlined text-primary">{icon}</span>
                <span className="font-menu-item-description text-menu-item-description text-on-surface-variant">{text}</span>
              </div>
            ))}
          </div>
        </aside>

        <section className="bru-panel overflow-hidden">
          <header className="border-b border-secondary/20 bg-cafe-paper/70 p-md md:p-lg">
            <p className="bru-kicker">Reserve</p>
            <h2 className="mt-xs font-headline-md text-headline-md text-cafe-ink">Your table details</h2>
          </header>
          <form className="grid gap-sm p-md md:p-lg" onSubmit={submitReservation}>
            <div className="grid gap-sm md:grid-cols-2">
              <input className="bru-input" name="fullName" onChange={(event) => setFullName(event.target.value)} placeholder="Full name" required value={fullName} />
              <input className="bru-input" name="phone" onChange={(event) => setPhone(event.target.value)} placeholder="Phone number" required value={phone} />
            </div>
            <div className="grid gap-sm md:grid-cols-3">
              <input className="bru-input" name="date" required type="date" />
              <input className="bru-input" name="time" required type="time" />
              <input className="bru-input" defaultValue={2} max={20} min={1} name="guests" required type="number" />
            </div>
            <textarea className="bru-input min-h-28" name="note" placeholder="Special request" rows={4} />
            <button className="bru-button-primary disabled:opacity-60" disabled={loading} type="submit">
              <span className="material-symbols-outlined text-[18px]">event_available</span>
              {loading ? "Submitting..." : "Book Table"}
            </button>
            {message ? (
              <p className={`font-menu-item-description text-menu-item-description ${message.includes("submitted") ? "text-cafe-teal" : "text-red-600"}`}>
                {message}
              </p>
            ) : null}
          </form>
        </section>
      </main>
      <Footer />
      <MobileNav active="reservation" />
    </div>
  );
}
