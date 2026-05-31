"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Footer, MobileNav, PageHero, TopNav } from "@/components/StitchChrome";
import { useAuth } from "@/lib/auth-context";
import { WebsiteUserData, cancelUserOrder, getUserOrders, getWebsiteUser, updateWebsiteUser } from "@/lib/firestore";

export default function DashboardPage() {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<WebsiteUserData | null>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [phoneInput, setPhoneInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    getWebsiteUser(user.uid).then((data) => {
      if (data) {
        setProfile(data);
        setPhoneInput(data.phone || "");
      }
    });
    getUserOrders(user.uid).then(setOrders);
  }, [user]);

  async function handleCancelOrder(orderId: string) {
    if (!user) return;
    setCancellingId(orderId);
    try {
      await cancelUserOrder(orderId, user.uid);
      setOrders((prev) => prev.map((order) => (order.id === orderId ? { ...order, status: "cancelled" } : order)));
    } catch {
      //
    }
    setCancellingId(null);
  }

  async function handleSavePhone() {
    if (!user) return;
    setSaving(true);
    try {
      await updateWebsiteUser(user.uid, { phone: phoneInput });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch {
      //
    }
    setSaving(false);
  }

  if (!user) {
    return (
      <div className="bru-page flex min-h-screen flex-col antialiased">
        <TopNav active="auth" />
        <main className="flex flex-grow items-center justify-center px-gutter py-xl">
          <div className="bru-panel max-w-md p-md text-center md:p-lg">
            <span className="material-symbols-outlined text-5xl text-primary">lock</span>
            <h1 className="mt-sm font-headline-md text-headline-md text-cafe-ink">Please sign in</h1>
            <p className="mt-xs font-menu-item-description text-menu-item-description text-secondary">
              Your dashboard keeps profile and order history together.
            </p>
            <Link href="/auth" className="bru-button-primary mt-md">
              <span className="material-symbols-outlined text-[18px]">login</span>
              Sign In
            </Link>
          </div>
        </main>
        <Footer />
        <MobileNav />
      </div>
    );
  }

  return (
    <div className="bru-page flex min-h-screen flex-col antialiased">
      <TopNav active="dashboard" />
      <PageHero
        eyebrow="Guest dashboard"
        title="Your BruTown corner"
        description="Manage your contact details, check orders, and come back to the menu when the next craving shows up."
        icon="dashboard"
        image="/images/signature-burger.jpg"
        stats={[
          { value: String(orders.length), label: "Orders" },
          { value: profile?.phone ? "Saved" : "Add", label: "Phone" },
          { value: "Cart", label: "Ready" }
        ]}
      />
      <main className="mx-auto grid w-full max-w-container-max flex-grow gap-xl px-gutter py-xl pb-32 lg:grid-cols-[0.82fr_1.18fr] md:pb-xl">
        <section className="bru-panel h-fit overflow-hidden">
          <header className="border-b border-secondary/20 bg-cafe-paper/70 p-md md:p-lg">
            <p className="bru-kicker">Profile</p>
            <h2 className="mt-xs font-headline-md text-headline-md text-cafe-ink">Guest details</h2>
          </header>
          <div className="grid gap-md p-md md:p-lg">
            <div className="flex items-center gap-sm rounded-xl bg-cafe-cream/75 p-sm">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-cafe-gold/25 text-primary">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
              </div>
              <div className="min-w-0">
                <p className="truncate font-menu-item-title text-menu-item-title text-on-surface">{profile?.displayName || user.displayName || "User"}</p>
                <p className="truncate font-menu-item-description text-menu-item-description text-secondary">{user.email}</p>
              </div>
            </div>

            <div className="grid gap-sm">
              <div className="bru-mini-stat">
                <p className="font-label-caps text-label-caps uppercase text-secondary">Gender</p>
                <p className="mt-xs font-menu-item-description text-menu-item-description capitalize text-on-surface">{profile?.gender || "Not set"}</p>
              </div>
              <div className="bru-mini-stat">
                <p className="font-label-caps text-label-caps uppercase text-secondary">Phone</p>
                <div className="mt-xs flex gap-sm">
                  <input className="bru-input min-w-0 flex-1 py-2 text-sm" value={phoneInput} onChange={(e) => setPhoneInput(e.target.value)} placeholder="Phone number" type="tel" />
                  <button className="rounded-full bg-primary px-4 py-2 text-sm text-on-primary transition-colors hover:bg-cafe-ink disabled:opacity-60" onClick={handleSavePhone} disabled={saving}>
                    {saved ? "Saved" : "Save"}
                  </button>
                </div>
              </div>
            </div>

            <button
              className="font-menu-item-description text-menu-item-description text-left text-secondary underline transition-colors hover:text-primary"
              onClick={() => {
                signOut();
                router.push("/");
              }}
            >
              Sign Out
            </button>
          </div>
        </section>

        <section className="bru-panel overflow-hidden">
          <header className="flex items-center justify-between gap-sm border-b border-secondary/20 bg-cafe-paper/70 p-md md:p-lg">
            <div>
              <p className="bru-kicker">Orders</p>
              <h2 className="mt-xs font-headline-md text-headline-md text-cafe-ink">Order history</h2>
            </div>
            <Link href="/menu/bites-bowls" className="bru-button-secondary hidden sm:inline-flex">
              Menu
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          </header>
          {orders.length === 0 ? (
            <div className="grid gap-md p-md text-center md:p-lg">
              <img alt="BruTown board" className="mx-auto h-44 w-full max-w-sm rounded-xl object-cover object-left-top" src="/images/signature-burger.jpg" />
              <div>
                <h3 className="font-headline-md text-headline-md text-cafe-ink">No orders yet</h3>
                <p className="mx-auto mt-xs max-w-md font-menu-item-description text-menu-item-description text-secondary">
                  Your first BruTown checkout will appear here.
                </p>
              </div>
              <Link href="/menu/bites-bowls" className="bru-button-primary mx-auto">
                <span className="material-symbols-outlined text-[18px]">restaurant_menu</span>
                Browse Menu
              </Link>
            </div>
          ) : (
            <div className="grid gap-sm p-md md:p-lg">
              {orders.map((order) => (
                <article key={order.id} className="rounded-xl border border-outline/20 bg-cafe-paper/80 p-sm transition-all hover:border-cafe-teal/40 hover:bg-cafe-paper">
                  <div className="flex items-start justify-between gap-sm">
                    <div>
                      <h3 className="font-menu-item-title text-menu-item-title text-on-surface">Order</h3>
                      <p className="mt-1 font-menu-item-description text-xs text-secondary">
                        {order.cart?.length || 0} item(s) - BDT {order.total}
                      </p>
                    </div>
                    <span className={`bru-status-pill ${statusClass(order.status)}`}>{order.status}</span>
                  </div>
                  <p className="mt-xs font-menu-item-description text-[12px] text-secondary">
                    {order.createdAt?.toDate?.()?.toLocaleDateString() || ""}
                  </p>
                  {order.address ? <p className="mt-xs font-menu-item-description text-[12px] text-secondary">Deliver to: {order.address}</p> : null}
                  {order.status === "pending" ? (
                    <button className="mt-sm text-xs text-red-600 underline transition-colors hover:text-red-800 disabled:opacity-50" onClick={() => handleCancelOrder(order.id)} disabled={cancellingId === order.id}>
                      {cancellingId === order.id ? "Cancelling..." : "Cancel Order"}
                    </button>
                  ) : null}
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
}

function statusClass(status: string) {
  if (status === "pending") return "bg-yellow-100 text-yellow-800";
  if (status === "confirmed") return "bg-blue-100 text-blue-800";
  if (status === "preparing") return "bg-purple-100 text-purple-800";
  if (status === "ready") return "bg-green-100 text-green-800";
  if (status === "delivered") return "bg-surface-variant text-on-surface-variant";
  return "bg-red-100 text-red-800";
}
