"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { Footer, MobileNav, PageHero, TopNav } from "@/components/StitchChrome";
import { createOrder, createReservation, getWebsiteUser } from "@/lib/firestore";
import { findItemSlug, stitchMenuPages } from "@/lib/stitch-menu";
import { useAuth } from "@/lib/auth-context";
import { useCart } from "@/lib/cart-context";
import { ExtraItem, PaymentMethod } from "@/types";

export default function OrderPage() {
  const { user, loading: authLoading } = useAuth();
  const { cart, total, incrementItem, decrementItem, removeItem, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showReservation, setShowReservation] = useState(false);
  const [resDate, setResDate] = useState("");
  const [resTime, setResTime] = useState("");
  const [resGuests, setResGuests] = useState(2);
  const [resNote, setResNote] = useState("");
  const [resName, setResName] = useState("");
  const [resPhone, setResPhone] = useState("");

  useEffect(() => {
    if (authLoading || !user?.uid) return;
    setResName(user.displayName || "");
    setResPhone("");
    getWebsiteUser(user.uid)
      .then((data) => {
        if (!data) return;
        if (data.displayName) setResName(data.displayName);
        if (data.phone) {
          setPhone(data.phone);
          setResPhone(data.phone);
        }
      })
      .catch(() => {});
  }, [user, authLoading]);

  async function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!cart.length) {
      setMessage("Please add items from the menu first.");
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    setLoading(true);
    setMessage("");

    try {
      await createOrder({
        userId: user?.uid || undefined,
        customerName: user?.displayName || String(formData.get("customerName") || ""),
        phone: phone || String(formData.get("phone") || ""),
        address: String(formData.get("address") || ""),
        notes: String(formData.get("notes") || ""),
        paymentMethod,
        cart,
        total
      });
      if (showReservation && resDate && resTime) {
        await createReservation({
          fullName: resName,
          phone: resPhone,
          date: resDate,
          time: resTime,
          guests: resGuests,
          note: resNote
        });
      }
      clearCart();
      form.reset();
      setPhone("");
      setShowReservation(false);
      setResDate("");
      setResTime("");
      setResGuests(2);
      setResNote("");
      setResName(user?.displayName || "");
      setResPhone(phone);
      setMessage("Order submitted successfully.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Failed to submit order.");
    } finally {
      setLoading(false);
    }
  }

  if (authLoading) {
    return (
      <div className="bru-page flex min-h-screen flex-col antialiased">
        <TopNav active="order" />
        <main className="flex flex-grow items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-b-transparent" />
        </main>
      </div>
    );
  }

  return (
    <div className="bru-page flex min-h-screen flex-col antialiased">
      <TopNav active="order" />
      <PageHero
        eyebrow="Online ordering"
        title="Build your BruTown cart"
        description="Choose your favorites, add table reservation details if needed, and send the order in one smooth checkout."
        icon="shopping_bag"
        image="/images/mocktail.jpg"
        stats={[
          { value: String(cart.length), label: "Cart rows" },
          { value: `BDT ${total}`, label: "Total" },
          { value: paymentMethod === "cash" ? "Cash" : "Bank", label: "Payment" }
        ]}
        actions={
          <Link className="bru-button-primary" href={`/menu/${stitchMenuPages[0].slug}`}>
            <span className="material-symbols-outlined text-[18px]">menu_book</span>
            Add More Items
          </Link>
        }
      />
      <main className="mx-auto grid w-full max-w-container-max flex-grow grid-cols-1 gap-xl px-gutter py-xl pb-32 lg:grid-cols-[1.12fr_0.88fr] md:pb-xl">
        <section className="bru-panel overflow-hidden">
          <header className="flex items-center justify-between gap-sm border-b border-secondary/20 bg-cafe-paper/70 p-md md:p-lg">
            <div>
              <p className="bru-kicker">Cart</p>
              <h2 className="mt-xs font-headline-md text-headline-md text-cafe-ink">Selected items</h2>
            </div>
            <span className="rounded-full bg-cafe-gold/20 px-sm py-1 font-label-caps text-[11px] uppercase text-primary">
              {cart.length} rows
            </span>
          </header>

          {cart.length === 0 ? (
            <div className="grid gap-md p-md text-center md:p-lg">
              <img alt="Coffee menu board" className="mx-auto h-44 w-full max-w-sm rounded-xl object-cover object-top" src="/images/iced-coffee.jpg" />
              <div>
                <h3 className="font-headline-md text-headline-md text-cafe-ink">Your cart is empty</h3>
                <p className="mx-auto mt-xs max-w-md font-menu-item-description text-menu-item-description text-secondary">
                  Pick something from the board and it will land here for checkout.
                </p>
              </div>
              <Link className="bru-button-primary mx-auto" href={`/menu/${stitchMenuPages[0].slug}`}>
                <span className="material-symbols-outlined text-[18px]">restaurant_menu</span>
                Browse Menu
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-secondary/20 p-md md:p-lg">
              {cart.map((row, idx) => {
                const slug = findItemSlug(row.item.id);
                const itemHref = slug ? `/menu/${slug}/${row.item.id}` : "#";
                const extrasTotal = (row.extras || []).reduce((sum: number, extra: ExtraItem) => sum + extra.price, 0);
                const rowTotal = (row.item.price + extrasTotal) * row.quantity;

                return (
                  <article className="flex items-start gap-sm py-sm first:pt-0 last:pb-0" key={`${row.item.id}-${idx}`}>
                    {row.item.image ? (
                      <Link href={itemHref}>
                        <img alt={row.item.name} className="h-20 w-20 shrink-0 rounded-lg object-cover ring-1 ring-cafe-paper/85" src={row.item.image} />
                      </Link>
                    ) : null}
                    <div className="min-w-0 flex-1">
                      <Link href={itemHref}>
                        <h3 className="font-menu-item-title text-menu-item-title text-on-surface transition-colors hover:text-primary">
                          {row.item.name}
                        </h3>
                      </Link>
                      <p className="font-menu-item-description text-menu-item-description text-secondary">
                        {row.item.category} - BDT {row.item.price}
                      </p>
                      {row.extras && row.extras.length > 0 ? (
                        <p className="mt-1 font-menu-item-description text-[12px] text-secondary">
                          + {row.extras.map((extra: ExtraItem) => extra.name).join(", ")}
                        </p>
                      ) : null}
                      <div className="mt-sm flex flex-wrap items-center gap-sm">
                        <div className="flex items-center gap-1 rounded-full border border-outline/20 bg-cafe-paper/80 p-1">
                          <button className="bru-icon-button h-7 w-7" onClick={() => decrementItem(row.item.id, row.extras)} type="button" aria-label="Decrease">
                            <span className="material-symbols-outlined text-[18px]">remove</span>
                          </button>
                          <span className="min-w-7 text-center font-menu-item-title text-[14px] text-on-background">{row.quantity}</span>
                          <button className="bru-icon-button h-7 w-7" onClick={() => incrementItem(row.item.id, row.extras)} type="button" aria-label="Increase">
                            <span className="material-symbols-outlined text-[18px]">add</span>
                          </button>
                        </div>
                        <button className="font-menu-item-description text-[12px] text-secondary underline transition-colors hover:text-primary" onClick={() => removeItem(row.item.id, row.extras)} type="button">
                          Remove
                        </button>
                      </div>
                    </div>
                    <div className="whitespace-nowrap text-right font-price-tag text-price-tag text-primary">BDT {rowTotal}</div>
                  </article>
                );
              })}
              <div className="mt-md flex items-center justify-between rounded-xl bg-cafe-cream/75 px-md py-sm">
                <span className="font-headline-md text-headline-md text-cafe-ink">Total</span>
                <span className="font-headline-md text-headline-md text-primary">BDT {total}</span>
              </div>
            </div>
          )}
        </section>

        <section className="bru-panel h-fit overflow-hidden lg:sticky lg:top-28">
          <header className="border-b border-secondary/20 bg-cafe-paper/70 p-md md:p-lg">
            <p className="bru-kicker">Checkout</p>
            <h2 className="mt-xs font-headline-md text-headline-md text-cafe-ink">Delivery details</h2>
          </header>
          {user ? (
            <form className="grid gap-sm p-md md:p-lg" onSubmit={submitOrder}>
              <div className="rounded-lg border border-outline/20 bg-cafe-paper/80 px-sm py-sm font-menu-item-description text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[18px]">person</span>
                <span className="min-w-0 truncate">{user.displayName || user.email}</span>
              </div>
              <textarea className="bru-input min-h-28" name="address" placeholder="Delivery address" required rows={3} />
              <textarea className="bru-input" name="notes" placeholder="Order notes (optional)" rows={2} />
              <input className="bru-input" name="phone" placeholder="Phone number" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
              <select className="bru-input" onChange={(event) => setPaymentMethod(event.target.value as PaymentMethod)} value={paymentMethod}>
                <option value="cash">Cash on Delivery</option>
                <option value="bank">Bank Payment</option>
              </select>

              <button
                type="button"
                onClick={() => setShowReservation(!showReservation)}
                className="flex items-center justify-between rounded-lg border border-outline/20 bg-cafe-cream/70 px-sm py-sm text-left font-menu-item-description text-menu-item-description text-secondary transition-colors hover:border-primary/25 hover:text-primary"
              >
                <span className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px]">{showReservation ? "check_box" : "check_box_outline_blank"}</span>
                  Book a table too
                </span>
                <span className="material-symbols-outlined text-[18px]">{showReservation ? "expand_less" : "expand_more"}</span>
              </button>

              {showReservation ? (
                <div className="grid gap-sm rounded-xl border border-outline/20 bg-cafe-paper/80 p-sm">
                  <p className="font-label-caps text-label-caps uppercase text-primary">Table Reservation</p>
                  <input className="bru-input py-2 text-sm" placeholder="Full name" value={resName} onChange={(e) => setResName(e.target.value)} required />
                  <input className="bru-input py-2 text-sm" placeholder="Phone number" type="tel" value={resPhone} onChange={(e) => setResPhone(e.target.value)} required />
                  <div className="grid grid-cols-2 gap-sm">
                    <input type="date" className="bru-input py-2 text-sm" value={resDate} onChange={(e) => setResDate(e.target.value)} required />
                    <input type="time" className="bru-input py-2 text-sm" value={resTime} onChange={(e) => setResTime(e.target.value)} required />
                  </div>
                  <div>
                    <p className="mb-1 text-xs text-secondary">Number of guests</p>
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => setResGuests(Math.max(1, resGuests - 1))} className="bru-icon-button">
                        <span className="material-symbols-outlined text-[18px]">remove</span>
                      </button>
                      <span className="min-w-[2rem] text-center font-menu-item-title text-[16px] text-on-surface">{resGuests}</span>
                      <button type="button" onClick={() => setResGuests(Math.min(20, resGuests + 1))} className="bru-icon-button">
                        <span className="material-symbols-outlined text-[18px]">add</span>
                      </button>
                    </div>
                  </div>
                  <textarea className="bru-input py-2 text-sm" placeholder="Any special requests? (optional)" rows={2} value={resNote} onChange={(e) => setResNote(e.target.value)} />
                </div>
              ) : null}

              <button className="bru-button-primary disabled:opacity-60" disabled={loading || cart.length === 0} type="submit">
                <span className="material-symbols-outlined text-[18px]">receipt_long</span>
                {loading ? "Submitting..." : "Place Order"}
              </button>
              {message ? (
                <p className={`font-menu-item-description text-menu-item-description ${message.includes("successfully") ? "text-cafe-teal" : "text-red-600"}`}>
                  {message}
                </p>
              ) : null}
            </form>
          ) : (
            <div className="grid gap-md p-md text-center md:p-lg">
              <span className="material-symbols-outlined mx-auto text-5xl text-primary">login</span>
              <div>
                <h3 className="font-headline-md text-headline-md text-cafe-ink">Sign in to place your order</h3>
                <p className="mt-xs font-menu-item-description text-menu-item-description text-secondary">
                  Your cart can stay; sign in when you are ready to checkout.
                </p>
              </div>
              <Link href="/auth" className="bru-button-primary mx-auto">
                <span className="material-symbols-outlined text-[18px]">person</span>
                Sign In
              </Link>
            </div>
          )}
        </section>
      </main>
      <Footer />
      <MobileNav active="order" />
    </div>
  );
}
