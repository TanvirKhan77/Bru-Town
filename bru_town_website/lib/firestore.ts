import {
  addDoc,
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  query,
  orderBy,
  where,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { CartItem, PaymentMethod } from "@/types";
import { StitchMenuItem, StitchMenuPage } from "@/lib/stitch-menu";

// ── Orders ──
export async function createOrder(params: {
  userId?: string;
  customerName: string;
  phone?: string;
  address: string;
  notes: string;
  paymentMethod: PaymentMethod;
  cart: CartItem[];
  total: number;
}) {
  if (!db) throw new Error("Firebase is not configured.");
  const data: Record<string, unknown> = {
    customerName: params.customerName,
    address: params.address,
    notes: params.notes,
    paymentMethod: params.paymentMethod,
    cart: params.cart,
    total: params.total,
    status: "pending",
    createdAt: serverTimestamp()
  };
  if (params.userId !== undefined) data.userId = params.userId;
  if (params.phone !== undefined) data.phone = params.phone;
  return addDoc(collection(db, "orders"), data);
}

// ── Website Users ──
export async function createWebsiteUser(data: {
  uid: string;
  displayName: string;
  email: string;
  phone: string;
  gender: string;
}) {
  if (!db) throw new Error("Firebase is not configured.");
  await setDoc(doc(db, "websiteUsers", data.uid), {
    ...data,
    createdAt: serverTimestamp()
  });
}

export type WebsiteUserData = {
  id: string;
  uid?: string;
  displayName?: string;
  email?: string;
  phone?: string;
  gender?: string;
  createdAt?: unknown;
};

export async function getWebsiteUser(uid: string): Promise<WebsiteUserData | null> {
  if (!db) return null;
  const d = await getDoc(doc(db, "websiteUsers", uid));
  return d.exists() ? ({ id: d.id, ...d.data() } as WebsiteUserData) : null;
}

export async function updateWebsiteUser(uid: string, data: Record<string, unknown>) {
  if (!db) return;
  await updateDoc(doc(db, "websiteUsers", uid), data);
}

export async function getUserOrders(userId: string) {
  if (!db) return [];
  const q = query(collection(db, "orders"), where("userId", "==", userId), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function cancelUserOrder(orderId: string, userId: string) {
  if (!db) return;
  const ref = doc(db, "orders", orderId);
  const snap = await getDoc(ref);
  if (!snap.exists()) throw new Error("Order not found.");
  const data = snap.data();
  if (data.userId !== userId) throw new Error("Not your order.");
  if (data.status !== "pending") throw new Error("Can only cancel pending orders.");
  await updateDoc(ref, { status: "cancelled" });
}

// ── Reservations ──
export async function createReservation(params: {
  fullName: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  note: string;
}) {
  if (!db) throw new Error("Firebase is not configured.");
  return addDoc(collection(db, "reservations"), {
    ...params,
    status: "requested",
    createdAt: serverTimestamp()
  });
}

// ── Menu Items (from Firestore) ──
export async function fetchMenuPagesFromFirestore(): Promise<StitchMenuPage[] | null> {
  if (!db) return null;
  try {
    const q = query(collection(db, "menuItems"), orderBy("sortOrder", "asc"));
    const snap = await getDocs(q);
    if (snap.empty) return null;
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as any[];

    const pagesMap: Record<string, StitchMenuPage> = {};

    for (const item of items) {
      const slug = item.pageSlug || "menu";
      const pageLabel = item.pageLabel || "Menu";
      const pageTitle = item.pageTitle || "Menu";
      const variant = item.pageVariant || "list-grid";
      const cat = item.category || "Items";
      const catIcon = item.categoryIcon || "";

      if (!pagesMap[slug]) {
        pagesMap[slug] = {
          slug,
          navLabel: pageLabel,
          title: pageTitle,
          variant,
          subtitle: item.pageSubtitle || undefined,
          categories: []
        };
      }

      let catEntry = pagesMap[slug].categories.find((c) => c.title === cat);
      if (!catEntry) {
        catEntry = { title: cat, icon: catIcon || undefined, items: [] };
        pagesMap[slug].categories.push(catEntry);
      }

      catEntry.items.push({
        id: item.itemId || item.id,
        name: item.name,
        description: item.description || "",
        priceText: item.priceText || `${item.price}+`,
        price: item.price || 0,
        image: item.image || "",
        tag: item.tag || undefined,
        extras: item.extras || undefined
      });
    }

    return Object.values(pagesMap);
  } catch {
    return null;
  }
}
